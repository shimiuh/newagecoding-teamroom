import { commandFor,qaPath } from './program.mjs'
import { reviewCoverage } from './control-map.mjs'
import { id, text, requireThat, blocked, denied, invalidated } from './errors.mjs'
import { requirePilot } from './pilot.mjs'
import { actorFor, gates, stages, routes, validateRoutes, rulesRevision, intake,
  gaps, budget, digest, stacks, jobSpec, policy, agents, coverage } from './contracts.mjs'

const isLead=(p,u)=>p.owner===u
const permits=(p,u,action)=>p.routes[action]===u
const headFor=(p,key,t)=>key==='brief'?p.brief?.revision:key==='design'?p.design?.revision:key==='release'?p.packet?.head:t?.head
const taskFor=(p,key)=>p.tasks.find(t=>t.id===key)
const pending=(p,t)=>p.questions.some(q=>q.status==='open' && (!q.task || q.task===t?.id))
export const hasGate=(p,gate,t)=>p.approvals.some(a=>a.current && a.gate===gate && a.task===(t?.id??null)
  && a.revision===headFor(p,gate,t) && a.policy===rulesRevision && a.actor===p.routes[gate])
const validPolicy=p=>p.policy===rulesRevision
const failed = (p,t)=>Boolean(p.stop || t?.stop)
const complete = p=>p.phase==='done'

export function project(input,owner){
  const seed=intake(input)
  requireThat(stacks.includes(input.stack),'Select an available development stack.')
  const profile=input.profile??'utility'
  requireThat(['utility','records'].includes(profile),'Select an available application type.')
  const p={id:id(),owner,name:text(input.name,'project name',75),stack:input.stack,profile,original:seed,seed,
    policy:rulesRevision,epoch:1,cycle:1,run:id(),phase:'intake',active:false,stop:null,paused:false,
    approvals:[],decisions:[],questions:[],chat:[],feedback:[],archives:[],tasks:[],
    routes:routes(owner),connection:null,created:Date.now(),budget:budget(input.budget),
    usage:{calls:0,tokens:0,ms:0,unreported:0},returns:{},repository:null}
  return p
}

function assertHuman(p,actor,key){
  if(!permits(p,actor,key))throw denied()
}
function unlocked(p,t){
  return t.depends.every(dep=>taskFor(p,dep)?.status==='done')
}
function ready(p,task){
  return p.active && !p.paused && !task?.paused && validPolicy(p) && !failed(p,task) && !pending(p,task)
}
function archive(p,from,why){
  p.advice=null
  p.archives.push({at:Date.now(),from,why,run:p.run,brief:p.brief,design:p.design,tasks:p.tasks,packet:p.packet,base:p.base,main:p.main,finished:p.finished})
  for(const a of p.approvals)if(stages.indexOf(a.gate)>=stages.indexOf(from))a.current=false
  p.epoch++
  p.cycle++
  p.run=id()
  p.tasks=[]
  p.packet=null
  p.base=null
  p.main=null
  p.stop=null
  p.branch=null
  p.finished=null
  p.proposed=null
  p.phase=from
  p.questions.filter(q=>q.status==='open').forEach(q=>q.status='superseded')
  if(from==='brief')p.brief=null
  p.design=null
}
function withdrawTask(p,t,why){
  for(const a of p.approvals)if(a.task===t.id || a.gate==='release')a.current=false
  if(t.head)t.history.push({head:t.head,reason:why,evidence:t.evidence,at:Date.now()})
  t.evidence={}
  t.epoch++
}
function stopAt(p,t,reason,code){
  const scope=t||p
  scope.stop={reason,code,at:Date.now()}
  scope.epoch++
}
function returns(p,t,gate,note){
  const key=(t?.id||'project')+'-'+gate
  p.returns[key]=(p.returns[key]||0)+1
  if(p.returns[key]>=3)stopAt(p,t,'Three returned reviews. Which direction should the team take? '+note,'returns')
}
function checksFor(gate,t){
  return gates[gate].checks
}
function phaseGate(p,t){
  if(t)return t.status==='engineering'?'engineering':t.status==='qa-review'?'qa':null
  return {'brief-review':'brief','design-review':'design','release-review':'release'}[p.phase]??null
}
export function availableReviews(p){
  return [null,...p.tasks].flatMap(t=>{
    const gate=phaseGate(p,t)
    if(!gate)return []
    return [{gate,task:t?.id??null,revision:headFor(p,gate,t),checks:checksFor(gate,t),
      owner:p.routes[gate],ready:ready(p,t) && (!t||t.base===p.base),phase:gates[gate].phase}]
  })
}
export function explain(p){
  if(!validPolicy(p))return 'Review updated role rules before resuming.'
  if(p.stop)return p.stop.reason
  if(p.paused)return 'Work is paused.'
  if(p.phase==='confirm-handoff')return 'Waiting for GitHub to verify the approved merge.'
  if(complete(p))return 'Handoff signed off. No deployment performed.'
  if(p.phase==='intake')return gaps(p.seed)[0] || 'Confirm the project and enable automation.'
  const q=p.questions.find(q=>q.status==='open')
  if(q)return q.text
  const review=availableReviews(p).find(r=>r.ready)
  if(review)return 'Review '+gates[review.gate].name.toLowerCase()+' and confirm the evidence.'
  const held=p.tasks.find(t=>t.stop)
  if(held)return held.stop.reason
  if(p.tasks.some(t=>t.paused))return 'A work item is paused. The lead can resume it in Team flow.'
  return 'The team is working on the next approved step.'
}

