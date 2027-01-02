import test from 'node:test'
import assert from 'node:assert/strict'
import {bench,fixtureProvider} from './fixtures/bench.mjs'
import { Repository } from '../lib/repository.mjs'
import { execute } from '../lib/execute.mjs'
import { id,offline } from '../lib/errors.mjs'

for(const stack of ['javascript','python','typescript'])test(stack+' travels through real Git, review rejection, repair, independent checks and handoff',async t=>{
  const b=bench(t,{reject:true})
  b.newProject({stack})
  const p=await b.drive()
  assert.equal(p.phase,'done',JSON.stringify([p.stop,p.tasks[0]?.stop,b.ledger.jobs(p.id,2).map(j=>[j.kind,j.error])]))
  const task=p.tasks[0]
  assert.equal(task.history[0].evidence.review.passed,false)
  assert.notEqual(task.history[0].head,task.head)
  assert.equal(task.evidence.review.sha,task.head)
  assert.equal(task.evidence.qa.sha,task.head)
  assert.notEqual(task.evidence.review.environment.id,task.evidence.qa.environment.id)
  assert.equal(p.packet.tree,p.finished.tree)
  for(const [kind,e] of Object.entries(task.evidence)){
    assert.equal(e.receipt.environment,e.environment.id)
    assert.equal(e.receipt.policy,p.policy)
    assert.equal(e.receipt.design,p.design.revision)
    assert.equal(e.receipt.head,task.head)
    assert.deepEqual(e.receipt.requirements,task.acceptance)
    assert.ok(e.receipt.command.includes(kind==='qa'?'acceptance/':'tests/'))
  }
  assert.match(p.packet.body,/Approval trail/)
  assert.ok(p.packet.body.includes(p.policy))
  assert.equal(p.approvals.filter(a=>a.actor===b.partner).length,4)
  assert.equal(p.approvals.at(-1).actor,b.lead)
  assert.equal(b.ledger.jobs(p.id).filter(j=>j.kind==='repair').length,1)
  const repo=new Repository(b.dir,p.run)
  assert.equal(repo.verify().main,p.finished.head)
  assert.ok(repo.files(p.finished.head).includes(task.source))
})
test('a failure found only in QA invalidates the prior engineering receipt',async t=>{
  const b=bench(t,{defect:true})
  b.newProject()
  const p=await b.drive()
  assert.equal(p.phase,'done',JSON.stringify(p.tasks[0]?.stop))
  assert.ok(p.approvals.some(a=>a.gate==='engineering'&&!a.current))
  assert.equal(p.tasks[0].history[0].evidence.qa.checks[0].ok,false)
})
test('the same operation cannot commit twice and stale browser revisions cannot replace data',t=>{
  const b=bench(t)
  const p=b.newProject()
  const key=id()
  const payload={type:'message',note:'One note'}
  b.ledger.edit(p.id,b.partner,p.rev,key,payload)
  b.ledger.edit(p.id,b.partner,p.rev,key,payload)
  assert.equal(b.current().chat.length,1)
  assert.throws(()=>b.ledger.edit(p.id,b.partner,p.rev,id(),payload),/revision/)
  assert.throws(()=>b.ledger.edit(p.id,b.partner,p.rev,key,{...payload,note:'other'}),/revision/)
})
test('a decision cancels a running job and an expired lease cannot save its result',async t=>{
  let clock=1
  const b=bench(t,{clock:()=>clock})
  b.newProject()
  const stale=b.ledger.claim(100)
  clock+=300
  const newLease=b.ledger.claim(100)
  assert.notEqual(newLease.token,stale.token)
  assert.equal(b.ledger.finish(stale,{result:{body:'expired'}}),false)
  b.edit({type:'ask',question:'Where does the result go?'},b.partner)
  assert.equal(b.ledger.finish(newLease,{result:{body:'late'}}),false)
  assert.equal(await b.runner.one(),false)
  b.edit({type:'decide',id:b.current().questions[0].id,note:'Keep it local.'},b.partner)
  assert.equal(await b.runner.one(),true)
  assert.equal(b.current().phase,'brief-review')
})
test('restarting after a committed but unacknowledged step reconciles one successor',async t=>{
  const b=bench(t)
  b.newProject()
  await b.runner.one();b.sign();await b.runner.one();b.sign();await b.runner.one()
  const lease=b.ledger.claim()
  const result=await execute({...lease,storage:b.dir,provider:fixtureProvider()})
  b.ledger.settle=()=>{}
  b.ledger.finish(lease,{result})
  b.ledger.close()
  b.open()
  const repo=new Repository(b.dir,lease.p.run)
  assert.equal(repo.head(result.branch),result.head)
  assert.equal(b.ledger.jobs(b.id).filter(j=>j.status==='queued').length,1)
  assert.equal(b.ledger.finish(lease,{result}),false)
  const p=await b.drive()
  assert.equal(p.phase,'done')
})
test('provider outage retries are bounded and do not count as human returns',async t=>{
  let clock=1
  const b=bench(t,{clock:()=>clock,provider:{generate(){throw offline()}}})
  b.newProject()
  for(let i=0;i<3;i++){await b.runner.one();clock+=9000}
  assert.equal(b.current().stop.code,'offline')
  assert.deepEqual(b.current().returns,{})
  assert.equal(await b.runner.one(),false)
})
test('revocation, project caps and the global stop all prevent further processing',async t=>{
  const b=bench(t)
  let p=b.newProject()
  b.ledger.halt(true)
  assert.equal(await b.runner.one(),false)
  b.ledger.halt(false)
  const lease=b.ledger.claim()
  b.ledger.useGrant(p.id,b.lead,p.rev,p.connection,true)
  assert.equal(b.ledger.valid(lease),false)
  assert.equal(await b.runner.one(),false)
  p=b.newProject({budget:{calls:1}})
  await b.runner.one()
  b.sign()
  assert.equal(await b.runner.one(),false)
  assert.match(b.current().stop.reason,/budget/)
})

for(const repeat of [false,true])test('a repeated repair creates no commit and '+(repeat?'stops after bounded corrections':'receives a correction before a fresh repair'),async t=>{
  const provider=fixtureProvider({defect:true})
  let calls=0,now=Date.now()
  const attempts=[]
  const b=bench(t,{clock:()=>now,provider:{
    async generate(request){
      if(request.kind==='repair'){
        attempts.push(request.fields.correction)
        if(!calls++||repeat)return {value:{source:request.fields.prior,reason:'Repeated response'},tokens:12}
      }
      return provider.generate(request)
    }
  }})
  b.newProject()
  const held=await b.drive()
  assert.equal(held.phase,'build')
  const {head,history}=held.tasks[0]
  assert.equal(history.length,1)
  const repo=new Repository(b.dir,held.run)
  assert.equal(repo.head(held.tasks[0].branch),head)
  let result=held
  for(let i=0;i<3&&!result.tasks[0].stop&&result.phase!=='done';i++){
    now+=20000
    result=await b.drive()
  }
  assert.match(attempts[1],/repeated the rejected source/)
  if(repeat){
    assert.equal(result.tasks[0].stop.code,'model-output')
    assert.equal(attempts.length,3)
    assert.equal(result.tasks[0].head,head)
    assert.equal(result.tasks[0].failures,1)
    assert.equal(b.ledger.claim(),null)
  }else{
    assert.equal(result.phase,'done')
    assert.equal(attempts.length,2)
    assert.notEqual(result.tasks[0].head,head)
    assert.equal(result.tasks[0].history.length,1)
  }
})
