import { isDeepStrictEqual } from 'node:util'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { workspace } from './isolated.mjs'
import { requireThat } from './errors.mjs'
import { digest } from './contracts.mjs'

import { harness,validateCode } from './preview.mjs'
export { runFeature,validateCode } from './preview.mjs'

const require=createRequire(import.meta.url)

export function commandFor(stack,t,suite=t.testFile) {
  return (stack==='python'?'python3 -I -B -S verify.py ':'node verify.mjs ')+t.source+' '+suite
}
export const qaPath=t=>t.testFile.replace('tests/','acceptance/')
export const serializeTests=tests=>'[\n'+tests.map(t=>'  '+JSON.stringify(t)).join(',\n')+'\n]\n'
const application=Object.fromEntries(['start.mjs','verify.mjs','index.html','main.css','main.mjs','records.mjs','storage.mjs','list.mjs','list.css']
  .map(file=>[file,readFileSync(new URL('../templates/app/'+file,import.meta.url),'utf8')]))

const runner=Object.fromEntries(['errors.mjs','isolated.mjs','preview.mjs'].map(file=>
  ['lib/'+file,readFileSync(new URL('./'+file,import.meta.url),'utf8')]))
const pythonRunner=readFileSync(new URL('../templates/app/verify.py',import.meta.url),'utf8')
export function seedFiles(p) {
  const py=p.stack==='python'
  const profile=p.profile??'utility'
  const key=profile==='records'?p.storageKey||digest(['local-application',p.id]).slice(0,24):undefined
  return {
    ...application,...runner,
    'application.json':JSON.stringify({name:p.name,stack:p.stack,profile,key,
      tasks:p.tasks.map(({id,title,source,contract,tests})=>({id,title,source,contract,input:tests[0].input}))},null,2)+'\n',
    'README.md':[
      '# '+p.name,'Generated in Teamroom from a reviewed feature plan.',
      py?'Use Python 3.11 or later. Each module exposes solve(value).':'Use Node 24. Each module exports solve(value).',
      '## Open the application',
      'After reviewing the code, run `node start.mjs` with Node 24.10 or newer and open the loopback address shown in the terminal. Stop it with Ctrl+C. Both the application and its verification commands isolate each input in a disposable directory. Review the launcher, runtime and modules before running them.',
      'On Apple silicon Macs, use the system sandbox and Homebrew Python 3 for Python projects. On Linux, run as a non-root user with access to Docker. Set TEAMROOM_RUNTIME_IMAGE for JavaScript or TypeScript and TEAMROOM_PYTHON_IMAGE for Python to the reviewed, locally installed image digest from the coordinator workflow. No image is pulled at runtime. The Python test launcher also needs node on PATH.',
      ...(profile==='records'?['## Local records',
        'Choose a feature, enter a value, and save its result with notes, priority and due date. Search the list, mark items complete or archive and restore them. Export a JSON copy before removing items. The runner stores records in a private database in ~/.local/share/teamroom/applications. To change that folder set TEAMROOM_APP_HOME to a private directory. Clones of the same application share one data file for this operating system user. The Teamroom preview has separate project storage. This single-user standalone service has no network login. Run it only on a trusted computer.']:[]),
      '## Verification',
      p.tasks.map(t=>['### '+t.id+' · '+t.title,t.contract,'    '+commandFor(p.stack,t)+'\n    '+commandFor(p.stack,t,qaPath(t))].join('\n\n')).join('\n\n'),
      'Review code before running it on your machine. The Teamroom runner uses a separate disposable workspace for each check.'
    ].join('\n\n')+'\n',
    ...(py?{'verify.py':pythonRunner}:{}),
    'docs/product/brief.md':p.brief.body+'\n',
    'docs/architecture/design.md':p.design.body+'\n',
    'docs/decisions/outcomes.md':['# Agreed decisions',...p.decisions.map(d=>'## '+(d.task||'Project')+' · '+d.question+'\n\n'+d.answer)].join('\n\n')+'\n',
    'docs/plan/tasks.json':JSON.stringify(p.tasks.map(({id,title,depends,acceptance,contract,source,tests,qa})=>({id,title,depends,acceptance,contract,source,tests,qaDigest:digest(qa)})),null,2)+'\n',
    ...Object.fromEntries(p.tasks.map(t=>[qaPath(t),serializeTests(t.qa)]))
  }
}