// Claims are per role, step and candidate. Unrelated activity can increment the
// visible project revision without invalidating a different worker's lease.
function job(p,kind,t=null){
  const agent=actorFor(kind)
  const role=agents[agent]
  const status=t?t.status:p.phase
  const join=t?.epoch||0
  const key=digest([p.id,p.run,p.epoch,p.policy,kind,t?.id,join,t?.head,t?.failures,p.base,p.packet?.head,p.connection])
  const action=kind==='tests'?t.testFile:kind==='code'||kind==='repair'?t.source:null
  const context=t ? ['docs/architecture/design.md',t.testFile,t.source] :
    kind==='brief'?['brief/original.md']:kind==='design'?['docs/product/brief.md']:
      ['docs/architecture/design.md','docs/plan/tasks.json']
  return {key,kind,agent,task:t?.id??null,version:p.policy,project:p.id,run:p.run,head:t?.head??p.base,base:p.base,
    driver:{policy,status,step:(t?.id||'project')+'/'+kind,enabled:p.active,
      designApproved:hasGate(p,'design'),spec:p.design?.revision||null,
      context,action:role?.powers||kind,allowed:action,maxLines:action?50:0,
      prerequisites:t?.depends?.map(n=>({task:n,commit:taskFor(p,n)?.integrated??null}))??[],
      acceptance:t?.acceptance??[],profile:p.profile??'utility',stack:p.stack,
      verify:t?commandFor(p.stack,t,kind==='qa'?qaPath(t):t.testFile):'review',
      controls:role?coverage.filter(x=>x.phase===role.phase&&x.mode==='automatic').map(x=>x.id):[],
      stopAfter:true}}
}
export function upcoming(p){
  const discussion=p.advice
  const jobs=automated(p)
  if(!discussion||!p.connection||p.paused||!validPolicy(p)||p.stop||complete(p))return jobs
  const advice=job(p,'advice')
  advice.key=digest([advice.key,discussion.id])
  advice.agent=discussion.agent
  advice.driver.enabled=true
  advice.driver.action='advice'
  advice.driver.context=['brief/original.md']
  return [advice,...jobs]
}
function automated(p){
  if(!ready(p,null) || complete(p))return []
  if(p.phase==='brief')return [job(p,'brief')]
  if(p.phase==='design'&&hasGate(p,'brief'))return [job(p,'design')]
  if(!hasGate(p,'brief')||!hasGate(p,'design'))return []
  if(p.phase==='initialize')return [job(p,'initialize')]
  if(p.phase==='release' && p.tasks.every(t=>t.status==='done' && hasGate(p,'qa',t)))return [job(p,'release')]
  if(p.phase==='promote' && hasGate(p,'release'))return [job(p,'promote')]
  if(p.phase!=='build')return []
  return p.tasks.flatMap(t=>{
    if(!ready(p,t)||!unlocked(p,t)||!['tests','code','repair','review','ci','qa','integrate'].includes(t.status))return []
    if(t.status==='qa' && !hasGate(p,'engineering',t))return []
    if(t.status==='integrate' && !hasGate(p,'qa',t))return []
    return [job(p,t.status,t)]
  })
}
export function requestQuestion(p,{question,task,agent,options,actor}){
  const scope=task?taskFor(p,task):null
  requireThat(!task||scope,'Choose an existing task.')
  requireThat(!scope||scope.status!=='done','Reopen the approved design to change integrated work.')
  requireThat(!complete(p)&&p.phase!=='confirm-handoff','Wait for GitHub confirmation, then reopen this handoff.')
  const q={id:id(),text:text(question,'a question',900),task:scope?.id??null,
    agent:agent||null,actor:actor||null,options:options?.slice(0,3).map(o=>text(o,'an option',500))??[],at:Date.now(),status:'open'}
  p.questions.push(q)
  ;(scope||p).epoch++
  return q.id
}

