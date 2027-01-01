// Faults and approvals belong exclusively to a synthetic exercise. The driver
// cannot load operator settings, a user's project or a live GitHub transport.
import assert from 'node:assert/strict'
import { connected } from './journey.mjs'
import { Repository } from '../../lib/repository.mjs'
import { availableReviews } from '../../lib/state.mjs'
import { activityTotals } from '../../lib/activity.mjs'

const edge={input:'  LaMp   STanD  ',expected:'lamp   stand'}
const answer='Handle one string. Trim both ends, lowercase the text, preserve internal spaces and return an empty string for a blank label.'
export function contractFinding(tasks){
  if(tasks.length!==1)return 'This exercise has one string transformation. Propose one function with all three requirements.'
  for(const {input,expected} of [...tasks[0].tests,...tasks[0].qa]){
    if(typeof input!=='string')return 'Use only string examples for a single shelf label.'
    const required=input.trim().toLowerCase()
    if(expected!==required)return 'Recheck the example. Input '+JSON.stringify(input)+' should give '+JSON.stringify(required)+
      '. Keep punctuation and internal spaces. Use simple words and spaces for the two separate examples.'
  }
  return null
}
const stage=p=>p.phase==='build'?p.tasks[0]?.status:p.phase
const insertFault=(stack,source)=>{
  if(stack==='python')return source.replace(/\n( +)(?=\S)/,(_,indent)=>'\n'+indent+'if value == '+JSON.stringify(edge.input)+': return "fault-injection"\n'+indent)
  return source.replace('{','{\n  if (value === '+JSON.stringify(edge.input)+') return "fault-injection"\n')
}

