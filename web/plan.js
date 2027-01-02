import { esc, icon, person } from './views.js'
import { lead } from './workflow.js'
import { sections, labels, milestones, readPlan, indexPlan, matches, csv } from './plan-model.js'
const root = document.querySelector('#plan')
const modal = document.querySelector('dialog')
const $ = selector => document.querySelector(selector)
const date = time => new Date(time).toLocaleDateString([], {month:'short', day:'numeric', year:'numeric'})
const options = values => Object.entries(values).map(([id, text]) =>
  `<option value="${esc(id)}">${esc(text)}</option>`).join('')
const badge = status => `<span class="badge ${esc(status)}">${esc(labels[status])}</span>`
const context = row => row.stage ? `${row.stage} · ${milestones[row.stage]}` :
  row.area || [row.phase, row.group].filter(Boolean).join(' · ')
const tabs = [
  ['A · Feature review', ['A1', 'A2']], ['B · Service integrations', ['B1', 'B2']],
  ['C · Storefront', ['C']], ['Evidence & approvals', ['cases','parents','inputs','approvals','sync','render','google']]
]
const markOptions = { missing: 'Missing', partial: 'Partial', review: 'Needs review', done: 'Done' }
let plan, data, view = 'tasks', rows, visible, status = '', storageOK = true
const marks = new Map()
const keyFor = key => 'teamroom.review.' + plan.name + '.' + key

function loadMarks() {
  marks.clear()
  try {
    for (const key of data.records.keys()) {
      const mark = JSON.parse(localStorage.getItem(keyFor(key)))
      if (mark && Object.hasOwn(markOptions, mark.status) && typeof mark.note === 'string') marks.set(key, mark)
    }
  } catch {
    storageOK = false
  }
}

function scope(id) {
  return data.groups[id] || data.groups.tasks.filter(row => row.stage === id)
}

function navItem(id) {
  return `<button data-view="${id}">${milestones[id] ? `<strong>${id}</strong>` : ''}
    ${milestones[id] || sections[id]}<small class="count">${scope(id).length}</small></button>`
}

function shell(stale) {
  root.innerHTML = `<aside id="sidebar">
    <a href="/" class="brand"><img src="mark.svg" width="32" alt="">Teamroom</a>
    <nav aria-label="Delivery plan">${navItem('tasks')}
      ${tabs.map(([group, ids]) => `<h2>${group}</h2>${ids.map(navItem).join('')}`).join('')}
    </nav>
    <div class="lead">${person(lead)}</div>
    </aside>
    <div class="workspace">
    <header><a class="back" href="/">${icon('arrow')}Project room</a>
      <span class="crumb">Delivery plan</span>
      <button class="secondary" id="export">${icon('export')}Export CSV</button>
      <button class="secondary" id="save-marks">Save my marks</button>
    </header>
    <main>
      <div class="snapshot">${icon('lock')}Local snapshot · ${date(plan.importedAt)} · ${esc(plan.revision.slice(0,7))}</div>
      <h1>${esc(plan.name)}</h1>
      ${stale ? '<p role="alert">Supporting notes refer to an older revision and have been set aside.</p>' : ''}
      ${storageOK ? '' : '<p role="alert">Browser storage unavailable. You can still browse and export the plan.</p>'}
      <select aria-label="Plan section" id="sections">${options({tasks:sections.tasks})}
        ${tabs.map(([name,ids]) => `<optgroup label="${name}">${options(Object.fromEntries(ids.map(id =>
          [id, (milestones[id] ? id + ' · ' + milestones[id] : sections[id]) + ' (' + scope(id).length + ')'])))}</optgroup>`).join('')}
      </select>
      <div id="summary"></div>
      <div class="tools"><h2 id="heading"></h2>
        <input type="search" id="search" placeholder="Search tasks or IDs" aria-label="Search this section">
        <select id="filter" aria-label="Filter records"></select>
      </div>
      <div id="count" role="status"></div>
      <div id="list"></div>
    </main></div>`
}