function repair(p,t,reason,verification){
  withdrawTask(p,t,reason)
  t.direction=reason
  t.status='repair'
  if(verification && ++t.failures>=3)stopAt(p,t,'Three verifications failed on '+t.id+'. What should change? '+reason,'failures')
}
export function remoteFailure(p,task,head,reason){
  const t=taskFor(p,task)
  if(!t||t.head!==head||!['engineering','review','ci','qa','qa-review','integrate'].includes(t.status))throw invalidated()
  t.externalFinding={head,reason,at:Date.now()}
  repair(p,t,reason,true)
}
export function confirmHandoff(p,receipt){
  if(!p.proposed||p.phase!=='confirm-handoff'||p.proposed.tree!==p.packet.tree||!hasGate(p,'release')||!receipt?.merge)throw invalidated()
  p.finished={...p.proposed,remote:receipt}
  p.proposed=null
  p.active=false
  p.phase='done'
}
function revise(p,gate,t,reason){
  if(t)repair(p,t,reason,false)
  else if(gate==='release'){
    p.epoch++
    p.phase='release'
    p.packet=null
  }else archive(p,gate,reason)
}
function approve(p,t,gate,c,actor,at,remoteReview){
  const g=gates[gate]
  if(!ready(p,t)||t && t.base!==p.base)throw blocked('Resolve the pending question or stale base first.')
  if(!Array.isArray(c.checks)||JSON.stringify(c.checks)!==JSON.stringify(checksFor(gate,t)))throw blocked('Confirm each required review check.')
  if(t){
    for(const action of ['code','review','ci',...(gate==='qa'?['qa']:[])]){
      const proof=t.evidence[action]
      if(!proof?.passed || proof.sha!==t.head || !proof.environment?.id)throw blocked('Missing current '+action+' evidence.')
    }
    const workers=Object.values(t.evidence).map(e=>e.environment.id)
    requireThat(new Set(workers).size===workers.length,'Independent environments required.')
  }
  if(gate==='release'&&(!p.packet?.verified || p.tasks.some(t=>t.status!=='done'||!hasGate(p,'qa',t))))throw blocked('The release candidate is incomplete.')
  if(p.repository&&!remoteReview)throw blocked('A verified GitHub review by the assigned human is required.')
  const disposition=reviewCoverage(coverage,gate,c.exceptions)
  const review={gate,task:t?.id??null,revision:c.revision,actor,at,policy:p.policy,current:true,checks:[...c.checks],
    note:text(c.note,'a review rationale',1600),remoteReview:remoteReview??null,
    topics:[...disposition.automatic,...disposition.checklist],disposition}
  p.approvals.push(review)
  p.returns[(t?.id||'project')+'-'+gate]=0
  if(gate==='brief')p.phase='design'
  if(gate==='design')p.phase='initialize'
  if(gate==='engineering')t.status='qa'
  if(gate==='qa')t.status='integrate'
  if(gate==='release')p.phase='promote'
}

