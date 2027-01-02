import { milestone,closeTask,closeMilestone,retireTasks,checkSource,checkTask } from './delivery-issues.mjs'
import { requireThat,blocked,Fault } from './errors.mjs'
import { Repository } from './repository.mjs'
import { digest,agents } from './contracts.mjs'
import { seedFiles } from './program.mjs'
import { issue,subIssue,dependency,comment,pull,ref,gateLink,pushSnapshot,spaceFor,safeShared,marker,treeAt } from './github-records.mjs'
import { currentPull,actionsEvidence,mergeVerified,pending,reviewerFor,verifiedGate } from './github-gates.mjs'

const fresh=(condition,message)=>{
  if(!condition)throw new Fault(message,409,'conflict')
}
export const documentKey=(gate,task)=>[task||'project',gate].join('-')
function summary(p){
  return ['## Application',p.profile==='records'?'Local records with a shared list':'Feature utility','## Problem',p.seed.idea,'## User',p.seed.user,'## Success',p.seed.goal,'## Requirements',
    p.seed.must.map((v,i)=>'- R'+(i+1)+' · '+v).join('\n'),'## Boundaries',
    p.seed.limits.map(v=>'- '+v).join('\n'),'## Example',p.seed.example,
    'Track decisions, review and acceptance in linked pull requests. Keep discussions and account credentials outside this issue.'].join('\n\n')
}
function plan(p,t,m){
  const brief=m.documents.brief?.number??recordApproval(p,'brief').remoteReview.pr
  const design=m.documents.design?.number??recordApproval(p,'design').remoteReview.pr
  return ['## Sources','Project #'+m.root.number+' · Accepted requirements #'+brief+' · Approved design #'+design,
    '## Scope',t.contract,'## Acceptance',t.acceptance.map(i=>'- R'+i+' · '+p.seed.must[i-1]).join('\n'),
    '## Inputs', 'Product revision '+p.brief.revision+'\n\nDesign revision '+p.design.revision,
    '## Implementation','Jules writes '+t.testFile+' and '+t.source+' in separate bounded steps. Each step may change at most 50 lines. Only the approved files may change.',
    '## Verification','Stack '+p.stack+'. Run the example suite, independent review, GitHub checks and separate acceptance suite. Retain evidence at the current commit.',
    '## Exclusions',p.seed.limits.map(v=>'- '+v).join('\n'),
    '## Decision owner','The assigned operator answers questions. Engineering and QA need current human approvals before integration.',
    '## Dependencies',t.depends.map(v=>v+' · #'+m.tasks[v].record.number).join(', ')||'None'].join('\n\n')
}
function outcomes(p){
  return ['# Decision log',...p.decisions.map((d,i)=>[
    '## D'+(i+1)+' · '+(d.task||'Project'),d.question,d.answer,
    'Recorded by the assigned decision owner on '+new Date(d.at).toISOString().slice(0,10)+'.'
  ].join('\n\n'))].join('\n\n')+'\n'
}

async function ensureTaskIssues(api,c,p,m,checkpoint){
  m.milestone=await milestone(api,c,p,m)
  checkpoint()
  const planItems=m.tasks
  for(const t of p.tasks){
    const record=planItems[t.id]??={}
    if(!record.record){
      const task=await issue(api,c,p,[p.run,'task',t.id],t.id+' · '+t.title,plan(p,t,m),m.milestone)
      Object.assign(record,{record:task,issue:task.url})
      checkpoint()
    }
    await subIssue(api,m.root.number,record.record)
    for(const before of t.depends)await dependency(api,record.record.number,planItems[before].record)
  }
  await comment(api,c,p,m.root.number,[p.run,'approved-plan'],
    '## Approved work plan\n\nDesign #'+m.documents.design.number+' · '+m.milestone.url+'\n\n'+
    p.tasks.map(t=>'- '+t.id+' · #'+m.tasks[t.id].record.number+' · '+t.acceptance.map(i=>'R'+i).join(', ')).join('\n'))
}

