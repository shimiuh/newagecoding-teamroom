import { marker,spaceFor,comment } from './github-records.mjs'
import { blocked } from './errors.mjs'
import { digest } from './contracts.mjs'

const verify=(ok,reason)=>{if(!ok)throw blocked(reason)}
const tag=(c,p,run)=>marker(c,p,[run,'delivery milestone'])

export async function milestone(api,c,p,m){
  // Each accepted design has one bounded milestone. The source issue keeps
  // its original milestone, assignees and content.
  const identity=tag(c,p,p.run)
  const title='Delivery #'+m.root.number+' · '+spaceFor(p).cycle
  const description='Work for #'+m.root.number+' at design '+p.design.revision+'.\n\n'+identity
  const matches=(await api.list('/milestones?state=all')).filter(v=>v.description?.includes(identity)||v.title===title)
  verify(matches.length<2,'Duplicate delivery milestones. Reconcile the selected design first.')
  let row=matches[0]
  if(!row){
    const sent=await api.write('POST','/milestones',{title,description})
    verify(Number.isSafeInteger(sent?.number)&&sent.number>0,'Missing delivery milestone number.')
    row=await api.get('/milestones/'+sent.number)
  }
  verify(row?.title===title&&row.description===description&&row.state==='open'&&row.id&&row.number&&
    (!m.milestone||m.milestone.id===row.id),'A delivery milestone was edited or closed. Reconcile the approved design.')
  return {number:row.number,id:row.id,url:row.html_url,state:row.state,content:digest([title,description])}
}
export async function checkSource(api,p,m){
  const original=await api.get('/issues/'+m.root.number)
  verify(original?.id===m.root.id&&!original.pull_request&&original.state==='open'&&
    digest([original.title,original.body])===(p.repository.input||m.root.content),
    'The source issue changed or closed. Reconcile the request and review it before continuing.')
}
export async function checkTask(api,c,p,cycle,task,closing=false){
  const record=cycle.tasks[task].record
  const path='/issues/'+record.number
  const target=await api.get(path)
  const identity=marker(c,p,[cycle.run,'task',task])
  verify(target?.id===record.id&&!target.pull_request&&target.body?.includes(identity)&&
    record.content===digest([target.title,target.body])&&target.milestone?.id===cycle.milestone.id,
    'A task was changed or moved outside its approved milestone. Reconcile before continuing.')
  verify(closing||target.state==='open','A task issue closed before integration. Reconcile the current assignment.')
  return {record,path,target}
}
export async function closeTask(api,c,p,cycle,task,completed){
  const {record,path,target}=await checkTask(api,c,p,cycle,task,true)
  const reason=completed?'completed':'not_planned'
  if(target.state==='open'){
    if(!completed)await comment(api,c,p,record.number,[cycle.run,'withdraw',task],
      'This design was superseded. Preserve this issue as a previous revision. See #'+cycle.root.number+' for the current plan.')
    await api.write('PATCH',path,{state:'closed',state_reason:reason})
  }
  const confirmed=await api.get(path)
  verify(confirmed?.id===record.id&&confirmed.state==='closed'&&confirmed.state_reason===reason,
    'Confirm the issue closure and its reason before continuing.')
  record.state='closed'
}
export async function closeMilestone(api,c,p,cycle){
  const prior=cycle.milestone
  if(!prior||prior.state==='closed')return
  const path='/milestones/'+prior.number
  const item=await api.get(path)
  verify(item?.id===prior.id&&item.description?.includes(tag(c,p,cycle.run))&&
    prior.content===digest([item.title,item.description])&&item.open_issues===0,
    'Delivery milestone changed or still has open work. Inspect it before proceeding.')
  if(item.state==='open')await api.write('PATCH',path,{state:'closed'})
  const saved=await api.get(path)
  verify(saved?.id===prior.id&&saved.state==='closed'&&!saved.open_issues,'Milestone closure was not confirmed.')
  prior.state='closed'
}
export async function retireTasks(api,c,p,cycle){
  if(!cycle.milestone||cycle.milestone.state==='closed')return
  for(const [key,value] of Object.entries(cycle.tasks)){
    if(value.record?.state==='open')await closeTask(api,c,p,cycle,key,false)
  }
  await closeMilestone(api,c,p,cycle)
}