export function command(p,c,actor,options={}){
  if(p.phase==='confirm-handoff'&&!['pause','cancel','resume','message'].includes(c.type)){
    throw blocked('Wait for GitHub confirmation before changing the approved handoff.')
  }
  const at=options.at??Date.now()
  const t=c.task?taskFor(p,c.task):null
  if(c.task&&!t)throw invalidated()
  const note=()=>text(c.note,'instructions',2000)
  const lead=()=>{if(!isLead(p,actor))throw denied()}
  const decisionOwner=()=>assertHuman(p,actor,'questions')
  if(c.type==='routes'){
    lead()
    const next=validateRoutes(c.routes,options.members)
    if(p.approvals.some(a=>a.current && next[a.gate]!==a.actor))throw blocked('Reopen the affected phase before replacing an approver.')
    p.routes=next
    p.epoch++
  }else if(c.type==='seed'){
    if(!isLead(p,actor))decisionOwner()
    requireThat(p.phase==='intake','The approved seed cannot be overwritten.')
    p.seed=intake({...c.seed,idea:p.original.idea})
  }else if(c.type==='start'){
    lead()
    requireThat(p.phase==='intake'&&!p.active && c.confirm===true,'Confirm before enabling automation.')
    requirePilot(p,options.pilot)
    if(gaps(p.seed).length)throw blocked(gaps(p.seed)[0])
    requireThat(p.connection,'Choose an authorized model first.')
    requireThat(validPolicy(p),'Review the current policy first.')
    p.active=true
    p.phase='brief'
    p.epoch++
  }else if(c.type==='approve'||c.type==='return'){
    const gate=phaseGate(p,t)
    if(!gate||gate!==c.gate||headFor(p,gate,t)!==c.revision)throw invalidated()
    assertHuman(p,actor,gate)
    if(c.type==='approve')approve(p,t,gate,c,actor,at,options.remoteReview)
    else{
      if(pending(p,t))throw blocked('Resolve the pending question first.')
      const why=note()
      p.feedback.push({gate,task:t?.id,actor,at,reason:why})
      revise(p,gate,t,why)
      returns(p,t,gate,why)
    }
  }else if(c.type==='ask'){
    requestQuestion(p,{question:c.question,task:t?.id,actor})
  }else if(c.type==='message'){
    p.chat.push({actor,at,note:note(),task:t?.id??null})
  }else if(c.type==='advice'){
    requireThat(!p.advice&&!p.paused&&!p.stop&&p.connection&&!complete(p),'Resume or choose an AI connection before asking for advice.')
    requireThat(Object.hasOwn(agents,c.agent),'Choose a team member.')
    if(!isLead(p,actor))decisionOwner()
    p.advice={id:id(),agent:c.agent,actor,at,note:note(),task:t?.id??null}
    p.chat.push({...p.advice})
  }else if(c.type==='dismiss-advice'){
    if(!p.advice||!(p.advice.actor===actor||isLead(p,actor)))throw denied()
    p.advice=null
  }else if(c.type==='decide'||c.type==='withdraw'){
    const q=p.questions.find(q=>q.id===c.id && q.status==='open')
    if(!q)throw invalidated()
    const scope=taskFor(p,q.task)
    if(c.type==='withdraw'){
      if(q.actor!==actor||q.agent)throw denied()
      q.status='withdrawn'
    }else{
      decisionOwner()
      const decision=note()
      q.status='resolved'
      q.decision=decision
      q.resolvedBy=actor
      p.decisions.push({id:q.id,actor,at,task:q.task,question:q.text,answer:decision})
      if(scope){
        if(scope.head && scope.status!=='code')repair(p,scope,decision,false)
        else scope.direction=decision
      }else if(p.phase==='brief-review')archive(p,'brief',decision)
      else if(['design-review','initialize','build','release','release-review','promote'].includes(p.phase))archive(p,'design',decision)
    }
    ;(scope||p).epoch++
  }else if(c.type==='reopen'){
    lead()
    requireThat(['brief','design'].includes(c.gate)&&p.approvals.some(a=>a.current&&a.gate===c.gate),'Choose an approved brief or design.')
    const why=note()
    p.feedback.push({actor,at,gate:c.gate,reason:why})
    archive(p,c.gate,why)
    p.active=true
  }else if(c.type==='unblock'){
    if(!isLead(p,actor))decisionOwner()
    const scope=t||p
    requireThat(scope.stop,'This work is not blocked.')
    if(scope.stop.code==='membership')throw blocked('The lead must reopen the brief to replace withdrawn approvals.')
    const reason=note()
    if(scope.stop.code==='returns')for(const key of Object.keys(p.returns))if(key.startsWith((t?.id||'project')+'-'))p.returns[key]=0
    if(t){ t.failures=0; t.direction=reason }
    p.feedback.push({at,actor,reason,task:t?.id})
    scope.stop=null
    scope.epoch++
  }else if(c.type==='pause-task'||c.type==='resume-task'){
    lead()
    requireThat(p.active&&p.phase==='build'&&t&&t.status!=='done','Choose an active work item.')
    requireThat(Boolean(t.paused)===(c.type==='resume-task'),'This work item has already changed.')
    t.paused=c.type==='pause-task'
    t.epoch++
  }else if(c.type==='pause'||c.type==='resume'||c.type==='cancel'){
    lead()
    requireThat(!complete(p)&&p.active,'No active project.')
    if(c.type==='resume'&&!p.connection)throw blocked('Choose an authorized AI connection first.')
    p.paused=c.type!=='resume'
    p.cancelled=c.type==='cancel'
    p.epoch++
  }else if(c.type==='budget'){
    lead()
    p.budget=budget(c.budget)
    p.epoch++
  }else if(c.type==='transfer'){
    lead()
    requireThat(options.members.includes(c.owner)&&c.owner!==actor&&c.confirm===true,'Choose a different project member and confirm the transfer.')
    p.owner=c.owner
    if(!p.approvals.some(a=>a.current&&a.gate==='release'))p.routes.release=c.owner
    p.paused=p.active
    p.epoch++
  }else if(c.type==='policy'){
    lead()
    requireThat(!validPolicy(p)&&c.confirm===true,'The current rules already apply.')
    if(p.phase!=='intake')archive(p,'brief','Review updated rules.')
    p.policy=rulesRevision
  }else throw blocked('Unknown project action.')
  return p
}

