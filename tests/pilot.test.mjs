import test from 'node:test'
import assert from 'node:assert/strict'
import { application } from '../lib/application.mjs'
import { bench,sample } from './fixtures/bench.mjs'
import { connected } from './fixtures/journey.mjs'
import { board } from './fixtures/projects.mjs'
import { githubFixture } from './fixtures/github.mjs'
import { Connector } from '../lib/github.mjs'
import { id } from '../lib/errors.mjs'
import { trialReceipt } from '../lib/pilot.mjs'
import { pilotPanel } from '../web/panels.js'

function setup(b){
  const g=githubFixture(),s=b.ledger
  board(g)
  const link=new Connector(s,g.config,g.api)
  const api=application({store:s,identity:b.identity,supervisor:b.runner,connector:link})
  const target=s.create({...sample,name:'Private pilot'},b.lead,{repository:{...link.description(b.lead),purpose:'pilot'}})
  b.identity.join(b.partner,b.identity.invite(b.lead,target.id,'operator'))
  const live=()=>s.load(target.id,b.lead)
  s.grant(target.id,b.lead,live().rev,'ollama','local')
  const token=b.identity.issue(b.lead).token
  const call=(name,body={},session=token)=>api(name,{id:target.id,rev:live().rev,...body},session)
  const choice=(report,choice,v={})=>call('pilot-decision',{revision:report.revision,choice,checks:report.checks,note:'Synthetic pilot evidence only.',confirm:true,...v})
  const start=()=>call('command',{key:id(),action:{type:'start',confirm:true}})
  return {target,call,choice,live,start,g,token}
}

test('only the lead can record a pilot hold and missing trials cannot be replaced by approval flags',async t=>{
  const b=bench(t)
  const {call,choice,start,live}=setup(b)
  const report=await call('pilot')
  assert.ok(report.blockedBy.length>=3)
  await assert.rejects(start(),/Pilot on hold/)
  assert.doesNotMatch(pilotPanel(report),/data-form="pilot-approve"/)
  await assert.rejects(call('pilot',{},b.identity.issue(b.partner).token),/permission/)
  await assert.rejects(choice(report,'approve'),/two distinct/)
  await choice(report,'hold',{note:'Investigate <img src=x>.'})
  const held=await call('pilot')
  assert.equal(held.prior.length,1)
  assert.match(pilotPanel(held),/&lt;img/)
  await assert.rejects(start(),/two distinct|hold/)
  assert.throws(()=>b.ledger.edit(live().id,b.lead,live().rev,id(),{type:'start',pilot:held.revision,confirm:true}),/hold/)
  assert.equal(live().active,false)
  assert.equal(b.ledger.jobs(live().id).length,0)
  assert.equal(b.ledger.waiting(live().id),false)
})

test('only verified, separately reviewed private handoffs are eligible for a pilot decision',async t=>{
  const b=await connected(t,{reject:true})
  await b.until(p=>p.phase==='release-review')
  assert.equal(await b.link.one(),false)
  const h=b.link.view(b.current()).reviews['project-handoff']
  b.g.sign(h.number,b.g.config.reviewers.tester,h.phrase)
  b.tick()
  const p=await b.until(p=>p.phase==='done')
  const receipt=trialReceipt(p)
  assert.ok(receipt?.tasks[0].returned)
  for(const mutate of [
    q=>q.repository.visibility='public',q=>q.packet.verified=false,q=>q.tasks[0].evidence.qa.passed=false,
    q=>q.tasks[0].evidence.qa.environment.id=q.tasks[0].evidence.code.environment.id,
    q=>q.approvals.find(a=>a.current).remoteReview.checks=null,
    q=>q.approvals.filter(a=>a.current).forEach(a=>a.remoteReview.actorId=5)
  ]){
    const q=structuredClone(p)
    mutate(q)
    assert.equal(trialReceipt(q),undefined)
  }
  const {call,choice,start,g,live}=setup(b)
  assert.equal((await call('pilot')).trials.length,0,'same repository cannot qualify itself')
  // These fabricated copies exist only in a disposable test ledger. Exercise
  // the pair, current membership and actual completed job provenance checks.
  for(const uid of [b.lead,b.partner]){
    const clone=b.ledger.create(sample,b.lead)
    b.identity.join(b.partner,b.identity.invite(b.lead,clone.id,'operator'))
    const grant=b.ledger.grant(clone.id,uid,b.ledger.load(clone.id).rev,'personal','fixture',id())
    const q={...structuredClone(p),id:clone.id,run:id(),rev:grant.p.rev}
    q.repository={...q.repository,id:91,slug:'owner/trials'}
    q.finished.remote.merge=(uid===b.lead?'1':'2').repeat(40)
    q.finished.remote.integration.sha=q.finished.remote.merge
    q.active=false
    b.ledger.save(q,b.lead,'fixture',{})
    assert.ok((await call('pilot')).people<2,'grant alone cannot qualify a person')
    b.ledger.run("INSERT INTO jobs(key,project,specification,status,created,available,charge) VALUES (?,?,?,'complete',0,0,1)",id(),q.id,JSON.stringify({grant:grant.key,run:q.run}))
  }
  const report=await call('pilot')
  assert.deepEqual(report.blockedBy,[])
  assert.match(pilotPanel(report),/data-form="pilot-approve"/)
  await assert.rejects(choice(report,'approve',{checks:[]}),/Review all/)
  await choice(report,'approve')
  assert.ok((await call('pilot')).approved)
  assert.equal(live().active,false)
  const good=g.rules.main
  g.rules.main=[]
  await assert.rejects(start())
  g.rules.main=good
  b.ledger.edit(live().id,b.lead,live().rev,id(),{type:'seed',seed:{...live().seed,goal:'A different measurable outcome.'}})
  await assert.rejects(start(),/revision|hold/)
  assert.equal((await call('pilot')).approved,false)
  await choice(await call('pilot'),'approve')
  await start()
  assert.equal(live().phase,'brief')
})
