// A project PR contains data and user code. Never import a candidate runner,
// package, build script or test harness into the trusted coordinator.
import { isDeepStrictEqual as equal } from 'node:util'
import { digest,jobSpec,normalizedCase,stacks } from './contracts.mjs'
import { verifySource,seedFiles,qaPath,serializeTests } from './program.mjs'
import { requireThat,text,list,integer } from './errors.mjs'
import { checkPath } from './isolated.mjs'

const brief='docs/product/brief.md',decisions='docs/decisions/outcomes.md'
const design='docs/architecture/design.md',plan='docs/plan/tasks.json',packet='docs/release/handoff.md'
const requireFile=(files,path)=>text(files[path],path,110000)
function document(files,path){
  try{return JSON.parse(requireFile(files,path))}
  catch{throw Error('Missing or invalid '+path)}
}
function only(files,allowed){
  for(const path of Object.keys(files))requireThat(allowed.has(path),'Unexpected file in a managed application.')
}
function contracts(files,stack){
  const rows=list(document(files,plan),'planned tasks',1,10,(t,i)=>({
    ...t,depends:list(t.depends,'prerequisites',0,i,x=>{
      requireThat(/^T[1-9]$/.test(x),'Invalid prerequisite.')
      return Number(x.slice(1))
    }),
    acceptance:list(t.acceptance,'requirements',1,10,v=>integer(v,'requirement',1,10)),
    qa:document(files,'acceptance/task-'+(i+1)+'.json')
  }))
  const total=Math.max(...rows.flatMap(t=>t.acceptance))
  return jobSpec(rows,stack,Array(total))
}
export async function qualifyApplication(files,{signal,complete=false,verify=verifySource}={}){
  for(const [path,body] of Object.entries(files)){
    checkPath(path)
    requireThat(typeof body==='string'&&Buffer.byteLength(body)<=110000&&!body.includes('\0'),'Invalid managed file.')
  }
  requireFile(files,brief)
  requireFile(files,decisions)
  if(!Object.hasOwn(files,'application.json')){
    only(files,new Set([brief,decisions]))
    requireThat(!complete,'The handoff is missing its approved implementation.')
    return {phase:'brief',checks:0,results:[]}
  }
  const app=document(files,'application.json')
  requireThat(stacks.includes(app.stack),'Unsupported application language.')
  requireThat(['utility','records'].includes(app.profile)&&
    (app.profile==='records'?/^[0-9a-f]{24}$/.test(app.key):app.key===undefined),'Invalid application storage profile.')
  const tasks=contracts(files,app.stack)
  const reference=seedFiles({stack:app.stack,profile:app.profile,storageKey:app.key,name:text(app.name,'application',75),tasks,
    brief:{body:requireFile(files,brief)},design:{body:requireFile(files,design)},decisions:[]})
  const allowed=new Set([...Object.keys(reference),packet])
  for(const task of tasks){allowed.add(task.source);allowed.add(task.testFile)}
  only(files,allowed)
  for(const [path,value] of Object.entries(reference)){
    if(path!==decisions)requireThat(files[path]===value,'Generated contract or template mismatch in '+path+'.')
  }
  const handoff=Object.hasOwn(files,packet)
  if(handoff)requireFile(files,packet)
  const implemented=new Set(),results=[]
  let checks=0
  for(const t of tasks){
    const code=files[t.source]
    if(code===undefined){
      requireThat(!Object.hasOwn(files,t.testFile)&&!complete&&!handoff,'Missing implementation for '+t.id+'.')
      continue
    }
    requireThat(t.depends.every(key=>implemented.has(key)),'A task is missing its prerequisite.')
    const unit=list(document(files,t.testFile),'unit cases',1,8,normalizedCase)
    requireThat(equal(unit.slice(0,t.tests.length),t.tests)&&files[t.testFile]===serializeTests(unit),
      'Unit tests are missing approved cases or contain unexpected data.')
    const cases=[...unit,...t.qa]
    requireThat(new Set(cases.map(c=>JSON.stringify(c.input))).size===cases.length,'Test inputs must be distinct.')
    const sha=digest(code)
    for(const [name,suite] of [['unit',unit],['acceptance',t.qa]]){
      signal?.throwIfAborted()
      const result=await verify({stack:app.stack,task:t,code,cases:suite,role:'github-'+name,signal,sha})
      // Do not place untrusted subprocess output in an Actions command stream.
      requireThat(result.passed&&result.sha===sha&&result.checks.length===suite.length&&result.checks.every(r=>r.ok),
        t.id+' failed '+name+' verification in '+t.source+'.')
      checks+=suite.length
      results.push({caseCount:suite.length,task:t.id,suite:name,sha,suiteHash:digest(suite),requirements:t.acceptance})
    }
    implemented.add(t.id)
  }
  return {phase:handoff?'handoff':implemented.size===tasks.length?'complete':implemented.size?'partial':'design',
    language:app.stack,checks,results}
}
