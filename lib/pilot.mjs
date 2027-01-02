import { blocked,denied,invalidated,requireThat,text } from './errors.mjs'
import { digest,gaps,rulesRevision } from './contracts.mjs'

// This is separate from project delivery and never authorizes publishing.
export const pilotChecks=[
  'An independent person rebuilt both handoffs using GitHub and located the rollback steps.',
  'The private Project, App scope, identity mappings and permissions were checked in the intended personal account.',
  'The isolation, stale approval, interruption, recovery and stop drills passed with no unresolved blocking defect.',
  'Two participants verified their own eligible plans, disabled paid spending and exercised revocation and expiry.',
  'The applicable SDLC controls, membership, first scope and remaining risks were reviewed.'
]
const isSha=s=>typeof s==='string'&&/^[0-9a-f]{40}$/.test(s)
const sorted=values=>[...values].sort()
const distinct=values=>new Set(values).size
const exact=(a,b)=>a?.id===b?.id&&a?.slug===b?.slug&&a?.board===b?.board&&a?.boardNumber===b?.boardNumber&&a?.visibility==='private'&&b?.visibility==='private'
export const pilotScope=p=>digest([p.id,p.owner,p.seed,p.stack,p.profile,p.repository,p.routes,p.policy,p.connection])
export function requirePilot(p,proof){
  if(!p.pilot&&p.repository?.purpose!=='pilot')return
  if(!p.pilot)throw blocked('Pilot on hold. The lead must review this private intake first.')
  if(p.pilot.state!=='approved'||!proof||proof!==p.pilot.revision||p.pilot.scope!==pilotScope(p)||
     p.pilot.actor!==p.owner||p.repository?.visibility!=='private'){
    throw blocked('Pilot on hold. The lead must review this intake and its current evidence before starting.')
  }
}
function approvalsFor(p,t,gate){
  const revision=t?.head??(gate==='release'?p.packet?.head:p[gate]?.revision)
  const current=p.approvals.filter(a=>a.current&&a.gate===gate&&a.task===(t?.id??null))
  const a=current[0],r=a?.remoteReview
  if(current.length!==1||!r||a.actor!==p.routes[gate]||a.policy!==rulesRevision||r.gate!==gate||
    a.revision!==revision||r.revision!==revision||!r.id||!r.actorId||!isSha(r.tree)||!isSha(r.sha)||
    !r.checks?.run||r.checks.sha!==r.sha||!r.checks.proof?.length)return null
  return {gate,actor:a.actor,reviewer:r.actorId,pr:r.pr,sha:r.sha,review:r.id,run:r.checks.run}
}
export function trialReceipt(p){
  if(p.phase!=='done'||p.repository?.visibility!=='private'||p.repository.purpose!=='trial'||p.origin||p.policy!==rulesRevision||
    !p.packet?.verified||!p.tasks.length||!p.finished?.remote||p.finished.tree!==p.packet.tree)return
  const {merge,tree,pr,integration}=p.finished.remote
  if(!isSha(merge)||!isSha(tree)||!pr||integration?.branch!=='main'||integration.sha!==merge||!integration.proof?.length||!integration.run)return
  const signers=['brief','design','release'].map(g=>approvalsFor(p,null,g))
  if(signers[2]?.pr!==pr)return
  const tasks=[]
  for(const t of p.tasks){
    const results=['code','review','ci','qa'].map(k=>t.evidence[k])
    if(t.status!=='done'||!isSha(t.integrated)||results.some(r=>!r?.passed||r.sha!==t.head||!r.environment?.id)||
      distinct(results.map(r=>r.environment.id))!==4)return
    signers.push(approvalsFor(p,t,'engineering'),approvalsFor(p,t,'qa'))
    tasks.push({id:t.id,head:t.head,integrated:t.integrated,returned:t.history.some(h=>h.head!==t.head&&isSha(h.head))})
  }
  if(signers.some(r=>!r)||distinct(signers.map(r=>r.reviewer))<2||distinct(signers.map(r=>r.actor))<2)return
  return {id:p.id,run:p.run,repo:p.repository.id,slug:p.repository.slug,merge,tree,pr,integration:integration.run,signers,tasks}
}