function highlights() {
  const active = data.groups.tasks.filter(r => r.status === 'active')
  const ready = data.groups.tasks.filter(r => r.ready)
  const urgent = data.groups.cases.filter(r => r.priority === 'P0' && r.status === 'missing')
  const next = (name, list) => list.map(row =>
    `<button data-record="${esc(row.key)}"><b>${esc(name)} · ${esc(row.id)}</b><span>${esc(row.title)}</span>${icon('right')}</button>`).join('')
  return `<div class="focus-line">${next('In progress', active)}${next('Ready', ready)}
    ${urgent.length ? `<button data-urgent><b>${urgent.length} missing P0 checks</b><span>Review the highest priority gaps</span>${icon('right')}</button>` : ''}
    </div>`
}

function selectView(id, selected = '', filter = '', query = '') {
  view = id
  rows = scope(id)
  status = selected
  for (const button of root.querySelectorAll('[data-view]')) {
    if (button.dataset.view === view) button.setAttribute('aria-current','page')
    else button.removeAttribute('aria-current')
  }
  $('#sections').value = view
  const section = rows[0]?.section || view
  $('#heading').textContent = milestones[id] ? id + ' · ' + milestones[id] : sections[id]
  $('#search').value = query
  $('#search').placeholder = section === 'tasks' ? 'Search tasks or IDs' : 'Search this section'
  const extra = section === 'tasks' ? {
    ready:'Ready in A1', gaps:'Linked missing checks', findings:'Supporting notes'
  } : section === 'cases' ? Object.fromEntries([...new Set(rows.map(r => r.priority))].sort().map(p => [p, p + ' priority'])) : {}
  $('#filter').innerHTML = options({ '':'All records', ...extra, marked:'All my marks',
    ...Object.fromEntries(Object.entries(markOptions).map(([key,label]) => ['my-' + key, 'My marks · ' + label])) })
  $('#filter').value = filter
  const descriptions = {
    tasks:'Unverified means the plan has no task-level completion record. Open any task for evidence and prerequisites.',
    cases:'Local comparisons with Feature review. A test on file does not establish full replacement. See each check for the Render assessment.',
    parents:'Delivery owners record decisions independently from the implementation tasks.',
    inputs:'These are requested inputs and decisions. Their codes are separate from milestone names.',
    approvals:'Company handovers, engineering checkpoints, isolated routes and capability approvals have separate sign-offs.',
    sync:'Isolated checks come first. Staging and live work require separate approval.',
    google:'Deferred checks for Google staging. Deployment requires separate authorization.',
    render:'Rehearsal results apply only to the recorded build.'
  }
  const totals = Object.keys(labels).map(s => [s, rows.filter(r => r.status === s).length]).filter(([,n]) => n)
  $('#summary').innerHTML = `<div class="stats" role="group" aria-label="Filter by source status">
    ${[['', rows.length], ...totals].map(([key,n]) => `<button data-status="${key}" aria-pressed="${key === status}">
      <span class="legend ${key || 'all'}">${labels[key] || (section === 'tasks' ? 'All tasks' : 'All records')}</span><b>${n}</b></button>`).join('')}</div>
    <p class="explain">${descriptions[section]}</p>${id === 'tasks' ? highlights() : ''}`
  list()
}

// Persist shareable filters in the local URL. Keep notes and search text out.
function setAddress(key = '') {
  const params = new URLSearchParams()
  if (view !== 'tasks') params.set('section', view)
  if (status) params.set('status', status)
  if ($('#filter').value) params.set('filter', $('#filter').value)
  history.replaceState(null, '', location.pathname + (params.size ? '?' + params : '') + (key ? '#' + key : ''))
}