export async function trial(t,{stack,provider,model,log=()=>{}}){
  const barrier=Promise.withResolvers()
  const release=Promise.withResolvers()
  let armed=true,inject=false,interrupted=false,reviewed=false
  const fixture={
    async generate(request){
      if(armed){
        armed=false
        barrier.resolve()
        await release.promise
        return {value:{body:'Invalidated initial attempt.'},tokens:0}
      }
      // Synthetic narrow review of the intentionally faulty attempt. Its unit
      // suite must pass. Only the separate acceptance suite knows this example.
      if(request.kind==='review'&&request.fields.source.includes('fault-injection')){
        return {value:{approved:true,line:0,finding:'Synthetic test review limited to the passing unit examples.'},tokens:0}
      }
      const response=await provider.generate(request)
      const {value}=response
      if(request.kind==='design'&&value.tasks?.length===1)value.tasks[0].qa.push(edge)
      if(inject&&request.kind==='repair'){
        value.source=insertFault(stack,value.source)
        assert.ok(value.source.includes('fault-injection'),'The deliberate acceptance defect did not attach.')
        inject=false
      }
      return response
    }
  }
  const b=await connected(t,{seed:{stack,example:'Given the text EXAMPLE with spaces on both sides, return example with no surrounding spaces.'},provider:fixture,model})
  const started=Date.now(),events=[]
  const record=event=>{events.push(event);log(stack,event)}
  await b.send()
  const first=b.runner.one()
  try{
    await Promise.race([barrier.promise,first.then(()=>{throw Error('Worker stopped before the active decision.')})])
    const q=b.edit({type:'ask',question:'What should happen to whitespace and mixed case?'})
    assert.equal(b.ledger.jobs(b.id)[0].status,'superseded')
    b.edit({type:'decide',id:q.questions[0].id,note:answer},b.partner)
    b.runner.invalidate()
  }finally{release.resolve()}
  assert.equal(await first,false)
  record('Decision cancelled an active planning attempt')
  for(let step=0;step<135;step++){
    const p=b.current()
    if(p.phase==='done')break
    const reason=p.stop||p.tasks.find(t=>t.stop)?.stop
    if(reason)throw Error(p.phase+' stopped. '+reason.reason)
    const q=p.questions.find(q=>q.status==='open')
    if(q){
      assert.ok(p.decisions.length<4,'Too many clarification attempts.')
      b.edit({type:'decide',id:q.id,note:answer},b.partner)
      continue
    }
    if(b.ledger.waiting(b.id)){
      if(await b.link.one())continue
      const view=b.link.view(p)
      const doc=view.reviews['project-handoff']
      if(doc&&!b.g.reviews.some(r=>r.pr===doc.number)&&/assigned human/.test(view.message)){
        b.g.sign(doc.number,b.g.config.reviewers.tester,doc.phrase)
        b.tick()
        continue
      }
      throw Error('Synchronization stopped. '+view.message)
    }
    const check=availableReviews(p).find(r=>r.ready)
    if(check?.gate==='design'){
      const finding=contractFinding(p.tasks)
      if(finding){
        b.edit({...check,type:'return',note:finding},b.partner)
        record('Test operator returned inconsistent design examples for correction')
        continue
      }
    }
    if(check?.gate==='engineering'&&!reviewed){
      const pr=b.link.view(p).tasks[check.task].pr
      b.g.sign(pr,b.g.config.reviewers.helper,'Explain the handling of internal spaces in a short source comment. Keep the same contract.',{state:'CHANGES_REQUESTED'})
      await b.link.poll(p,b.g.api.client())
      assert.equal(b.current().tasks[0].status,'repair')
      reviewed=inject=true
      record('Assigned test reviewer returned the implementation for revision')
      continue
    }
    if(await b.review())continue
    const before=stage(p)
    if(!await b.runner.one()){
      assert.ok(b.ledger.jobs(b.id).some(j=>j.status==='queued'),'No valid successor for '+before)
      b.tick(10000)
      continue
    }
    const current=b.current()
    record(before+' → '+stage(current))
    if(!interrupted&&current.tasks[0]?.status==='code'){
      await b.restart()
      assert.equal(b.current().rev,current.rev)
      interrupted=true
      record('Reopened SQLite ledger and Git while test commit awaited synchronization')
    }
  }
  const p=b.current(),task=p.tasks[0]
  assert.equal(p.phase,'done')
  assert.ok(interrupted&&reviewed&&!inject)
  assert.equal(b.ledger.waiting(p.id),false)
  assert.equal(p.approvals.filter(a=>a.current&&a.remoteReview).length,5)
  assert.ok(p.approvals.some(a=>!a.current&&a.gate==='engineering'))
  const failure=task.history.find(h=>h.evidence.qa?.checks.some(c=>!c.ok&&c.actual==='fault-injection'))
  assert.ok(failure,'Independent QA did not catch the intended fault.')
  assert.notEqual(failure.head,task.head)
  assert.ok(Object.values(task.evidence).every(e=>e.passed&&e.sha===task.head))
  assert.equal(new Set(Object.values(task.evidence).map(e=>e.environment.id)).size,4)
  assert.equal(b.g.pulls.filter(pr=>pr.title.startsWith('T1')).length,1)
  assert.equal(b.g.pulls.filter(pr=>pr.merged).length,5)
  assert.ok(b.g.pulls.every(pr=>pr.state==='closed'))
  assert.equal(b.g.issues.length,2)
  assert.doesNotMatch(JSON.stringify(b.g.calls),/PRIVATE_SENTINEL|Invalidated initial attempt/)
  const repo=new Repository(b.dir,p.run)
  const clean=repo.read(p.finished.head,task.source)
  assert.doesNotMatch(clean,/fault-injection/)
  assert.equal(repo.tree(p.finished.head),p.finished.tree)
  return {at:new Date(started).toISOString(),elapsed:Date.now()-started,stack,model,
    synthetic:{github:true,people:true,firstDraft:true,acceptanceCase:true,repairMutation:true,narrowInterimReview:true},
    events,code:clean,rejected:task.history[0].head,failedQA:failure.head,repaired:task.head,
    merged:p.finished.head,tree:p.finished.tree,steps:Object.values(task.evidence).map(e=>e.receipt),
    usage:p.usage,stats:activityTotals(b.ledger,p,b.link.saved(p)),approvals:p.approvals.map(a=>[a.gate,a.current])}
}
