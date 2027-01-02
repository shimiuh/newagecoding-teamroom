import test from 'node:test'
import assert from 'node:assert/strict'
import { bench } from './fixtures/bench.mjs'
import { activityTotals,rememberActions } from '../lib/activity.mjs'

test('two projects reconcile with independent job totals, shared hold intervals and unknown spend',async t=>{
  let time=1000
  const b=bench(t,{clock:()=>time})
  const first=b.newProject()
  time+=130
  const second=b.newProject({name:'Another project'})
  const stats=p=>activityTotals(b.ledger,b.ledger.load(p.id))
  time+=500
  assert.equal(stats(first).ageMs,630)
  assert.equal(stats(second).ageMs,500)
  await b.runner.one()
  assert.equal(stats(first).passRate,100)
  assert.equal(stats(second).passRate,null)
  const a=b.edit({type:'ask',question:'Private issue'})
  time+=300
  b.edit({type:'pause'})
  time+=200
  b.edit({type:'withdraw',id:a.questions[0].id})
  time+=300
  b.edit({type:'resume'})
  time+=500
  assert.equal(stats(second).heldMs,800)
  assert.equal(stats(first).heldMs,0)
  assert.equal(stats(second).ageMs,500)
  assert.equal(stats(first).calls,1)
  assert.equal(stats(second).calls,0)
  assert.equal(stats(second).spend,null)
  assert.equal(stats(second).actionsMs,null)
  await b.runner.one()
  for(const p of [first,second]){
    const data=stats(p)
    const jobs=b.ledger.jobs(p.id)
    assert.equal(data.jobs,jobs.length)
    assert.equal(data.attempts,jobs.reduce((n,x)=>n+x.attempts,0))
    assert.equal(data.calls,b.ledger.load(p.id).usage.calls)
    assert.doesNotMatch(JSON.stringify(data),/Private issue|test:local|tester/)
  }
})
test('Actions time counts reported durations once per attempt, with no inferred dollar cost',t=>{
  const b=bench(t)
  const p=b.newProject()
  const checks={run:101,attempt:1,proof:[{id:1,ms:45000},{id:2,ms:null},{id:3,ms:60000}]}
  const m={pulls:{1:{checks},2:{checks}}}
  rememberActions(m)
  rememberActions(m)
  checks.attempt=2
  rememberActions(m)
  const totals=activityTotals(b.ledger,p,m)
  assert.equal(totals.actionsJobs,4)
  assert.equal(totals.actionsMs,210000)
  assert.equal(totals.spend,null)
})
