import test from 'node:test'
import assert from 'node:assert/strict'
import { assignment, change, example, phases, report, status } from '../web/workflow.js'
import { readFileSync } from 'node:fs'
const guides = JSON.parse(readFileSync(new URL('../web/guides.json', import.meta.url)))
const approve = (p, proof) => change(p, { type:'approve', checks:[...phases[p.step].checks], proof })

function ready() {
  const sample = example()
  const decided = change(sample, { type:'decide', note:'Seven days.' })
  return change(decided, { type:'submit', body:sample.draft.body + '\nExpire after seven days.' })
}

test('reopening the spec withdraws downstream work without leaking stale results into future assignments', () => {
  let p = approve(ready())
  p = change(p, { type:'submit', body:'old code' })
  p = approve(p, 'first build')
  p = change(p, { type:'submit', body:'results of QA' })
  assert.throws(() => change(p, { type:'reopen', index:3, note:'not approved' }))
  assert.throws(() => change(p, { type:'reopen', index:1, note:' ' }))
  p = change(p, { type:'reopen', index:1, note:'Use local storage only' })
  assert.equal(p.step, 1)
  assert.equal(p.approved.length,1)
  assert.equal(status(p,2),'Upcoming')
  assert.equal(p.draft,null)
  assert.match(assignment(p,guides), /Offline capture/)
  assert.match(assignment(p,guides), /Use local storage only/)
  assert.throws(() => approve(p))
  p = change(p, { type:'submit', body:'Updated design' })
  assert.throws(() => change(p, { type:'approve' }))
  p = approve(p)
  const next = assignment(p,guides)
  assert.match(next,/Updated design/)
  assert.doesNotMatch(next,/old code|first build|Offline capture/)
  assert.match(report(p),/old code/)
})

test('direction supplements the immutable brief and cannot change a pending review', () => {
  const sample = ready()
  const direct = { type:'direct', note:'Make it offline first' }
  assert.throws(() => change(sample, direct))
  const p = change(approve(sample), direct)
  assert.equal(p.brief, sample.brief)
  assert.match(assignment(p,guides),/Make it offline first/)
  assert.equal(p.step,2)
})

test('a Markdown export treats generated embeds and submitted HTML as content', () => {
  const p = change(ready(), { type:'revise', note:'First\r\n\n![fake](image)\n<iframe>' })
  const text = report(p)
  assert.ok(text.includes('    ![fake](image)\n    <iframe>'))
})
