export const milestones = {
  A1: 'Production test', A2: 'Workshop rollout', B1: 'Sales pilot',
  B2: 'Sales migration', C: 'Online store'
}
export const labels = {
  done: 'Done', active: 'In progress', blocked: 'Blocked', open: 'Open',
  unverified: 'Unverified', tested: 'Test found', partial: 'Partial',
  missing: 'Missing', review: 'Needs review', retired: 'Retired'
}
export const sections = {
  tasks: 'Implementation', cases: 'Feature checks', parents: 'Delivery records',
  inputs: 'Client inputs', approvals: 'Acceptance', sync: 'External sync',
  render: 'Render rehearsal', google: 'Google staging'
}

export async function readPlan() {
  const response = await fetch('/api/plan', { headers: { 'X-Teamroom': 'plan' } })
  if (!response.ok) throw Error('Could not read the local delivery plan.')
  return response.json()
}

// Keep the evidence registers independent. An isolated test may pass even
// when rollout is blocked. In particular, a parent cannot complete a child.
export function indexPlan(plan, findings = []) {
  const groups = {
    tasks: plan.tasks, cases: plan.cases, parents: plan.parents, inputs: plan.inputs,
    approvals: [
      ...plan.gates.map(row => ({ ...row, group: 'Company handover' })),
      ...['internal', 'routes', 'capabilities'].flatMap((key, i) =>
        plan.evidence[key].rows.map(row => ({ ...row, group: ['Engineering', 'Isolated routes', 'Capabilities'][i] })))
    ],
    sync: plan.sync, render: plan.render, google: plan.google
  }
  const records = new Map()
  for (const [group, rows] of Object.entries(groups)) {
    groups[group] = rows.map(raw => {
      const key = group + '/' + raw.id
      if (records.has(key)) throw Error('Duplicate plan record.')
      const row = {
        ...raw, key, section: group,
        status: raw.status ?? raw.local ?? (raw.done ? 'done' : 'open'),
        linked: [], findings: findings.filter(note => note.ids.includes(raw.id) && group === 'tasks')
      }
      records.set(key, row)
      return row
    })
  }
  const get = (section, id) => records.get(section + '/' + id)
  for (const row of groups.cases) {
    for (const id of new Set([...row.a1, ...row.a2])) get('tasks', id).linked.push(row)
  }
  for (const row of groups.tasks) {
    for (const id of row.parents) get('parents', id).linked.push(row)
  }
  for (const row of records.values()) {
    row.missing = row.linked.filter(child => child.status === 'missing')
    row.search = [row.id, row.title, row.stage, row.group, row.area, row.work, row.test, row.ref,
      row.lane, row.owner, row.agent, row.evidence, row.proof, row.now, row.next, row.priority,
      ...row.findings.flatMap(item => [item.text, item.source])].filter(Boolean).join(' ').toLowerCase()
  }
  return { records, groups, get }
}

export function matches(row, { status, query, filter, mark }) {
  if (status && row.status !== status) return false
  if (filter === 'ready' && !row.ready) return false
  if (filter === 'gaps' && !row.missing.length) return false
  if (filter === 'findings' && !row.findings.length) return false
  if (filter === 'marked' && !mark) return false
  if (filter?.startsWith('my-') && mark?.status !== filter.slice(3)) return false
  if (filter?.startsWith('P') && row.priority !== filter) return false
  return !query || (row.search + ' ' + (mark?.note || '').toLowerCase()).includes(query.trim().toLowerCase())
}

export function briefFor(row, revision) {
  const parts = [row.stage + ' · ' + row.id + ' · ' + row.title, row.work,
    'Verify by checking the following. ' + row.test,
    row.pre.length && 'Prerequisites · ' + row.pre.join(', '),
    row.finish?.length && 'Finish after · ' + row.finish.join(', '),
    'Source · ' + revision.slice(0, 7) + ' · ' + labels[row.status] + ' · ' + row.ref,
    'Plan only. Respect pending decisions and approvals. Use synthetic examples. No live changes or publication.']
  return { name: (row.id + ' · ' + row.title).slice(0, 70), brief: parts.filter(Boolean).join('\n\n') }
}

export function csv(rows, revision, marks) {
  const quote = value => {
    let text = Array.isArray(value) ? value.join(' | ') : String(value ?? '')
    if (/^\s*[+=@-]/.test(text)) text = "'" + text
    return '"' + text.replaceAll('"', '""') + '"'
  }
  const fields = ['Revision', 'Register', 'Stage', 'ID', 'Title', 'Status', 'Work', 'Test', 'Prerequisites',
    'Finish after', 'References', 'Lane or owner', 'Agent', 'Reviewer', 'Evidence', 'Priority', 'Related IDs',
    'Next step', 'Findings', 'My mark', 'My note', 'Marked on', 'Reviewed revision',
    'Wave', 'Waiting on', 'Steps verified', 'Steps', 'Missing check IDs', 'Render assessment', 'Updated']
  const data = rows.map(row => {
    const mark = marks.get(row.key)
    return [revision, sections[row.section], row.stage || row.group || row.area, row.id, row.title,
      labels[row.status], row.work || row.now, row.test || row.proof, row.pre, row.finish, row.ref,
      row.lane || row.owner, row.agent, row.reviewer, row.evidence, row.priority,
      row.section === 'cases' ? [...row.a1, ...row.a2] : row.linked.map(r => r.id),
      row.next, row.findings.map(note => note.text + ' (' + note.source + ')'),
      labels[mark?.status], mark?.note, mark?.at, mark?.revision, row.wave, row.waiting, row.checks,
      row.steps, row.missing.map(r => r.id), row.render, row.updated]
  })
  return '\uFEFF' + [fields, ...data].map(line => line.map(quote).join(',')).join('\r\n') + '\r\n'
}
