import test from 'node:test'
import assert from 'node:assert/strict'
import { fixtureProvider } from './fixtures/bench.mjs'
import { trial } from './fixtures/trial.mjs'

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
