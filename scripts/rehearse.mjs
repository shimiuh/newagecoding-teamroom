// Only synthetic, disposable projects. Never auto-approve a real user's project.
import {bench,sample} from '../tests/fixtures/bench.mjs'
import {Providers} from '../lib/provider.mjs'
import {availableReviews} from '../lib/state.mjs'
import {Repository} from '../lib/repository.mjs'
import {writeFileSync,mkdirSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {taskSample} from '../web/forms.js'
import {runFeature} from '../lib/preview.mjs'
import {stacks} from '../lib/contracts.mjs'
const base=new Providers()
const model=process.env.TEAMROOM_DEMO_MODEL||'gemma2:9b'

const cleanTitle=value=>value.trim().replace(/ +/g,' ')
const direction='Clean a single string by removing spaces at the edges and reducing consecutive spaces inside to one. Keep punctuation and case untouched. Return a string. Use one task.'
export async function rehearse(stack,provider=base,{taskList=false,onBundle}={}){
  if(!stacks.includes(stack))throw Error('Choose javascript, typescript or python.')
  let clean
  const b=bench({after:fn=>clean=fn},{provider})
  const at=new Date().toISOString()
  const record={stack,at,model,testPrincipals:true,remoteWrites:false,steps:[]}
  try{
    const p=b.ledger.create(taskList?{...taskSample,stack}:{...sample,example:'Given the text EXAMPLE with spaces on both sides, return example with no surrounding spaces.',stack},b.lead)
    b.id=p.id
    b.identity.join(b.partner,b.identity.invite(b.lead,b.id,'operator'))
    b.ledger.grant(b.id,b.lead,b.current().rev,'ollama',model)
    b.edit({type:'start',confirm:true})
    for(let n=0;n<60;n++){
      const before=b.current()
      const task=before.tasks.find(t=>t.stop)
      if(before.stop||task||before.phase==='done')break
      const question=before.questions.find(q=>q.status==='open')
      if(question){
        if(before.decisions.length>2)break
        b.edit({type:'decide',id:question.id,note:taskList?direction:'One input string, one output string. Trim both ends and lowercase it, preserve interior spaces and return the empty string if blank.'},b.partner)
        continue
      }
      const gate=availableReviews(before)[0]
      if(gate){
        if(taskList&&gate.gate==='design'){
          const tasks=before.design.tasks
          if(tasks.length!==1||[...tasks[0].tests,...tasks[0].qa].some(row=>typeof row.input!=='string'||row.expected!==cleanTitle(row.input))){
            b.edit({...gate,type:'return',note:direction},b.partner)
            continue
          }
        }
        b.sign()
        continue
      }
      if(!await b.runner.one()){
        if(!b.ledger.jobs(b.id).some(j=>j.status==='queued'))break
        await new Promise(resolve=>setTimeout(resolve,2100))
        continue
      }
      const job=b.ledger.jobs(b.id).find(r=>r.started)
      if(job){
        record.steps.push({kind:job.kind,status:job.status,task:job.task,ms:job.finished-job.started})
        console.log(stack,job.kind,job.status,job.error||'')
      }
    }
    const end=b.current()
    const repo=end.base?new Repository(b.dir,end.run):null
    const tasks=end.tasks.map(t=>({title:t.title,status:t.status,commit:t.head,proof:t.evidence,stop:t.stop,
      source:t.head&&repo.files(t.head).includes(t.source)?repo.read(t.head,t.source):null,returned:t.history}))
    Object.assign(record,{phase:end.phase,stop:end.stop,usage:end.usage,approvals:end.approvals.map(a=>[a.gate,a.current]),tasks,
      questions:end.questions.map(q=>q.text),contract:end.design?.tasks,final:end.finished?.head,tree:end.finished?.tree})
    if(taskList&&end.phase==='done'){
      const task=end.tasks[0],code=repo.read(end.finished.head,task.source)
      const examples=['  Read   chapter  7!  ','Check A+B','  Call   at  10:20  ','Write Plan_B.','  Math   &   Art  ']
      for(const input of examples){
        const {output}=await runFeature({stack,task,code,input})
        if(output!==cleanTitle(input))throw Error('The completed task failed an independent example.')
      }
      record.acceptance=examples.length
      onBundle?.(repo.bundle())
    }
    return record
  }finally{await clean()}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  mkdirSync('test-results/rehearsals',{recursive:true})
  for(const stack of (process.argv.slice(2).length?process.argv.slice(2):stacks)){
    const record=await rehearse(stack)
    writeFileSync('test-results/rehearsals/'+stack+'.json',JSON.stringify(record,null,2)+'\n')
    console.log(stack,record.phase,record.usage)
    if(record.phase!=='done')process.exitCode=1
  }
}
