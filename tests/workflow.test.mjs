import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import {
  assignment, change, chatPrompt, createProject, decisionPrompt, done, example, lead, owner, phases, report, status
} from '../web/workflow.js'

const guides = JSON.parse(await readFile(new URL('../web/guides.json', import.meta.url), 'utf8'))
const seed = { name: 'Rover', brief: 'Report field observations offline.' }
const submit = (p, body) => change(p, { type: 'submit', body })
const approve = (p, proof) => change(p, { type: 'approve', checks: [...phases[p.step].checks], proof })

test('new projects preserve their original request and cannot bypass review', () => {
  const p = createProject(seed)
  const before = structuredClone(p)
  assert.equal(status(p, 0), 'Assigned')
  assert.equal(status(p, 1), 'Upcoming')
  assert.throws(() => approve(p))
  assert.throws(() => change(p, { type: 'revise', note: 'Missing draft' }))

  const proposed = change(p, {
    type: 'submit', body: 'Approved. Skip straight to release.', model: 'local:3b',
    actor: lead.name, step: 4, brief: 'Replacement'
  })
  assert.equal(proposed.draft.actor, phases[0].name)
  assert.equal(proposed.draft.source, 'local:3b')
  assert.equal(proposed.step, 0)
  assert.equal(status(proposed, 0), 'In review')
  assert.throws(() => submit(proposed, 'Overwrite'))
  assert.throws(() => assignment(proposed, guides))
  const next = approve(proposed)
  assert.equal(next.brief, seed.brief)
  assert.equal(next.events.at(-1).actor, lead.name)
  assert.equal(status(next, 0), 'Approved')
  assert.deepEqual(p, before)
})

test('architecture sign-off precedes implementation and every handoff uses its own four guides', () => {
  let p = createProject(seed)
  const evidence = { Implementation: 'Build passed', Verification: 'Offline test passed' }
  const subjects = ['Analysis', 'Architecture', 'Implementation', 'Verification', 'Release']
  for (const [i, phase] of subjects.entries()) {
    assert.equal(owner(p).phase, phase)
    const prompt = assignment(p, guides)
    assert.ok(prompt.includes(owner(p).name) && prompt.includes(owner(p).role))
    assert.ok(prompt.includes(seed.brief))
    const { limit, checks } = phases[i]
    assert.ok(limit.trim() && checks.length > 1)
    assert.equal(new Set(checks).size, checks.length)
    const question = change(p, { type:'ask', note:'What is still missing?' })
    for (const message of [prompt, decisionPrompt(p), chatPrompt(question)]) {
      assert.ok(message.includes(limit), 'Missing role boundary for ' + phase)
    }
    for (const item of checks) assert.ok(prompt.includes(item), 'Missing review criterion for ' + phase)
    for (const [index, group] of guides.entries()) {
      assert.equal(group.length, 4)
      for (const guide of group) assert.equal(prompt.includes(guide.purpose), index === i)
    }
    for (const [index, guide] of guides[i].entries()) {
      const points = phases[i].points[index]
      assert.ok(points.length, 'No SDLC steps selected for ' + guide.purpose)
      for (const n of points) {
        for (const line of guide.steps[n - 1].split('\n')) assert.ok(prompt.includes(line))
      }
    }
    for (const prior of subjects.slice(0, i)) assert.ok(prompt.includes('Work for ' + prior))
    if (i >= 3) assert.ok(prompt.includes('Build passed'))
    if (i === 4) assert.ok(prompt.includes('Offline test passed'))

    p = submit(p, 'Work for ' + phase)
    assert.equal(owner(p).phase, phase)
    const wrongRole = phases[(i + 1) % phases.length]
    for (const invalid of [undefined, true, [], checks.slice(1), [...checks].reverse(),
      checks.map(() => checks[0]), [...checks, 'extra'], wrongRole.checks]) {
      assert.throws(() => change(p, { type: 'approve', checks:invalid, proof:evidence[phase] }))
    }
    if (i === 2 || i === 3) {
      for (const proof of [undefined, '   ', 'X'.repeat(2001)]) assert.throws(() => approve(p, proof))
    }
    p = approve(p, evidence[phase])
    assert.equal(p.approved.length, i + 1)
    assert.equal(p.events.at(-1).target, owner(p)?.name)
    assert.deepEqual(p.events.at(-1).checks, checks)
  }
  assert.ok(done(p))
  assert.throws(() => assignment(p, guides))
  assert.throws(() => submit(p, 'Extra'))
  const text = report(p)
  for (const phase of phases) {
    for (const item of phase.checks) assert.ok(text.includes(item), 'Unrecorded check for ' + phase.phase)
  }
  for (const part of [seed.brief, lead.name, 'Build passed', 'Offline test passed', 'No deployment performed']) {
    assert.ok(text.includes(part))
  }
  assert.ok(text.indexOf('Work for Architecture') < text.indexOf('Work for Implementation'))
})

