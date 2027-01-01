// CLI for a reviewed JSON snapshot. An HTTP request cannot select a path.
import { strict as assert } from 'node:assert'
import { randomUUID } from 'node:crypto'
import { mkdirSync, readFileSync, realpathSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

export function checklist(source, count) {
  const rows = []
  const ids = new Set()
  let group
  for (const line of source.split('\n')) {
    if (/^#{2,3} /.test(line)) group = line.replace(/^#+ /, '')
    if (!line.startsWith('- [')) continue
    const match = line.match(/^- \[([ x])\] \*\*([A-Z]\d+) · (.+?)\*\* (.+)$/)
    assert(group && match && !ids.has(match[2]), 'Invalid checklist row or duplicate ID')
    const [, tick, id, title, work] = match
    ids.add(id)
    rows.push({ id, title, group, work, done: tick === 'x' })
  }
  assert(rows.length === count, 'Checklist scope changed. Review before importing.')
  return rows
}

export function deliveryRows(delivery, assigned, tracking) {
  const rows = []
  for (const section of delivery.split(/^## /m).slice(1)) {
    const group = section.split('\n', 1)[0]
    for (const block of section.split(/^### (?=T\d+\n)/m).slice(1)) {
      const id = block.split('\n', 1)[0]
      const trackingRow = tracking.get(id)
      const row = assigned[id]
      const work = block.match(/^T\d+\n\n\*\*(.+?)\*\*([\s\S]+?)\n\n\*\*Accountable\*\*/)
      assert(work && work[2].trim() && work[1] === row?.title && row.status === trackingRow?.status,
        'Inconsistent delivery record ' + id)
      rows.push({ ...row, pre: trackingRow.dependencies, work: work[2].trim(), group })
    }
  }
  assert(rows.length === tracking.size && rows.length === Object.keys(assigned).length,
    'Missing delivery records')
  return rows
}

export function mergeTasks(definitions, a1, parents) {
  const seen = new Set()
  const recorded = new Map(a1.map(row => [row.id, row]))
  assert(recorded.size === a1.length && recorded.size === definitions.filter(t => t.stage === 'A1').length,
    'Task and ledger disagree on A1 coverage')
  return definitions.map(task => {
    const { id, stage, title, work, test, ref, pre } = task
    assert(/^[ABC]\d{2}\.\d+$/.test(id) && !seen.has(id) && title && work && test && ref,
      'Invalid or duplicate task ' + id)
    assert(Array.isArray(pre) && pre.every(dep => seen.has(dep)), 'Unknown or later prerequisite for ' + id)
    seen.add(id)
    const refs = [...new Set(ref.match(/\bT\d+\b/g) || [])]
    assert(refs.every(dep => parents.has(dep)), 'Unknown delivery record for ' + id)
    const row = recorded.get(id)
    assert((stage === 'A1') === Boolean(row), 'Task and ledger disagree at ' + id)
    // The other stages have specifications and parent decisions, no task ledger.
    assert(row || !('status' in task), 'Review new source status at ' + id)
    return { ...(row ?? { id, stage, title, work, test, ref, pre, status: 'unverified' }), parents: refs }
  })
}

export function plainText(value) {
  return value.replace(/\[([^\]\n]+)\]\([^)\n]+\)/g, '$1')
    .replace(/https?:\/\/[^\s\x60)]+/gi, '[link omitted]')
    .replaceAll('**', '').replaceAll('\x60', '')
}

function snapshot(path) {
  const value = JSON.parse(readFileSync(path,'utf8'))
  assert(/^[0-9a-f]{40}$/.test(value.revision),'Supply a pinned source revision')
  assert(['tasks','parents','inputs','cases','gates','sync','google','render'].every(k=>Array.isArray(value[k])),'Incomplete delivery snapshot')
  return value
}

function save(plan) {
  const folder = join(import.meta.dirname, '..', '.state')
  mkdirSync(folder, { recursive: true, mode: 0o700 })
  assert(realpathSync(folder) === folder, 'Refusing a redirected state folder')
  const serialized = JSON.stringify(plan, (_, value) => typeof value === 'string' ? plainText(value) : value)
  const temp = join(folder, 'plan-' + randomUUID() + '.tmp')
  try {
    writeFileSync(temp, serialized, { flag: 'wx', mode: 0o600 })
    renameSync(temp, join(folder, 'plan.json'))
  } catch (error) {
    if (error.code !== 'EEXIST') {
      try { unlinkSync(temp) } catch {}
    }
    throw error
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    assert(process.argv.length === 3, 'Usage: node scripts/import-plan.mjs /private/plan.json')
    const plan = await snapshot(realpathSync(process.argv[2]))
    save(plan)
    console.log('Imported %d tasks, %d delivery records and %d cases from %s.',
      plan.tasks.length, plan.parents.length, plan.cases.length, plan.revision.slice(0, 7))
  } catch (error) {
    console.error('Plan import failed. ' + error.message)
    process.exitCode = 1
  }
}