function list() {
  const query = $('#search').value
  const filter = $('#filter').value
  setAddress(modal.open ? modal.dataset.key : '')
  visible = rows.filter(row => matches(row, { query, filter, status, mark:marks.get(row.key) }))
  $('#export').disabled = !visible.length
  $('#count').innerHTML = `${visible.length} of ${rows.length} · Source order
    ${query || filter || status ? '<button data-reset>Clear filters</button>' : ''}`
  let previous
  $('#list').innerHTML = visible.map(row => {
    const group = context(row)
    const title = group !== previous ? `<h3 class="group">${esc(group)}</h3>` : ''
    previous = group
    const mark = marks.get(row.key)
    const description = [row.lane, row.wave && 'Wave ' + row.wave, row.owner, row.priority,
      row.ready && 'Ready in A1', row.missing.length && row.missing.length + ' missing checks',
      row.findings.length && 'Supporting notes', mark && 'My mark · ' + labels[mark.status] +
        (mark.revision === plan.revision ? '' : ' (older revision)')].filter(Boolean).join(' · ')
    return `${title}<button class="record" data-record="${esc(row.key)}">
      <span class="code">${esc(row.id)}</span><span>${esc(row.title)}
      ${description ? `<small>${esc(description)}</small>` : ''}</span>
      ${badge(row.status)}${icon('right')}</button>`
  }).join('') || '<p class="empty">No matches in this section. Try clearing your filters.</p>'
}
const block = (heading, text) => text && text !== '—' ?
  `<h3>${esc(heading)}</h3><p>${esc(text)}</p>` : ''
function links(heading, rows = []) {
  if (!rows.length) return ''
  return `<details class="related" ${rows.length <= 5 ? 'open' : ''}><summary>${esc(heading)} · ${rows.length}</summary>
    ${rows.map(row => `<button data-record="${esc(row.key)}"><b>${esc(row.id)}</b> ${esc(row.title)} ${badge(row.status)}</button>`).join('')}</details>`
}
const from = (section, ids = []) => ids.map(id => data.get(section, id)).filter(Boolean)
const files = {
  tasks:'pilot-tasks.json', cases:'feature-replacement-checks.csv · master-*.json',
  parents:'04-delivery.md', inputs:'04-delivery.md', sync:'external-sync.md',
  google:'a1-google.md', render:'a1-render-poc.md'
}
function details(row) {
  const isTask = row.section === 'tasks'
  const source = files[row.section] || (row.key.startsWith('approvals/G') ? 'feature-admin-audit.md'
    : row.id.startsWith('B') ? 'feature-coverage.md' : 'a1-parity.md')
  const person = [row.owner, row.agent && 'Assigned to ' + row.agent, row.reviewer && 'Reviewed by ' + row.reviewer,
    row.updated && date(row.updated)].filter(Boolean).join(' · ')
  const checks = row.steps ? `<h3>Verified steps · ${row.checks} of ${row.steps.length + 1}</h3>
    <ol class="steps">${[...row.steps, 'Acceptance test · ' + row.test].map((step, i) =>
      `<li>${row.checks > i ? '<b>✓ Verified</b>' : '<span>Pending</span>'} ${esc(step)}</li>`).join('')}</ol>` :
    block('Acceptance test', row.test)
  const taskLinks = row.section === 'cases' ? [
    links('Production test', from('tasks', row.a1)), links('Workshop rollout', from('tasks', row.a2))
  ].join('') : block('A1 requirement', row.a1) + block('A2 requirement', row.a2)
  const proof = Array.isArray(row.evidence) ? row.evidence.join(' · ') : row.evidence
  const downstream = isTask ? data.groups.tasks.filter(t => t.pre.includes(row.id)) : []
  const approvals = isTask ? data.groups.approvals.filter(r => r.tasks?.includes(row.id) || r.id === row.gate) : []
  return `<div class="record-info">${badge(row.status)} ${esc(context(row))} ${esc(row.priority || '')}
    ${row.render ? ' · Render snapshot · ' + esc(row.render) : ''}</div>
    <h2 id="record-title">${esc(row.title)}</h2>
    ${person ? `<p>${esc(person)}</p>` : ''}
    ${row.ready ? '<p class="positive">A1 prerequisites met. Check access and authorization before starting.</p>' : ''}
    ${row.status === 'unverified' ? '<p>No individual completion record. Review the acceptance test and related evidence.</p>' : ''}
    ${block('Work', row.work)}${block('Current evidence', row.now)}${block('Next step', row.next)}
    ${block('Evidence on file', proof)}${block(row.section === 'parents' ? 'Delivery evidence' : 'Verification', row.proof)}
    ${row.findings.map(note => `<div class="finding"><b>Supporting note</b><p>${esc(note.text)}</p><small>${esc(note.source)}</small></div>`).join('')}
    ${links('Missing Feature checks', row.missing)}
    ${checks}
    ${links('Waiting on prerequisites or lane', from('tasks', row.waiting))}
    ${links('Prerequisites', from(row.section, row.pre))}
    ${links('Finish after', from('tasks', row.finish))}
    ${links('Required by', downstream)}
    ${taskLinks}
    ${links('Company checks and milestones', approvals)}
    ${links('Related implementation tasks', from('tasks', row.tasks))}
    ${links(isTask ? 'Other Feature checks' : 'Implementation tasks', row.linked.filter(r => r.status !== 'missing'))}
    ${links('Delivery records', from('parents', row.parents))}
    ${block('References', row.ref)}
    <p class="meta">Source · ${source}${row.stage === 'A1' ? ' · a1-execution.md' : ''} · ${esc(plan.revision.slice(0,7))}</p>`
}

