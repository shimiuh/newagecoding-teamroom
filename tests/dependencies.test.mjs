import test from 'node:test'
import assert from 'node:assert/strict'
import { connected } from './fixtures/journey.mjs'
import { design,fixtureProvider } from './fixtures/bench.mjs'
import { Repository } from '../lib/repository.mjs'
import { upcoming } from '../lib/state.mjs'

function parallel(){
  const defaultAgent=fixtureProvider()
  return {async generate(request){
    if(request.kind!=='design')return defaultAgent.generate(request)
    const tasks=['Product label','Section label','Catalog label'].map((title,i)=>({
      ...structuredClone(design.tasks[0]),title,acceptance:[i+1],depends:i===2?[1,2]:[]
    }))
    return {value:{body:'Three tested label entry points. Catalog follows the first two validations.',tasks},tokens:20}
  }}
}

test('a changed base invalidates parallel work and makes a dependent wait for both verified integrations',async t=>{
  const seed={must:['Trim and lowercase product labels','Trim and lowercase section labels','Trim and lowercase catalog labels']}
  const b=await connected(t,{seed,provider:parallel()})
  const {g}=b
  const initial=await b.until(p=>p.phase==='build'&&!b.ledger.waiting(p.id))
  assert.deepEqual(upcoming(initial).map(j=>j.task),['T1','T2'])
  assert.equal(g.issues.length,4)
  // Run both items to their engineering reviews without human approvals.
  for(let i=0;i<30;i++){
    const p=b.current()
    if(b.ledger.waiting(p.id)){await b.send();continue}
    if(!await b.runner.one())break
  }
  const together=b.current()
  assert.deepEqual(together.tasks.map(t=>t.status),['engineering','engineering','tests'])
  assert.equal(together.tasks[2].head,null)
  const old=together.tasks[1]
  const other=b.link.saved(together).tasks.T2.pr
  const first=await b.until(p=>p.tasks[0].status==='done')
  assert.deepEqual(first.tasks.map(t=>t.status),['done','tests','tests'])
  assert.equal(first.tasks[1].history.at(-1).head,old.head)
  assert.ok(first.approvals.every(a=>a.task!=='T2'||!a.current))
  assert.equal(first.tasks[1].head,null)
  const both=await b.until(p=>p.tasks[1].status==='done'&&!b.ledger.waiting(p.id))
  assert.ok(g.pulls.some(pr=>pr.number===other&&pr.state==='closed'&&!pr.merged))
  assert.notEqual(both.tasks[1].head,old.head)
  assert.equal(both.tasks[1].base,first.base)
  const [third]=upcoming(both)
  assert.equal(third.task,'T3')
  assert.deepEqual(third.driver.prerequisites.map(d=>d.commit),both.tasks.slice(0,2).map(t=>t.integrated))
  assert.equal(g.issues.filter(x=>x.state==='closed').length,2)
  const ready=await b.until(p=>p.phase==='release-review')
  assert.equal(await b.link.one(),false)
  const handoff=b.link.view(ready).reviews['project-handoff']
  g.sign(handoff.number,g.config.reviewers.tester,handoff.phrase)
  b.tick()
  const result=await b.until(p=>p.phase==='done')
  const repo=new Repository(b.dir,result.run)
  assert.equal(result.approvals.filter(a=>a.current).length,9)
  assert.equal(result.finished.remote.merge,g.branches.get('main'))
  for(const task of result.tasks){
    assert.ok(repo.files(result.finished.head).includes(task.source))
    assert.equal(task.evidence.qa.sha,task.head)
  }
})
