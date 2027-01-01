import test from 'node:test'
import assert from 'node:assert/strict'
import { inspectSetup } from '../lib/readiness.mjs'
import { githubFixture } from './fixtures/github.mjs'
import { bench } from './fixtures/bench.mjs'

test('preflight checks the required runtimes and separate optional accounts without sending a model request',async t=>{
  const b=bench(t),g=githubFixture()
  let runs=0
  const provider={localModels:async()=>['private-test-name'],generate(){runs++}}
  const opts={provider,api:g.api.client(),root:b.dir,execute:async({input})=>({output:input+1})}
  const check=await inspectSetup(opts)
  assert.equal(check.ai,true)
  assert.equal(check.allRuntimes,true)
  assert.ok(check.rows.some(r=>r.name==='Google sign-in'&&r.status==='Optional'))
  assert.ok(check.rows.some(r=>r.name==='GitHub App'&&r.status==='Verified'))
  g.rules.main.length=0
  const missing=await inspectSetup({...opts,google:true,personal:true,execute:async()=>({output:'invalid'})})
  assert.equal(missing.allRuntimes,false)
  assert.ok(missing.rows.some(r=>r.name==='GitHub App'&&r.status==='Blocked'))
  assert.ok(missing.rows.some(r=>r.name==='Google sign-in'&&r.status==='Configured'))
  assert.equal(runs,0)
  assert.doesNotMatch(JSON.stringify([check,missing]),/private-test-name|owner\/project/)
  assert.ok(g.calls.every(c=>c.method==='GET'))
})
