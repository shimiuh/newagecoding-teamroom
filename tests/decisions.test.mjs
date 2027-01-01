import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { assignment, change, chatPrompt, createProject, lead, openQuestion, owner,
  phases, replayEvent, report, unanswered } from '../web/workflow.js'

const guides = JSON.parse(await readFile(new URL('../web/guides.json', import.meta.url), 'utf8'))
const seed = { name: 'Trails', brief: 'Let hikers keep private route logs.' }
const decision = {
  question: 'Where should we store route logs?',
  recommendation: 'Keep them on this device for privacy.',
  alternative: 'Sync across devices for convenience.'
}
const work = { type: 'submit', model: 'test:local', body: 'Track elevation and distance.', decision }
const ask = { type: 'ask', note: 'What happens if I lose my phone?' }
const reply = { type: 'reply', note: 'A local copy would be lost.', model: 'test:local' }
const decide = { type: 'decide', note: 'Use local storage with encrypted backups.' }
const approve = { type: 'approve', checks: [...phases[0].checks] }
const approveDesign = { type: 'approve', checks: [...phases[1].checks] }
const reviseWork = { type: 'submit', body: 'Revised work' }

// Replay the serialized event shape used by IndexedDB, including older drafts.
function reload(p) {
  const [start, ...events] = structuredClone(p.events)
  const initial = { ...createProject(p, start.at), id: p.id }
  return events.reduce((state, event) => replayEvent(state, event), initial)
}

test('a discussion preserves the work and cannot stand in for a lead decision', () => {
  const p = change(createProject(seed), { ...work, actor: lead.name })
  assert.equal(p.draft.actor, owner(p).name)
  assert.deepEqual(p.draft.decision, decision)
  assert.throws(() => change(p, approve))
  const asked = change(p, { ...ask, actor: owner(p).name, step: 4 })
  assert.equal(asked.events.at(-1).actor, lead.name)
  assert.equal(asked.events.at(-1).step, 0)
  const prompt = chatPrompt(asked)
  for (const part of [seed.brief, decision.question, ask.note]) assert.ok(prompt.includes(part))
  const discussed = change(asked, { ...reply, actor: lead.name, step: 4 })
  assert.equal(discussed.events.at(-1).actor, owner(p).name)
  assert.equal(discussed.events.at(-1).step, 0)
  assert.deepEqual(discussed.draft, p.draft)
  assert.deepEqual(reload(discussed), discussed)
  assert.throws(() => change(discussed, approve))
  assert.throws(() => change(discussed, reviseWork))
  assert.equal(discussed.approved.length, 0)
})

test('the lead choice returns work to the owner and keeps the approval gate separate', () => {
  const p = [work, ask, reply].reduce((s, command) => change(s, command), createProject(seed))
  const resolved = change(p, { ...decide, actor: owner(p).name })
  assert.equal(resolved.events.at(-1).actor, lead.name)
  assert.equal(resolved.step, p.step)
  assert.equal(resolved.attempts, p.attempts)
  assert.equal(resolved.draft, null)
  assert.equal(resolved.brief, seed.brief)
  assert.throws(() => change(resolved, approve))
  const prompt = assignment(reload(resolved), guides)
  assert.ok(prompt.includes(decide.note))
  assert.ok(prompt.includes(work.body))
  const next = change(change(resolved, reviseWork), approve)
  assert.equal(next.step, 1)
  assert.ok(assignment(next, guides).includes(decide.note))
  assert.deepEqual(reload(next), next)
  const handoff = report(next)
  for (const part of [decision.question, ask.note, reply.note, decide.note, work.body]) {
    assert.ok(handoff.includes(part), 'Missing handoff entry ' + part)
  }
})

