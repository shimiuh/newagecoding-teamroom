import test from 'node:test'
import assert from 'node:assert/strict'
import { checklist, deliveryRows, mergeTasks, plainText } from '../scripts/import-plan.mjs'

const task = { id: 'A99.1', stage: 'A1', title: 'First', pre: [], work: 'Build',
  test: 'Check', ref: 'T98 T99 T98' }
const later = { ...task, id: 'C99.2', stage: 'B1', title: 'Later', pre: [task.id] }
const ledger = [{ ...task, status: 'done', reviewer: 'QA', checks: 4, evidence: 'Test run' }]
const parents = new Map([['T98', { status: 'done' }], ['T99', { status: 'done' }]])

test('source order and stage survive cross-letter assignments without inferring task approval', () => {
  const rows = mergeTasks([task, later, { ...later, id: 'B99.3', stage: 'C', ref: 'UC-17' }], ledger, parents)
  assert.deepEqual(rows[0], { ...ledger[0], parents: ['T98', 'T99'] })
  assert.deepEqual(rows[1], { ...later, parents: ['T98', 'T99'], status: 'unverified' })
  assert.deepEqual(rows[2].parents, [])
  assert.equal(rows[2].stage, 'C')
})

test('invalid schedule or evidence links cannot silently drop work', () => {
  assert.throws(() => mergeTasks([task, later, later], ledger, parents), /duplicate task/)
  assert.throws(() => mergeTasks([later, task], ledger, parents), /prerequisite/)
  assert.throws(() => mergeTasks([task], [], parents), /ledger disagree/)
  assert.throws(() => mergeTasks([task], ledger, new Map()), /Unknown delivery/)
  assert.throws(() => mergeTasks([task, { ...later, status: 'done' }], ledger, parents), /new source status/)
})

test('input and rehearsal checklists retain their own section and exact completion flags', () => {
  const fixture = '## Setup\n- [x] **G01 · Open** Pick a case.\n### Review\n- [ ] **G02 · Try** Check.'
  assert.deepEqual(checklist(fixture, 2), [
    { id: 'G01', title: 'Open', group: 'Setup', work: 'Pick a case.', done: true },
    { id: 'G02', title: 'Try', group: 'Review', work: 'Check.', done: false }
  ])
  assert.throws(() => checklist(fixture, 3), /scope changed/)
  assert.throws(() => checklist(fixture.replace('G02', 'G01'), 2), /duplicate ID/)
})

test('delivery projection preserves multiple paragraphs and dependencies but excludes unrelated fields', () => {
  const fixture = '## Rollout\n\n### T99\n\n**Ship.** Rehearse.\n\n1. Check again.\n\n**Accountable** QA'
  const assigned = { T99: { id: 'T99', title: 'Ship.', owner: 'QA', status: 'open', proof: 'Pending' } }
  const records = new Map([['T99', { status: 'open', dependencies: ['T98'], agent: 'excluded' }]])
  assert.deepEqual(deliveryRows(fixture, assigned, records), [
    { ...assigned.T99, pre: ['T98'], work: 'Rehearse.\n\n1. Check again.', group: 'Rollout' }
  ])
  assert.throws(() => deliveryRows(fixture.replace('T99', 'T98'), assigned, records), /Inconsistent/)
})

test('display text strips Markdown destinations and unlinked URLs', () => {
  const raw = 'See [plan](file.md#details) and [checks](https://example.org/private). **Open** https://example.org'
  assert.equal(plainText(raw), 'See plan and checks. Open [link omitted]')
})