function openRecord(row) {
  const mark = marks.get(row.key)
  modal.innerHTML = `<div class="dialog-head">
      <b>${esc(row.id)} · ${sections[row.section]}</b>
      <button class="icon-btn" id="dismiss" aria-label="Close">${icon('x')}</button></div>
    <div class="dialog-content">
      <div class="record-actions">
        <button id="review" class="secondary">${icon('pen')}${mark ? 'Edit my mark' : 'Mark progress'}</button>
        ${row.section === 'tasks' ? `<a class="primary" href="/?task=${encodeURIComponent(row.id)}&amp;rev=${esc(plan.revision)}">Prepare project ${icon('arrow')}</a>` : ''}
      </div>
      ${mark ? `<div class="finding"><b>My mark · ${labels[mark.status]}</b> · ${date(mark.at)}
        ${mark.revision !== plan.revision ? '<strong> · Older revision, review again</strong>' : ''}
        <p>${esc(mark.note)}</p></div>` : ''}
      ${details(row)}
    </div>`
  if (!modal.open) modal.showModal()
  modal.dataset.key = row.key
  modal.scrollTop = 0
  $('#dismiss').focus({preventScroll:true})
  setAddress(row.key)
}

function review(row) {
  const previous = marks.get(row.key)
  modal.querySelector('.dialog-content').innerHTML = `<h2 id="record-title">${esc(row.title)}</h2>
    <p>Source status · ${labels[row.status]}. Your mark stays in this browser. Only the original ledger can change approvals or unlock dependencies.</p>
    <form id="mark">
      <label>My assessment<select name="status" required><option value="">Choose a mark</option>${options(markOptions)}</select></label>
      <label>Evidence or missing work<textarea name="note" rows="4" maxlength="800" required placeholder="Record a short reason or test reference. Leave out customer data.">${esc(previous?.note || '')}</textarea></label>
      <div role="alert">${storageOK ? '' : 'Browser storage is unavailable.'}</div>
      <footer>
        ${previous ? '<button type="button" id="clear-mark" class="text-btn">Remove my mark</button>' : ''}
        <button type="button" data-record="${esc(row.key)}" class="secondary">Cancel</button>
        <button type="submit" class="primary">Save mark</button>
      </footer>
    </form>`
  const form = $('#mark')
  form.elements.status.value = previous?.status || ''
  modal.scrollTop = 0
  form.elements.status.focus()
  function update(value) {
    const alert = form.querySelector('[role=alert]')
    try {
      const key = keyFor(row.key)
      if (!storageOK) throw Error()
      if (localStorage.getItem(key) !== (previous ? JSON.stringify(previous) : null)) {
        alert.textContent = 'Another tab changed this mark. Copy your note and reload before editing.'
        return
      }
      if (value) {
        localStorage.setItem(key, JSON.stringify(value))
        marks.set(row.key, value)
      } else {
        localStorage.removeItem(key)
        marks.delete(row.key)
      }
      list()
      openRecord(row)
    } catch {
      alert.textContent = 'Could not save your mark. Check browser storage and try again.'
    }
  }
  form.onsubmit = event => {
    event.preventDefault()
    const note = form.elements.note.value.trim()
    if (!note) {
      form.querySelector('[role=alert]').textContent = 'Add the evidence or the gap before saving.'
      return
    }
    update({ status:form.elements.status.value, note, revision:plan.revision, at:new Date().toISOString() })
  }
  if (previous) $('#clear-mark').onclick = () => update(null)
}