test('reopening a phase invalidates dependent choices while retaining their history', () => {
  const architecture = { ...work, decision: { ...decision, question: 'Which store should we use?' } }
  const later = { type: 'decide', note: 'Use the SQLite adapter.' }
  let p = createProject(seed)
  for (const command of [work, decide, reviseWork, approve, architecture, later, reviseWork, approveDesign]) {
    p = change(p, command)
  }
  assert.ok(assignment(p, guides).includes(later.note))
  const reopened = change(p, { type: 'reopen', index: 1, note: 'Revisit database selection.' })
  const updated = reload(change(change(reopened, reviseWork), approveDesign))
  const prompt = assignment(updated, guides)
  assert.ok(prompt.includes(decide.note))
  assert.ok(!prompt.includes(later.note))
  assert.ok(report(updated).includes(later.note))
})

test('decision fields and lead messages reject incomplete or oversized text', () => {
  const p = createProject(seed)
  for (const key of Object.keys(decision)) {
    for (const bad of [undefined, '  ', 123, 'x'.repeat(601)]) {
      assert.throws(() => change(p, { ...work, decision: { ...decision, [key]: bad } }))
    }
  }
  const submitted = change(p, work)
  for (const type of ['ask', 'decide']) {
    for (const note of [undefined, '\n ', 123, 'x'.repeat(1501)]) {
      assert.throws(() => change(submitted, { type, note }))
    }
    assert.doesNotThrow(() => change(submitted, { type, note: 'x'.repeat(1500) }))
  }
})

test('an existing project without chat events can still be replayed and approved', () => {
  const p = createProject(seed)
  p.events.push({
    type: 'submit', step: 0, actor: p.names[0], at: p.events[0].at + 1000,
    body: 'Original submission', source: 'Manual'
  })
  const next = change(reload(p), approve)
  assert.equal(next.step, 1)
  assert.equal(next.approved[0].body, 'Original submission')
  assert.ok(assignment(next, guides).includes('Original submission'))
})

test('a pending lead question survives reload and prevents approval until resolved', () => {
  const dismiss = { type:'dismiss' }
  const draft = change(createProject(seed), reviseWork)
  assert.throws(() => change(draft, dismiss))
  const pending = reload(change(draft, ask))
  assert.equal(unanswered(pending).note, ask.note)
  assert.throws(() => change(pending, approve))
  assert.throws(() => change(pending, { type:'revise', note:'Move to the next draft.' }))
  for (const resolution of [reply, dismiss]) {
    const resolved = reload(change(pending, resolution))
    assert.ok(!unanswered(resolved))
    assert.deepEqual(resolved.draft, draft.draft)
    assert.equal(resolved.step, 0)
    assert.equal(change(resolved, approve).step, 1)
  }
  const decided = change(pending, decide)
  assert.ok(!unanswered(decided))
  assert.equal(decided.draft, null)
  assert.throws(() => change(decided, approve))
})

test('dismissing a lead question cannot dismiss the agent’s decision', () => {
  const pending = change(change(createProject(seed), work), ask)
  const closed = reload(change(pending, {type:'dismiss'}))
  assert.deepEqual(openQuestion(closed), decision)
  assert.throws(() => change(closed, approve))
  assert.throws(() => change(closed, {type:'dismiss'}))
})

test('legacy sign-offs replay without implying checks, but cannot authorize new work', () => {
  const original = change(createProject(seed), reviseWork)
  const old = { type:'approve', step:0, actor:lead.name, target:original.names[1], at:original.draft.at + 10 }
  assert.throws(() => change(original, old))
  const restored = reload({ ...original, events:[...original.events, old] })
  assert.equal(restored.step, 1)
  assert.equal(restored.events.at(-1).checks, undefined)
  assert.ok(!report(restored).includes(phases[0].checks[0]))
  assert.throws(() => replayEvent(original, { ...old, reviewVersion:1 }))
  const design = change(restored, {type:'submit', body:'Proposed architecture'})
  assert.throws(() => change(design, {type:'approve'}))
  const approved = reload(change(design, approveDesign))
  assert.equal(approved.step, 2)
  assert.equal(approved.approved[0].checks, undefined)
  assert.deepEqual(approved.events.at(-1).checks, phases[1].checks)
})