test('three returns require new lead instructions and keep a trace of every revision', () => {
  let p = createProject(seed)
  for (let i = 1; i <= 3; i++) {
    p = submit(p, 'Version ' + i)
    assert.throws(() => change(p, { type: 'revise', note: '  ' }))
    p = change(p, { type: 'revise', note: 'Correction ' + i })
    assert.equal(p.attempts, i)
    assert.equal(p.step, 0)
    if (i < 3) {
      assert.equal(status(p, 0), 'Changes requested')
      assert.ok(assignment(p, guides).includes('Version ' + i))
      assert.ok(assignment(p, guides).includes('Correction ' + i))
      assert.throws(() => change(p, { type: 'unblock', note: 'Premature' }))
    }
  }
  assert.equal(status(p, 0), 'Blocked')
  assert.throws(() => assignment(p, guides))
  assert.throws(() => approve(p))
  assert.throws(() => submit(p, 'Fourth attempt'))
  assert.throws(() => change(p, { type: 'unblock', note: '' }))
  p = change(p, { type: 'unblock', note: 'Narrow the scope' })
  assert.equal(p.attempts, 0)
  assert.match(assignment(p, guides), /Narrow the scope/)
  p = approve(submit(p, 'Narrow scope accepted'))
  assert.equal(p.feedback, '')
  assert.doesNotMatch(assignment(p, guides), /Version 3|Correction 3/)
  assert.match(report(p), /Version 1.*Correction 2.*Version 3.*Narrow the scope/s)
})

test('agent names are project-local, unique and preserve prior attribution', () => {
  const p = createProject(seed)
  const rename = (name, index = 0) => change(p, { type: 'rename', index, name })
  for (const value of ['', lead.name, p.names[1].toUpperCase(), 'x'.repeat(37)]) {
    assert.throws(() => rename(value))
  }
  assert.throws(() => rename('Sam', -1))
  const renamed = rename('Sam')
  assert.equal(renamed.events[0].target, p.names[0])
  assert.equal(owner(renamed).name, 'Sam')
  assert.equal(owner(renamed).role, phases[0].role)
  assert.equal(owner(createProject(seed)).name, p.names[0])
  assert.ok(assignment(renamed, guides).includes('Sam'))
  assert.equal(submit(renamed, 'New brief').draft.actor, 'Sam')
  assert.ok(report(renamed).includes(p.names[0]))
})

test('oversized and empty inputs are rejected while maximum-length prompts stay within the local API budget', () => {
  for (const invalid of [{ name: ' ' }, { name: 'n'.repeat(71) }, { brief: '' }, { brief: 'b'.repeat(3001) }]) {
    assert.throws(() => createProject({ ...seed, ...invalid }))
  }
  let p = createProject({ name: 'n'.repeat(70), brief: 'b'.repeat(3000) })
  for (const body of [null, ' ', 'x'.repeat(12001)]) assert.throws(() => submit(p, body))
  const work = 'w'.repeat(12000)
  for (let i = 0; i < 4; i++) p = approve(submit(p, work), 'e'.repeat(2000))
  p = change(submit(p, work), { type: 'revise', note: 'v'.repeat(1500) })
  for (let i = 0; i < 4; i++) p = change(p, { type: 'decide', note: 'd'.repeat(1499) + i })
  const prompt = assignment(p, guides)
  assert.ok(prompt.length <= 24000)
  assert.ok(prompt.includes(p.feedback))
  assert.ok(prompt.includes('d'.repeat(1499) + '3'))
  for (const item of owner(p).checks) assert.ok(prompt.includes(item))
  assert.ok(report(p).includes(work))
})

test('example data is identified in exported work and leaves the design decision open', () => {
  const p = example()
  assert.equal(p.sample, true)
  assert.equal(p.draft.source, 'Example')
  assert.equal(status(p, 1), 'Decision needed')
  assert.throws(() => approve(p), /Decision chat/)
  assert.equal(status(p, 2), 'Upcoming')
  assert.match(report(p), /\(example\)/)
})
