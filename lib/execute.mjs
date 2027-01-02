import { blocked, requireThat, Fault } from './errors.mjs'
import { Repository } from './repository.mjs'
import { normalizedCase, digest, jobSpec } from './contracts.mjs'
import { checkPath, workspace } from './isolated.mjs'
import { commandFor, seedFiles, serializeTests, verifySource, validateCode, qaPath, expectedFailure } from './program.mjs'
import { hasGate } from './state.mjs'

export const invokesModel=kind=>['brief','design','code','tests','repair','review','qa','release','advice'].includes(kind)
const taskBranch=t=>'issue/'+t.id.toLowerCase()+'-v'+t.epoch
const move=(branch,from,to)=>({branch,from,to})
const clean=s=>s.replace(/[\r\n]+/g,' ').slice(0,170)
function assertDriver(job,p,t){
  const d=job.driver
  requireThat(d.enabled && d.stopAfter && (p.active||job.kind==='advice'&&p.advice) && !p.paused && job.version===p.policy &&
    job.run===p.run && job.project===p.id && d.context.length<=3,'An active current assignment is required.',409,'blocked')
  for(const path of d.context)checkPath(path)
  if(job.kind==='advice')return
  if(job.kind!=='brief' && !hasGate(p,'brief'))throw blocked('Product approval is required.')
  if(!['brief','design'].includes(job.kind)&&(!d.designApproved||!hasGate(p,'design')||d.spec!==p.design.revision)){
    throw blocked('A signed architecture revision is required.')
  }
  if(d.allowed)requireThat(t && d.maxLines===50 && [t.source,t.testFile].includes(d.allowed),'File outside scope.')
}

// Holds the candidate revision immutable until the ledger confirms the lease.
// A crash between Git and SQLite is reconciled by comparing from and to IDs.
export function applyMove(storage,run,change){
  if(!change)return
  new Repository(storage,run).move(change.branch,change.from,change.to)
}
export async function verifyTree(repo,p,head,role,signal){
  const receipts=[]
  for(const t of p.tasks){
    const tests=JSON.parse(repo.read(head,t.testFile))
    const independent=JSON.parse(repo.read(head,qaPath(t)))
    requireThat(digest(t.qa)===digest(independent),'The approved acceptance cases changed.')
    const code=repo.read(head,t.source)
    const e=await verifySource({stack:p.stack,task:t,code,cases:[...tests,...independent],role,signal,sha:head})
    receipts.push(e)
    if(!e.passed)return {verified:false,reason:e.report,receipts}
  }
  return {verified:true,receipts}
}
function packet(p){
  return [
    '# Verification index','Policy '+p.policy,'Product revision '+p.brief.revision,'Design revision '+p.design.revision,
    'Integration commit '+p.base,'Stack '+p.stack+' · Profile '+(p.profile??'utility'),
    '## Approval trail',
    ...p.approvals.filter(a=>a.current).map(a=>[
      '### '+a.gate+' · '+(a.task||'Project'),a.revision+' · '+new Date(a.at).toISOString(),
      a.remoteReview?'Verified human review '+a.remoteReview.url+' · '+a.remoteReview.sha+' · '+a.remoteReview.checks.url:'Local human gate recorded in the workspace.',
      a.note,...(a.disposition?.exceptions||[]).map(x=>'Exception '+x.id+' · '+x.reason)
    ].join('\n\n')),
    ...p.tasks.map(t=>[
      '## '+t.id+' · '+t.title,
      'Requirements '+t.acceptance.join(', '),
      'Candidate '+t.head,
      '    '+commandFor(p.stack,t)+'\n    '+commandFor(p.stack,t,qaPath(t)),
      ...Object.entries(t.evidence).map(([kind,e])=>kind+' · '+e.sha+' · '+e.environment.id+' · '+e.report)
    ].join('\n\n')),
    '## Rollback','Stop the candidate and restore the previous reviewed revision '+p.main+'. Verify the restored application before resuming work.'
  ].join('\n\n')+'\n'
}

