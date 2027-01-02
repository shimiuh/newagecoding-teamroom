import test from 'node:test'
import assert from 'node:assert/strict'
import { ruleset,verifyRules,jobs } from '../lib/branch-policy.mjs'
import { githubFixture } from './fixtures/github.mjs'
import { validateConfig } from '../lib/github-api.mjs'

test('private delivery requires reviewed current merges on both protected branches',async()=>{
  const g=githubFixture()
  const api=g.api.client()
  await api.verify()
  const restore=()=>ruleset({checks:g.config.jobs}).rules
  const fail=async()=>{
    await assert.rejects(api.verify(),{code:'protection'})
    g.rules.main=restore()
    g.rules.develop=restore()
  }
  g.rules.develop.shift()
  await fail()
  g.rules.main=ruleset({reference:true,checks:g.config.jobs}).rules
  await fail()
  const pr=()=>g.rules.develop.find(x=>x.type==='pull_request').parameters
  for(const prop of ['required_review_thread_resolution','require_last_push_approval','dismiss_stale_reviews_on_push']){
    pr()[prop]=false
    await fail()
  }
  pr().allowed_merge_methods=['squash']
  await fail()
  const checks=()=>g.rules.main.find(x=>x.type==='required_status_checks').parameters
  checks().strict_required_status_checks_policy=false
  await fail()
  checks().required_status_checks.pop()
  await fail()
  checks().required_status_checks[0].integration_id=0
  await fail()
  assert.ok(g.calls.every(c=>c.method==='GET'))
})
test('reference protection uses GitHub Actions and cannot be substituted for the private policy',()=>{
  const policy=ruleset({reference:true})
  assert.deepEqual(policy.conditions.ref_name.include,['refs/heads/develop','refs/heads/main'])
  assert.deepEqual(policy.bypass_actors,[])
  verifyRules(policy.rules,jobs,true)
  assert.throws(()=>verifyRules(policy.rules,jobs),{code:'protection'})
  const {config}=githubFixture()
  for(const invalid of [{jobs:['test','test']},{jobs:[' ']},{allowMerge:'false'},{visibility:'public'}]){
    assert.throws(()=>validateConfig({...config,...invalid}))
  }
})