function acceptedDocument(body,p,job,extra={}){
  const content=text(body,'completed document',14000)
  return {body:content,revision:digest([job.key,p.policy,content,extra]),...extra}
}
export function acceptResult(p,claim,result,at=Date.now()){
  const j=upcoming(p).find(entry=>entry.key===claim.key)
  if(!j)throw invalidated()
  const t=taskFor(p,j.task)
  if(j.kind==='advice'){
    p.chat.push({actor:j.agent,at,reply:p.advice.id,note:text(result.body,'advice',14000),task:p.advice.task})
    p.advice=null
    return
  }
  if(result.question){
    requestQuestion(p,{question:result.question,task:j.task,agent:j.agent,options:result.options})
    return
  }
  if(j.kind==='brief'){
    p.brief=acceptedDocument(result.body,p,j)
    p.phase='brief-review'
  }else if(j.kind==='design'){
    const tasks=jobSpec(result.tasks,p.stack,p.seed.must)
    p.design=acceptedDocument(result.body,p,j,{tasks})
    p.tasks=tasks.map(item=>({...item,epoch:1,status:'tests',history:[],failures:0,evidence:{},head:null,base:null,branch:null}))
    p.phase='design-review'
  }else if(j.kind==='initialize'){
    p.base=p.main=result.head
    p.phase='build'
  }else if(j.kind==='release'){
    if(result.verified!==true)throw blocked('The handoff could not be reproduced.')
    p.packet=result
    p.phase='release-review'
  }else if(j.kind==='promote'){
    if(result.tree!==p.packet.tree||!result.verified)throw blocked('The promoted tree was not verified.')
    p.main=result.head
    if(p.repository){
      p.proposed={...result,at}
      p.phase='confirm-handoff'
    }else{
      p.finished={...result,at}
      p.phase='done'
      p.active=false
    }
  }else if(j.kind==='tests'){
    t.base=p.base
    t.head=result.head
    t.branch=result.branch
    t.baseline=result.baseline
    t.testSummary=result.summary
    t.status='code'
  }else if(j.kind==='integrate'){
    if(!result.verified){repair(p,t,result.reason,true);return}
    t.integrated=result.head
    t.status='done'
    p.base=result.head
    for(const other of p.tasks)if(other!==t && other.head && other.status!=='done'){
      // The target changed. Restart only the independent branch and recheck it.
      withdrawTask(p,other,'Integration base advanced.')
      other.priorHead=other.head
      other.status='tests'
      other.head=null
      other.base=null
      other.branch=null
    }
    if(p.tasks.every(x=>x.status==='done'))p.phase='release'
  }else if(['code','repair','review','ci','qa'].includes(j.kind)){
    const writing=j.kind==='code'||j.kind==='repair'
    const evidence=result.evidence
    if(!evidence || !evidence.environment?.id || evidence.sha!==(writing?result.head:t.head))throw invalidated()
    if(writing)t.head=result.head
    if(!evidence.passed){
      t.evidence[j.kind]=evidence
      repair(p,t,evidence.report,true)
      return
    }
    if(writing){t.evidence={code:evidence};t.direction='';t.status='review'}
    else{
      t.evidence[j.kind]=evidence
      t.status=({review:'ci',ci:'engineering',qa:'qa-review'})[j.kind]
    }
  }else throw blocked('No worker is registered.')
}
export function blockJob(p,j,error){
  if(j.kind==='advice'){
    p.chat.push({actor:'system',at:Date.now(),reply:p.advice?.id,note:error.message})
    p.advice=null
    return
  }
  const t=taskFor(p,j.task)
  stopAt(p,t,error.message,error.code)
}
export function limitsExceeded(p){
  if(p.usage.calls>=p.budget.calls || p.usage.tokens>=p.budget.tokens || p.usage.ms>=p.budget.seconds*1000)return 'Project budget reached. Review usage before continuing.'
  return null
}
