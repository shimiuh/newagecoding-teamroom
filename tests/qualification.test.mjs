import test from 'node:test'
import assert from 'node:assert/strict'
import { fixtureProvider } from './fixtures/bench.mjs'
import { trial,contractFinding } from './fixtures/trial.mjs'

test('repeat from empty stores with a live decision, restart, human rejection, QA fault and independent repairs',async t=>{
  const proofs=[]
  for(const stack of ['javascript','python']){
    const result=await trial(t,{provider:fixtureProvider(),model:'test:local',stack})
    assert.ok(result.stats.repairs>=2)
    assert.equal(result.stats.calls,result.usage.calls)
    assert.equal(result.steps.length,4)
    proofs.push(result)
  }
  assert.notEqual(proofs[0].steps[0].project,proofs[1].steps[0].project)
  assert.notEqual(proofs[0].steps[0].run,proofs[1].steps[0].run)
  assert.notEqual(proofs[0].tree,proofs[1].tree)
})

test('a mistaken punctuation expectation is returned at design review before creating implementation work',async t=>{
  const model=fixtureProvider()
  const bad={input:'  A $pecial Day ',expected:'a special day'}
  assert.match(contractFinding([{tests:[bad],qa:[]}]),/a \$pecial day/)
  let designs=0
  const provider={async generate(request){
    const reply=await model.generate(request)
    if(request.kind==='design'){
      designs++
      if(designs===1)reply.value.tasks[0].qa.push(bad)
      else assert.match(request.p.feedback.at(-1).reason,/Keep punctuation/)
    }
    return reply
  }}
  const result=await trial(t,{provider,stack:'javascript',model:'test:local'})
  assert.equal(designs,2)
  assert.equal(result.events.filter(e=>e.includes('returned inconsistent design')).length,1)
  assert.equal(result.approvals.filter(a=>a[0]==='design').length,1)
})