async function publishReview(api,c,p,t,pr,kind){
  if(!pr)throw blocked('Missing implementation pull request.')
  const result=t.evidence[kind]||t.history.at(-1)?.evidence[kind]
  if(!result||result.sha!==t.head)return
  const agent=kind==='review'?'iris':'nina'
  const key=digest([p.id,p.run,t.id,t.head,pr.sha,kind])
  const detail=result.review?.finding||result.report
  const checkName='Teamroom / '+agents[agent].name
  const list=async()=>api.list('/commits/'+pr.sha+'/check-runs?filter=all','check_runs')
  const validate=rows=>rows.find(r=>r.external_id===key&&r.head_sha===pr.sha&&r.name===checkName)
  const disposition=result.passed?'success':'failure'
  let recorded=validate(await list())
  if(!recorded){
    await api.write('POST','/check-runs',{name:checkName,head_sha:pr.sha,external_id:key,
      status:'completed',conclusion:disposition,
      output:{title:result.passed?'Verified':'Changes needed',summary:safeShared('Local commit '+t.head+'\n\n'+detail+
        '\n\nRole '+agent+' · Attempt '+result.environment.id+' · Requirements '+t.acceptance.join(', '))}})
    recorded=validate(await list())
  }
  fresh(recorded?.conclusion===disposition,'The independent check has an unexpected result.')
  if(!result.passed){
    const line=result.review?.line
    const path=spaceFor(p).folder+'/'+t.source
    const tag=marker(c,p,['finding',key])
    if(Number.isSafeInteger(line)&&line>0&&line<=50){
      const existing=(await api.list('/pulls/'+pr.number+'/comments')).find(item=>item.body?.includes(tag))
      if(!existing){
        const shared=safeShared(detail).replaceAll('@','@\u200b')
        const r=await api.write('POST','/pulls/'+pr.number+'/comments',{commit_id:pr.sha,path,line,side:'RIGHT',body:shared+'\n\n'+tag})
        const receipt=await api.get('/pulls/comments/'+r.id)
        fresh(receipt.commit_id===pr.sha&&receipt.path===path&&receipt.body?.includes(tag),'Missing review comment confirmation.')
      }
    }else await comment(api,c,p,pr.number,['finding',key],agents[agent].name+' requested changes on '+pr.sha+'.\n\n'+detail)
  }
}
function recordApproval(p,gate,task=null){
  const a=p.approvals.findLast(x=>x.gate===gate&&x.task===task&&x.current)
  if(!a?.remoteReview)throw blocked('Missing verified GitHub '+gate+' approval.')
  return a
}
function track(m,pr,gate,revision,t){
  m.pulls[pr.number]=pr
  m.reviews[documentKey(gate,t?.id)]=gateLink(pr,gate,revision)
  if(t)m.tasks[t.id].url=pr.url
}
async function document(api,c,p,m,stage,revision,files){
  const id=stage+'-'+revision.slice(0,12)
  const key=[p.run,stage,revision]
  const name=spaceFor(p).branch+id
  const base=await ref(api,'develop')
  const prior=m.documents[stage]
  if(prior?.revision===revision)return m.pulls[prior.number]
  fresh(base===m.develop,'The development base advanced. Reconcile before proposing changes.')
  const title=({brief:'Product brief',design:'Technical design and task plan',handoff:'Release evidence and rollback'})[stage]
  const snap=await pushSnapshot(api,c,p,{name,base,prior:null,files,title,key})
  const pr=await pull(api,c,p,{base:'develop',baseSha:base,branch:name,sha:snap.sha,
    title:title+' · '+p.name,key,description:'Related to #'+m.root.number+'.\n\nReview the scoped document at revision '+revision+'.'})
  m.documents[stage]={revision,number:pr.number}
  track(m,pr,stage,revision)
  return pr
}
async function merge(api,c,m,pr,receipts){
  const receipt=await mergeVerified(api,c,pr,receipts)
  Object.assign(pr,{status:'merged',merge:receipt.merge,integration:receipt.integration})
  if(pr.base==='develop')m.develop=receipt.merge
  return receipt
}
async function implementation(api,c,p,m,t,db){
  const repo=new Repository(db.root,p.run)
  const task=m.tasks[t.id]
  const prior=task.branch
  const name=spaceFor(p).branch+t.branch.replace('issue/','')
  if(prior&&prior.name!==name){
    const old=m.pulls[task.pr]
    if(['open','verified'].includes(old?.status)){
      const remote=await api.get('/pulls/'+old.number)
      if(remote.state==='open'){
        fresh(remote.head.sha===old.sha,'Unreviewed changes appeared on an earlier task.')
        await api.write('PATCH','/pulls/'+old.number,{state:'closed'})
      }
      old.status='superseded'
    }
    task.branch=null
    task.pr=null
  }
  const base=await ref(api,'develop')
  fresh(base===m.develop,'The development branch changed before implementation.')
  const testOnly=t.status==='code'
  const files=repo.snapshot(t.head,testOnly?[t.testFile]:[t.source])
  if(testOnly){
    // A fresh task records the tests before the implementation. The scaffold
    // and architecture have already been reviewed on the design pull request.
    fresh(Boolean(t.baseline?.expectedFailure),'No expected initial failing check was observed.')
  }
  const key=[p.run,name,t.head]
  const revision=await pushSnapshot(api,c,p,{name,base,prior:task.branch?.sha||null,files,
    title:t.id+' '+(testOnly?'Record tests':'Implement approved change'),key})
  task.branch=revision
  task.local=t.head
  if(testOnly)return
  const pr=await pull(api,c,p,{base:'develop',baseSha:base,branch:name,sha:revision.sha,title:t.id+' · '+t.title,
    key:[p.run,name,'pr'],description:'Related to #'+task.record.number+'.\n\n'+plan(p,t,m)+'\n\nEach repair must pass new checks and an independent review.'})
  task.pr=pr.number
  track(m,pr,'engineering',t.head,t)
  track(m,pr,'qa',t.head,t)
}
async function release(api,c,p,m,db,checkpoint){
  const repo=new Repository(db.root,p.run)
  const files=repo.snapshot(p.packet.head,['docs/release/handoff.md'])
  files['docs/decisions/outcomes.md']=outcomes(p)
  const pr=await document(api,c,p,m,'handoff',p.packet.head,files)
  checkpoint()
  if(pr.status!=='merged'){
    const reviewer=reviewerFor(db,p,p.routes.release,c)
    const docs=pr.handoffReceipt||await verifiedGate(api,c,pr,reviewer,'handoff',p.packet.head)
    fresh(docs.actorId===reviewer.id&&docs.actor===reviewer.login&&docs.revision===p.packet.head,'Review owner changed before handoff.')
    pr.handoffReceipt=docs
    pr.checks=docs.checks
    pr.approval={actor:docs.actor,url:docs.url,revision:docs.revision}
    checkpoint()
    await merge(api,c,m,pr,[docs])
    checkpoint()
  }
  const baseSha=await ref(api,'main')
  fresh(baseSha===m.main&&await ref(api,'develop')===m.develop,'The release target moved. Rebuild the packet.')
  const promotion=await pull(api,c,p,{base:'main',branch:'develop',sha:m.develop,baseSha,
    title:'Handoff · '+p.name,key:[p.run,p.packet.head,'release'],description:'Related to #'+m.root.number+
      '.\n\nReview the handoff and rollback record at '+p.packet.head+'. No publication or deployment is included.'})
  track(m,promotion,'release',p.packet.head)
}