export async function execute({storage,p,job,provider,connection,signal,attempt,charge}){
  const t=p.tasks.find(t=>t.id===job.task)
  const {kind,agent,driver:d}=job
  assertDriver(job,p,t)
  const ask=async fields=>{
    signal?.throwIfAborted()
    if(attempt.correction)fields.correction=attempt.correction
    const answer=await provider.generate({p,t,kind,fields,connection,signal,measure:charge})
    charge?.(answer.tokens)
    signal?.throwIfAborted()
    return answer.value
  }
  if(kind==='advice'){
    return workspace(agent,{'brief/original.md':p.seed.idea},()=>ask({
      agent,question:p.advice.note,scope:p.advice.task,context:p.tasks.find(x=>x.id===p.advice.task)?.contract
    }),signal)
  }
  if(kind==='brief'||kind==='design'){
    const files=kind==='brief'?{'brief/original.md':p.original.idea}:{'docs/product/brief.md':p.brief.body}
    return workspace(agent,files,async()=>{
      const draft=await ask({})
      if(kind==='design'&&!draft.question){
        try{jobSpec(draft.tasks,p.stack,p.seed.must)}
        catch(e){throw new Fault(e instanceof Fault?e.message:'Supply every field in the design.',409,'model-output')}
      }
      return draft
    },signal)
  }
  const repo=new Repository(storage,p.run)
  const meta={at:attempt.at,title:'',author:'Teamroom '+agent}
  if(kind==='initialize'){
    const head=repo.start(seedFiles(p),attempt.at)
    return {head,tree:repo.tree(head)}
  }
  if(repo.head('develop')!==p.base)throw blocked('The integration base changed. Reconcile the project.')
  if(t?.branch && repo.head(t.branch)!==t.head)throw blocked('The task branch moved. Review its new head.')
  if(kind==='tests'){
    const branch=taskBranch(t)
    const result=await workspace(agent,{'docs/architecture/design.md':p.design.body},async()=>{
      const tests=await ask({})
      const used=new Set([...t.tests,...t.qa].map(c=>JSON.stringify(c.input)))
      const extra=[]
      for(const example of (tests.additional??[]).slice(0,2)){
        const c=normalizedCase(example)
        if(!used.has(JSON.stringify(c.input)))extra.push(c)
        used.add(JSON.stringify(c.input))
      }
      const suite=serializeTests([...t.tests,...extra])
      const change=repo.build(p.base,{[t.testFile]:suite},{...meta,title:t.id+' Record acceptance examples',allowed:d.allowed})
      const baseline=await expectedFailure({stack:p.stack,task:t,cases:t.tests,signal,sha:change.commit})
      return {branch,head:change.commit,baseline,summary:tests.reason,move:move(branch,null,change.commit)}
    },signal)
    return result
  }
  if(['code','repair','review','ci','qa'].includes(kind)){
    const writing=kind==='repair'||kind==='code'
    const previous=kind!=='code'?repo.read(t.head,t.source):null
    const unit=JSON.parse(repo.read(t.head,t.testFile))
    const qa=kind==='qa'
    let sha=t.head
    let change,proposal
    if(writing){
      const prior=previous || (t.priorHead&&repo.files(t.priorHead).includes(t.source)?repo.read(t.priorHead,t.source):'')
      const context={[t.testFile]:serializeTests(unit),...(prior?{[t.source]:prior}:{})}
      proposal=await workspace(agent,context,async()=>ask({prior,examples:unit}),signal)
      const code=validateCode(proposal.source)
      if(previous&&code===previous){
        throw new Fault('The repair repeated the rejected source verbatim. Choose a different algorithm. Trace the failing case character by character and return corrected code.',409,'model-output')
      }
      change=repo.build(t.head,{[t.source]:code},{...meta,title:clean(t.id+' '+(previous?'Repair ':'Implement ')+t.title),allowed:d.allowed})
      sha=change.commit
    }
    const review=kind==='review'||qa
    const code=repo.read(sha,t.source)
    const cases=qa?JSON.parse(repo.read(sha,qaPath(t))):unit
    const evidence=await verifySource({stack:p.stack,task:t,code,cases,role:agent,signal,sha,
      review:review?async source=>ask({source,cases,observed:'Executable checks for these cases passed.',
        diff:qa?undefined:repo.diff(t.base,sha).slice(0,8000)}):null})
    if(writing){
      evidence.author=proposal.environment
      evidence.change=change
      evidence.reason=proposal.reason
    }
    evidence.receipt={project:p.id,run:p.run,repository:p.repository?.slug??'local',task:t.id,role:agent,step:d.step,attempt:attempt.number,
      policy:p.policy,requirements:t.acceptance,design:p.design.revision,base:t.base,head:sha,command:d.verify,
      started:evidence.environment.started,duration:evidence.environment.elapsed,
      environment:evidence.environment.id,checks:evidence.checks.length,passed:evidence.passed}
    return {head:sha,evidence,move:writing?move(t.branch,t.head,sha):undefined}
  }
  if(kind==='integrate'){
    requireThat(hasGate(p,'qa',t) && t.base===p.base,'Recheck this branch before integration.')
    const merge=repo.candidate(p.base,t.head,attempt.at,'Integrate '+t.id+' after independent verification')
    const cases=[...JSON.parse(repo.read(merge.commit,t.testFile)),...t.qa]
    const receipt=await verifySource({stack:p.stack,task:t,code:repo.read(merge.commit,t.source),
      cases,role:'integration',signal,sha:merge.commit})
    if(!receipt.passed)return {verified:false,reason:receipt.report,receipt}
    return {head:merge.commit,tree:merge.tree,verified:true,receipt,move:move('develop',p.base,merge.commit)}
  }
  if(kind==='release'){
    const evidence=packet(p)
    const report=await workspace(agent,{'docs/release/evidence.md':evidence},()=>ask({evidence:evidence.slice(0,12500)}),signal)
    const file='docs/release/handoff.md'
    const handoff=report.body+'\n\n'+evidence
    const info=repo.build(p.base,{[file]:handoff},{...meta,title:'Prepare reviewed handoff',allowed:file,docs:true})
    const result=await verifyTree(repo,p,info.commit,'release-check',signal)
    if(!result.verified)throw blocked('Reproduction failed. '+result.reason)
    const branch='release/handoff-'+job.key.slice(0,12)
    return {...result,body:handoff,head:info.commit,tree:info.tree,environment:report.environment,
      branch,move:move(branch,null,info.commit)}
  }
  if(kind==='promote'){
    if(!hasGate(p,'release')||repo.head('main')!==p.main||repo.head(p.packet.branch)!==p.packet.head)throw blocked('Recheck the release candidate.')
    const merge=repo.candidate(p.main,p.packet.head,attempt.at,'Record human-approved handoff')
    if(merge.tree!==p.packet.tree)throw blocked('Candidate tree changed.')
    const result=await verifyTree(repo,p,merge.commit,'final-check',signal)
    if(!result.verified)throw blocked('Final verification failed. '+result.reason)
    return {...result,head:merge.commit,tree:merge.tree,move:move('main',p.main,merge.commit)}
  }
  throw blocked('Unsupported execution step.')
}
