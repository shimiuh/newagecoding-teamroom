import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { AgentRun } from '../web/runner.js'
import { change, createProject, openQuestion, unanswered } from '../web/workflow.js'

const guides = JSON.parse(await readFile(new URL('../web/guides.json', import.meta.url), 'utf8'))
const decision = { question:'Which storage?', recommendation:'Local only', alternative:'Cloud' }
const seed = () => createProject({ name:'Pocket notes', brief:'Keep notes on a phone.' })
function harness(send, project = seed(), kind = 'work') {
  const saved = []
  const run = new AgentRun({
    model:'example:model', guides, project, kind, send,
    save:async next => { saved.push(next.events.at(-1)) },
    update:() => {}
  })
  return { run, saved }
}

test('an agent raises a question before drafting and discards obsolete results when the lead decides mid-run', async () => {
  const started = Promise.withResolvers()
  const first = Promise.withResolvers()
  const calls = []
  const { run, saved } = harness(async request => {
    calls.push(request)
    if (request.mode === 'decision') return {decision}
    if (calls.length === 2) {
      started.resolve()
      return first.promise
    }
    return {text:'Updated local work'}
  })
  const result = run.execute()
  await started.promise
  assert.deepEqual(openQuestion(run.project), decision)
  assert.match(calls[1].prompt, /Which storage/)
  await run.enqueue({type:'decide', note:'Only on this phone.'})
  first.resolve({text:'Stale cloud draft'})
  const p = await result
  assert.equal(calls.length,3)
  assert.match(calls[2].prompt,/Only on this phone/)
  assert.equal(openQuestion(p),undefined)
  assert.equal(p.draft.body,'Updated local work')
  assert.equal(p.step,0)
  assert.deepEqual(saved.map(e => e.type),['raise','decide','submit'])
  assert.doesNotMatch(JSON.stringify(p),/Stale cloud draft/)
})

test('after cancellation or a failed draft, the choice survives and can resume without a second decision check', async () => {
  const {run} = harness(async request => {
    if (request.mode) return {decision}
    run.cancel()
    return {text:'late result'}
  })
  await assert.rejects(run.execute(), { name:'AbortError' })
  assert.deepEqual(openQuestion(run.project), decision)
  assert.equal(run.project.draft, null)
  const resume = harness(async request => {
    assert.equal(request.mode,undefined)
    return {text:'Partial plan'}
  }, run.project)
  const p = await resume.run.execute()
  assert.throws(() => change(p,{type:'approve'}),/Decision chat/)
  const next = change(p,{type:'decide',note:'Keep all data local.'})
  const failure = harness(async request => {
    assert.equal(request.mode,undefined)
    throw Error('model offline')
  },next)
  await assert.rejects(failure.run.execute(),/model offline/)
  assert.equal(failure.run.project.events.at(-1).note,'Keep all data local.')
  assert.equal(failure.run.project.draft,null)
})

test('a failed conversation can retry its pending question without overwriting work', async () => {
  let p = change(seed(),{type:'submit',body:'Work done',decision})
  p = change(p,{type:'ask',note:'How does this affect recovery?'})
  const {run} = harness(async () => { throw Error('offline') },p,'reply')
  await assert.rejects(run.execute(),/offline/)
  assert.ok(unanswered(run.project))
  const retry = harness(async ({prompt}) => {
    assert.match(prompt,/How does this affect recovery/)
    return {text:'Use manual export.'}
  },run.project,'reply')
  const after = await retry.run.execute()
  assert.equal(unanswered(after),null)
  assert.equal(after.draft,p.draft)
  assert.deepEqual(openQuestion(after),decision)
})

test('a second tab winning the write race cannot create a phantom chat entry', async () => {
  const {run}=harness(async () => ({decision}))
  run.save=async () => {throw Error('Another tab')}
  await assert.rejects(run.execute(),/Another tab/)
  assert.equal(run.project.events.length,1)
  assert.equal(openQuestion(run.project),undefined)
})
