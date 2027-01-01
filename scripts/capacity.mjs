// Measure only a disposable, local workload with deterministic test responses.
// The reported durations are observations on this machine, never a service SLA.
import { bench } from '../tests/fixtures/bench.mjs'
import { mkdtempSync,rmSync,realpathSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { Ledger } from '../lib/ledger.mjs'
import { Repository } from '../lib/repository.mjs'
import { backup,restore } from '../lib/recovery.mjs'
import { activityTotals } from '../lib/activity.mjs'
import assert from 'node:assert/strict'

let close
const folder=realpathSync(mkdtempSync(join(tmpdir(),'teamroom-capacity-')))
const b=bench({after:f=>close=f})
const clock=()=>Math.round(performance.now())
try{
  const start=clock()
  const ids=['javascript','python'].map(stack=>b.newProject({name:'Synthetic '+stack,stack,profile:'records'}).id)
  let peak=0,approved=0
  for(let round=0;round<30;round++){
    for(const id of ids){
      b.id=id
      if(b.sign())approved++
    }
    const run=[b.runner.one(),b.runner.one()]
    peak=Math.max(peak,b.runner.active.size)
    if(!(await Promise.all(run)).some(Boolean))break
  }
  const elapsedMs=clock()-start
  assert.equal(peak,2)
  assert.equal(approved,10)
  const data=ids.map(id=>{
    const p=b.ledger.load(id)
    assert.equal(p.phase,'done')
    assert.equal(p.approvals.length,5)
    const stats=activityTotals(b.ledger,p)
    assert.equal(stats.calls,p.usage.calls)
    assert.equal(stats.attempts,b.ledger.jobs(id).length)
    return {stack:p.stack,attempts:stats.attempts,workerMs:p.usage.ms,calls:stats.calls,spend:stats.spend}
  })
  b.ledger.halt(true)
  const begin=clock()
  const copy=backup(b.ledger,join(folder,'snapshot'))
  const saved=clock()
  const restored=restore(join(folder,'snapshot'),join(folder,'restored'),copy.checksum)
  const ledger=new Ledger(restored.directory)
  try{
    assert.ok(ledger.stopped())
    assert.equal(ledger.claim(),null)
    for(const id of ids){
      const p=ledger.load(id)
      assert.equal(p.connection,null)
      assert.equal(new Repository(ledger.root,p.run).verify().main,b.ledger.load(id).finished.head)
    }
  }finally{ledger.close()}
  console.log(JSON.stringify({workload:'test responses, local Git, isolated execution',data,peak,elapsedMs,
    backupMs:saved-begin,restoreAndVerifyMs:clock()-saved,restored:restored.projects,paused:restored.stopped},null,2))
}finally{
  await close()
  rmSync(folder,{recursive:true,force:true})
}