function download() {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([csv(visible, plan.revision, marks)], {type:'text/csv;charset=utf-8'}))
  link.download = 'delivery-' + view + '-' + plan.revision.slice(0,7) + '.csv'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

function init(snapshot) {
  plan = snapshot.plan
  if (!plan) {
    root.innerHTML = '<p class="notice">No plan has been imported on this Mac. See the local import instructions in the Teamroom README. <a href="/">Return to project room</a></p>'
    return
  }
  data = indexPlan(plan, snapshot.findings)
  loadMarks()
  document.title = plan.name + ' · Delivery plan'
  shell(snapshot.stale)
  const params = new URLSearchParams(location.search)
  const section = params.get('section')
  const selected = params.get('status')
  const target = data.records.get(location.hash.slice(1))
  const id = Object.hasOwn(sections, section) || Object.hasOwn(milestones, section) ?
    section : target?.stage || target?.section || 'tasks'
  selectView(id, scope(id).some(row => row.status === selected) ? selected : '', params.get('filter') || '')
  if ($('#filter').selectedIndex < 0) $('#filter').value = ''
  $('#sections').onchange = e => selectView(e.target.value)
  $('#filter').onchange = list
  $('#search').oninput = list
  $('#export').onclick = download
  $('#save-marks').onclick = () => {
    const link=document.createElement('a')
    link.download='private-marks-'+plan.revision.slice(0,7)+'.json'
    const data={version:1,origin:location.origin,records:[{kind:'marks',name:plan.name,marks:[...marks]}]}
    link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),5000)
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('button')
    if (!button) return
    const d = button.dataset
    if (d.view) {
      selectView(d.view)
      window.scrollTo(0,0)
    }
    if ('status' in d) {
      status = status === d.status ? '' : d.status
      for (const b of document.querySelectorAll('[data-status]')) b.setAttribute('aria-pressed', String(b.dataset.status === status))
      list()
    }
    if ('reset' in d) selectView(view)
    if ('urgent' in d) selectView('cases', 'missing', 'P0')
    if (d.record) openRecord(data.records.get(d.record))
    if (button.id === 'dismiss') modal.close()
    if (button.id === 'review') review(data.records.get(modal.dataset.key))
  })
  modal.onclose = () => {
    setAddress()
    if (!$('#mark')) return
    modal.replaceChildren()
    loadMarks()
    list()
  }
  if (target) openRecord(target)
  addEventListener('storage', e => {
    if ((!e.key || e.key.startsWith('teamroom.review.')) && !$('#mark')) {
      loadMarks()
      list()
      if (modal.open) openRecord(data.records.get(modal.dataset.key))
    }
  })
}

readPlan().then(init).catch(() => {
  root.innerHTML = '<p class="notice">Cannot open the local plan. Check the import and <a href="plan.html">try again</a>.</p>'
})