async function retireEarlierPulls(api,c,p,m){
  for(const history of m.history){
    const branchPrefix=spaceFor({...p,run:history.run}).branch
    for(const prior of Object.values(history.pulls||{})){
      if(!['open','verified'].includes(prior.status))continue
      const remote=await api.get('/pulls/'+prior.number)
      fresh((prior.branch.startsWith(branchPrefix)||prior.branch==='develop'&&prior.base==='main')&&
        remote.id===prior.id&&remote.head.repo?.id===c.repositoryId&&remote.base.repo?.id===c.repositoryId&&
        remote.head.ref===prior.branch&&remote.head.sha===prior.sha&&remote.base.ref===prior.base&&
        remote.body?.includes('<!-- teamroom:'+c.repositoryId+':'+p.id+':')&&!remote.merged,
        'An earlier proposal changed outside the team. Check the previous pull request before continuing.')
      if(remote.state==='open')await api.write('PATCH','/pulls/'+prior.number,{state:'closed'})
      fresh((await api.get('/pulls/'+prior.number)).state==='closed','Confirm the superseded pull request.')
      prior.status='superseded'
    }
    await retireTasks(api,c,p,history)
  }
}

export async function synchronize({api,c,p,db,event,m,checkpoint}){
  await api.verify(event.kind==='start'||!m.root)
  const {kind,task,gate}=event
  const t=p.tasks.find(t=>t.id===task)
  if(kind==='start'||!m.root){
    m.main=await ref(api,'main')
    m.develop=await ref(api,'develop')
    if(!m.main||!m.develop)throw blocked('Prepare reviewed main and develop branches before linking.')
    if(p.repository.issue){
      const original=await api.get('/issues/'+p.repository.issue)
      fresh(!original.pull_request&&original.state==='open'&&original.id===p.repository.issueId&&digest([original.title,original.body])===p.repository.input,
        'The original issue has changed. Review the new request.')
      m.root={number:original.number,url:original.html_url,id:original.id,state:original.state,node:original.node_id}
    }else m.root=await issue(api,c,p,'project',p.name,summary(p))
    m.url=m.root.url
    checkpoint()
  }
  if(kind!=='start')await checkSource(api,p,m)
  if(t&&m.tasks[t.id]?.record&&['tests','code','repair','review','ci','qa','integrate','approve'].includes(kind)){
    const landed=kind==='integrate'&&m.tasks[t.id].pr&&
      (await api.get('/pulls/'+m.tasks[t.id].pr)).merged===true
    await checkTask(api,c,p,m,t.id,landed)
  }
  await retireEarlierPulls(api,c,p,m)
  if(kind==='start')return
  if(kind==='decide'){
    const d=p.decisions.find(d=>d.id===event.decision)
    if(d)await comment(api,c,p,m.tasks[d.task]?.record?.number||m.root.number,['decision',d.id],
      '## Agreed decision\n\n'+d.question+'\n\n'+d.answer+'\n\nScope '+(d.task||'project')+' · Revision '+event.revision)
  }
  if(kind==='brief'&&p.brief&&p.phase==='brief-review'){
    await document(api,c,p,m,'brief',p.brief.revision,{'docs/product/brief.md':p.brief.body+'\n','docs/decisions/outcomes.md':outcomes(p)})
  }
  if(kind==='design'&&p.design&&p.phase==='design-review'){
    const files=seedFiles(p)
    files['docs/decisions/outcomes.md']=outcomes(p)
    await document(api,c,p,m,'design',p.design.revision,files)
  }
  if(kind==='approve'){
    const a=recordApproval(p,gate,task)
    const pr=m.pulls[a.remoteReview.pr]
    if(!pr)throw blocked('No verified pull request for this gate.')
    await comment(api,c,p,pr.number,['approval',a.remoteReview.id],
      '## '+humanGate(gate)+' accepted\n\n'+a.note+'\n\nPolicy '+a.policy+
      (a.disposition?.exceptions?.length?'\n\nExcluded after review\n\n'+a.disposition.exceptions.map(x=>x.id+' · '+x.reason).join('\n'):'')+
      '\n\nReviewer '+a.remoteReview.actor+' · '+a.remoteReview.url+
      '\n\nRevision '+a.revision+' · Commit '+a.remoteReview.sha+' · '+a.remoteReview.checks.url)
    pr.checks=a.remoteReview.checks
    if(['brief','design'].includes(gate))await merge(api,c,m,pr,[a.remoteReview])
    if(gate==='design'){
      checkpoint()
      await ensureTaskIssues(api,c,p,m,checkpoint)
    }
  }
  if(kind==='return'||kind==='reopen'){
    const f=p.feedback.findLast(x=>x.gate===gate&&(x.task??null)===task)
    if(f)await comment(api,c,p,m.tasks[task]?.record?.number||m.root.number,[kind,event.revision],
      '## Rework requested\n\n'+f.reason+'\n\nReview '+(gate||'project')+' again after revision.')
  }
  if(['tests','code','repair'].includes(kind)&&t&&t.head===event.head)
    await implementation(api,c,p,m,t,db)
  const pr=t&&m.pulls[m.tasks[t.id]?.pr]
  if(['review','qa'].includes(kind)&&t&&t.head===event.head)await publishReview(api,c,p,t,pr,kind)
  if(kind==='ci'&&pr&&t.head===event.head&&t.status==='engineering'){
    await currentPull(api,c,pr)
    pr.checks=await actionsEvidence(api,c,pr)
    pr.status='verified'
  }
  if(kind==='integrate'&&t?.status==='done'){
    fresh(pr&&m.tasks[t.id].local===t.head,'The task head is no longer current.')
    const receipts=['engineering','qa'].map(g=>recordApproval(p,g,t.id).remoteReview)
    await merge(api,c,m,pr,receipts)
    const number=m.tasks[t.id].record.number
    await comment(api,c,p,number,['merge',pr.merge],'Verified integration '+pr.merge+' from '+pr.url+
      '\n\nPull request checks '+pr.checks.url+' · Integrated branch checks '+pr.integration.url+
      '\n\nEngineering '+receipts[0].url+' · QA '+receipts[1].url)
    await closeTask(api,c,p,m,t.id,true)
  }
  if(kind==='release'&&p.packet)await release(api,c,p,m,db,checkpoint)
  if(kind==='promote'&&p.proposed){
    const a=recordApproval(p,'release')
    const target=m.pulls[a.remoteReview.pr]
    const receipt=await merge(api,c,m,target,[a.remoteReview])
    m.main=receipt.merge
    await comment(api,c,p,m.root.number,[p.run,'handoff',receipt.merge],
      '## Handoff approved\n\nRelease review '+a.remoteReview.url+'\n\nVerified tree '+receipt.tree+' at '+receipt.merge+
      '.\n\nMain branch checks '+receipt.integration.url+'\n\nNo deployment was performed.')
    await closeMilestone(api,c,p,m)
    m.handoff=receipt
  }
}
const humanGate=g=>g.charAt(0).toUpperCase()+g.slice(1)
export function initialMirror(p,old={}){
  return {run:p.run,root:old.root,url:old.url,main:old.main,develop:old.develop,
    reviews:{},tasks:{},documents:{},pulls:{},actions:old.actions||{},history:old.history||[]}
}