// TypeScript analysis sees only the approved virtual source and the compiler's
// built-in declaration files. No config, plugins or module loader from a project.
export function typeErrors(body){
  const ts=require('typescript')
  const options={target:ts.ScriptTarget.ES2022, module:ts.ModuleKind.ESNext, strict:true, noEmit:true,
    noResolve:true, types:[],skipLibCheck:true,erasableSyntaxOnly:true,lib:['lib.es2022.d.ts']}
  const host=ts.createCompilerHost(options)
  const lib=ts.getDefaultLibFilePath(options).replace(/[^/\\]+$/,'')
  const allowed=name=>name.startsWith(lib)&&/^lib\.[a-z0-9.]+\.d\.ts$/.test(name.slice(lib.length))
  const file='/candidate.mts'
  const safeRead=name=>name===file?body:allowed(name)?ts.sys.readFile(name):undefined
  host.readFile=safeRead
  host.fileExists=name=>name===file||allowed(name)&&ts.sys.fileExists(name)
  host.directoryExists=name=>name==='/'||name===lib.slice(0,-1)
  host.getCurrentDirectory=()=>'/'
  host.realpath=name=>name
  host.getSourceFile=(name,target)=>{
    const src=safeRead(name)
    return src===undefined?undefined:ts.createSourceFile(name,src,target)
  }
  const program=ts.createProgram([file],options,host)
  return ts.getPreEmitDiagnostics(program).slice(0,5).map(d=>ts.flattenDiagnosticMessageText(d.messageText,' ').slice(0,240))
}

export async function expectedFailure({stack,task,cases,signal,sha}){
  const placeholder=stack==='python'?'def solve(value):\n    raise NotImplementedError("Pending implementation")':
    'export function solve(value'+(stack==='typescript'?': unknown':'')+') {throw new Error("Pending implementation")}'
  const probe=await verifySource({stack,task,code:placeholder,cases:cases.slice(0,1),role:'test-baseline',signal,sha})
  requireThat(!probe.passed&&probe.checks[0]?.exit!==0&&probe.checks[0]?.error?.includes('Pending implementation'),
    'The test harness must fail for the expected missing behavior.')
  return {...probe,expectedFailure:true,placeholder:true}
}

export async function verifySource({stack,task,code,cases,role,signal,sha,review}) {
  code=validateCode(code)
  const py=stack==='python'
  requireThat(Array.isArray(cases)&&cases.length>0,'No tests were assigned.')
  const path=i=>'run-'+i+(py?'.py':'.mjs')
  const files={[task.source]:code}
  for(const [i,example] of cases.entries())files[path(i)]=harness(stack,task,example.input)
  const result=await workspace(role,files,async env=>{
    const output={sha,source:task.source,checks:[],passed:false,report:'',suite:digest(cases)}
    const syntax=await env.run(py?'compile':'check',task.source)
    if(syntax.exit!==0)return {...output,report:syntax.log}
    if(stack==='typescript'){
      const diagnostics=typeErrors(code)
      if(diagnostics.length)return {...output,report:diagnostics.join('\n')}
    }
    for(const [i,item] of cases.entries()){
      const trial=await env.run(py?'python':'run',path(i),{timeout:4500})
      const check={example:i+1,input:item.input,expected:item.expected,exit:trial.exit,ok:false}
      if(trial.exit===0){
        try{
          check.actual=JSON.parse(trial.stdout)
          if(trial.stdout.length>4500)throw Error('Excessive output')
          check.ok=isDeepStrictEqual(check.actual,item.expected)
        }catch{
          delete check.actual
          check.error='Return a single JSON value without console output.'
        }
      }else check.error=trial.log.slice(-750)
      output.checks.push(check)
    }
    const failed=output.checks.find(c=>!c.ok)
    if(failed)return {...output,report:'Example '+failed.example+' failed. '+JSON.stringify(failed).slice(0,1300)}
    if(review){
      const appraisal=await review(await env.read(task.source),signal)
      output.review=appraisal
      if(!appraisal.approved)return {...output,report:appraisal.finding}
    }
    return {...output,passed:true,report:cases.length+' observed checks passed.'}
  },signal)
  return result
}