function usersFor(store,trial){
  // A grant by itself proves nothing. Match a completed inference to its own
  // project, current cycle and issued grant. No provider identifiers leave here.
  return store.all(`SELECT DISTINCT g.uid FROM jobs j
    JOIN grants g ON g.project=j.project AND g.id=json_extract(j.specification,'$.grant')
    JOIN users u ON u.id=g.uid AND u.disabled=0
    WHERE j.project=? AND json_extract(j.specification,'$.run')=? AND j.status='complete'
    AND j.charge>0 AND g.type='personal' AND g.registration IS NOT NULL`,trial.id,trial.run).map(u=>u.uid)
}
function access(store,actor,p){
  if(!store.get('SELECT 1 FROM users WHERE id=? AND admin=1 AND disabled=0',actor)||p&&p.owner!==actor)throw denied()
}
const key=id=>'pilot:'+id
export function pilotReport(store,connector,actor,p){
  access(store,actor,p)
  const target=connector?.description(actor)
  const bound=!!p&&exact(p.repository,target)&&p.repository.purpose==='pilot'&&!p.origin
  const all=store.projects(actor).filter(t=>t.owner===actor&&t.repository?.id!==p?.repository?.id&&
    !t.repository?.reconcile&&t.repository?.slug.split('/')[0]===target?.slug.split('/')[0]&&!store.waiting(t.id)).map(trialReceipt).filter(Boolean)
    .sort((a,b)=>a.id.localeCompare(b.id))
  const unique=[]
  for(const t of all)if(!unique.some(u=>u.run===t.run||u.merge===t.merge))unique.push(t)
  const users=new Set(unique.flatMap(t=>usersFor(store,t)))
  const members=p?store.members(p.id):[]
  const mapping=members.map(m=>[m.id,connector?.c?.reviewers?.[m.login]?.id||null]).sort()
  const assigned=p?sorted(new Set(Object.values(p.routes))):[]
  const readyTeam=assigned.length>=2&&assigned.every(uid=>mapping.find(m=>m[0]===uid)?.[1])
  const checks=[
    [bound,'Choose a fresh pilot intake linked to the intended private repository. Archives and public repositories cannot qualify.'],
    [unique.length>=2,'Complete two distinct end-to-end trials in a separate private test repository with independent GitHub reviews and Actions.'],
    [unique.some(t=>t.tasks.some(w=>w.returned)),'Return a defective candidate and verify its replacement in the trial.'],
    [users.size>=2,'Run real work using two different members’ personal AI connections in the trials.'],
    [!!target?.board,'Verify a dedicated private Project linked to the pilot repository.'],
    [!!readyTeam,'Assign at least two people with verified GitHub identities.'],
    [!!p&&!gaps(p.seed).length&&!!store.connection(p.connection)&&p.policy===rulesRevision,'Complete the intake and choose an authorized project connection.'],
    [!store.stopped()&&!p?.repository?.reconcile,'Finish recovery and restart the workspace before approval.']
  ]
  const scope=p?pilotScope(p):null
  const revision=digest([scope,unique,sorted(users),mapping,target||null,connector?.c?.workflowBlob,checks,pilotChecks])
  const blockedBy=checks.filter(([ok])=>!ok).map(([,message])=>message)
  const approved=p?.pilot?.state==='approved'&&p.pilot.revision===revision&&!blockedBy.length
  const prior=p?JSON.parse(store.setting(key(p.id))||'[]'):[]
  return {revision,scope,blockedBy,approved:Boolean(approved),name:p?.name,canDecide:!!bound&&p.phase==='intake',
    trials:unique.map(t=>({slug:t.slug,merge:t.merge,pr:t.pr})),people:users.size,prior,checks:pilotChecks}
}
export async function checkPilot(store,connector,actor,p,body,signal,authenticate){
  const report=pilotReport(store,connector,actor,p)
  if(body.revision!==report.revision||body.rev!==p.rev)throw invalidated()
  if(!report.canDecide)throw blocked('Choose a fresh private intake to record this decision.')
  requireThat(['hold','approve','start'].includes(body.choice),'Select a pilot decision.')
  const go=body.choice!=='hold'
  const start=body.choice==='start'
  const note=start?null:text(body.note,'the decision, evidence and any required retest',1600)
  if(go){
    if(report.blockedBy.length)throw blocked(report.blockedBy[0])
    if(start)requirePilot(p,report.revision)
    else requireThat(body.confirm===true&&digest(body.checks??[])===digest(pilotChecks),'Review all required trials and confirm the scope.')
    const repo=await connector.api.client(signal).verify(true)
    if(!exact({...connector.description(actor),id:repo.id,slug:repo.full_name,visibility:repo.visibility},p.repository))throw denied()
  }
  authenticate()
  return store.transaction(()=>{
    const fresh=store.load(p.id,actor)
    const current=pilotReport(store,connector,actor,fresh)
    if(current.revision!==report.revision||fresh.rev!==p.rev)throw invalidated()
    if(start)return report.revision
    const decision={actor,at:store.clock(),state:go?'approved':'hold',scope:report.scope,revision:report.revision}
    const record={...decision,note,checks:go?report.checks:[],trials:report.trials,blockedBy:report.blockedBy}
    store.set(key(p.id),JSON.stringify([...current.prior,record]))
    fresh.pilot=decision
    store.save(fresh,actor,go?'pilot-approved':'pilot-held',{revision:decision.revision})
    return {ok:true}
  })
}
