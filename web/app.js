import { createProject, change, phases, members, owner, first, done, status, activity, report, flowGuide, assignment, openQuestion, unanswered, decisions } from './workflow.js'
import { AgentRun } from './runner.js'
import { openStore, projects, readProject, save } from './store.js'
import { view, esc, person, icon, primaryAction, roleRules } from './views.js'
import { readPlan, briefFor } from './plan-model.js'

const root = document.querySelector('#app')
const modal = document.querySelector('dialog')
const toast = document.querySelector('.toast')
let project, guides, timer, pending, writing = false
let page = 'room'
let job = null
const inputs = new Map()
const models = new Map()
const active = () => job?.project.id === project.id ? job : null
const inputKey = () => project.id + ':' + project.step
const small = matchMedia('(max-width: 850px)')
const lastKey = 'teamroom.current'
const cancel = '<button type="button" class="secondary" data-action="close">Cancel</button>'
const formEnd = label => `<footer>${cancel}<button class="primary" type="submit">${label}</button></footer></form>`
const preview = text => `<div class="prose">${esc(text)}</div>`
const bio = a => `<div class="bio">${person(a)}</div>`
const title = i => phases[i].title

function notice(message) {
  clearTimeout(timer)
  toast.textContent = message
  timer = setTimeout(() => { toast.textContent = '' }, 3500)
}

function error(message) {
  if (modal.open) modal.querySelector('[role=alert]').textContent = message
  else if (root.querySelector('.chat-error')) root.querySelector('.chat-error').textContent = message
  else notice(message)
}

function render(refresh = false) {
  const textarea = root.querySelector('#message')
  const typing = textarea && document.activeElement === textarea
  const scroll = root.querySelector('.thread')
  const position = scroll && scroll.scrollHeight - scroll.scrollTop - scroll.clientHeight > 32 ? scroll.scrollTop : null
  root.innerHTML = view(project, page, guides, active())
  document.title = project.name + ' · Teamroom'
  document.body.classList.remove('open')
  if (!refresh) root.querySelector('main').focus({ preventScroll: true })
  if (page === 'chat') {
    const thread = root.querySelector('.thread')
    const field = root.querySelector('#message')
    if (field) {
      field.value = inputs.get(inputKey()) || ''
      if (typing) {
        field.focus({preventScroll:true})
        field.setSelectionRange(textarea.selectionStart, textarea.selectionEnd)
      }
      loadChatModels(root.querySelector('.composer'))
    }
    thread.scrollTop = refresh && position != null ? position : thread.scrollHeight
  }
}

function close() {
  pending?.abort()
  pending = null
  modal.close()
}

function show(heading, content) {
  pending?.abort()
  pending = null
  modal.innerHTML = `<div class="dialog-head"><h2 id="dialog-title">${esc(heading)}</h2>
    <button class="icon-btn" data-action="close" aria-label="Close">${icon('x')}</button></div>
    <div class="dialog-content">${content}<div role="alert"></div></div>`
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
  const focus = modal.querySelector('input:not([type=hidden]), textarea[autofocus]') ?? modal.querySelector('.dialog-head button')
  focus.focus({ preventScroll:true })
}

function setProject(p, initial = false) {
  project = job?.project.id === p.id ? job.project : p
  localStorage.setItem(lastKey, p.id)
  close()
  page = initial && location.hash === '#flow' ? 'flow' : 'room'
  if (page !== 'flow' && location.hash === '#flow') history.replaceState(null, '', location.pathname)
  render()
  window.scrollTo(0,0)
}

async function persist(next) {
  if (writing) return
  writing = true
  try {
    await save(next)
    setProject(next)
    notice(done(next) ? 'Handoff saved' : 'Saved on this browser')
  } finally { writing = false }
}

function review() {
  const a = owner(project)
  const d = project.draft
  if (!d) return
  if (openQuestion(project) || unanswered(project)) {
    return show(a.title, `${bio(a)}<p>Work in progress · Resolve the pending question in Decision chat before approval.</p>${preview(d.body)}
      <footer>${primaryAction(project)}</footer>`)
  }
  show(a.title, `${bio(a)}<p class="meta">${esc(d.source)} · Submitted for your review</p>
    ${decisions(project).filter(e => e.step === project.step).map(e =>
      `<div class="lead-choice"><b>Your decision · Check it against the draft</b>${esc(e.note)}</div>`).join('')}
    ${preview(d.body)}
    <form data-task="approve">
      <fieldset class="gate"><legend>Confirm before you approve</legend>
        ${a.checks.map(text => `<label><input type="checkbox" name="checks" value="${esc(text)}" required><span>${esc(text)}</span></label>`).join('')}
      </fieldset>
      ${a.proof ? `<label>Verification evidence<textarea name="proof" required maxlength="2000" rows="4" placeholder="${a.proof}"></textarea></label>` : ''}
      <p>${project.step === 4 ? 'Your sign-off closes this handoff. Deployment stays manual.' :
        `Approval passes the work to ${esc(project.names[project.step+1])} for ${phases[project.step+1].phase.toLowerCase()}.`}</p>
      <button type="button" class="text-btn" data-action="chat">${icon('chat')}Discuss with ${esc(first(a))}</button>
      <footer><button type="button" class="secondary" data-action="revise">Request changes</button>
      <button class="primary" type="submit">${icon('check')}${a.action}</button></footer>
    </form>`)
}

function phase(i) {
  const a = members(project)[i]
  const item = project.approved[i]
  if (i === project.step && project.draft) return review()
  show(a.title, `${bio(a)}<p class="meta">${a.phase} · ${status(project,i)}</p>
    ${item ? `<p>Approved ${esc(new Date(item.approvedAt).toLocaleString())} · ${esc(item.source)}</p>
       ${preview(item.body)}${item.proof ? '<h3>Evidence</h3>' + preview(item.proof) : ''}
       ${item.checks ? '<h3>Confirmed at approval</h3>' + preview(item.checks.join('\n')) : '<p>Earlier approval. No checklist was recorded.</p>'}
       <footer><button class="secondary" data-action="reopen" data-id="${i}">Reopen phase</button></footer>` :
      `<p>${esc(a.job)}</p>${i > project.step ? `<p>Opens after you approve the ${phases[i-1].title.toLowerCase()}.</p>` :
        `${project.feedback ? '<h3>Latest direction</h3>' + preview(project.feedback) : ''}
        <footer>${project.blocked ? '' : '<button class="secondary" data-action="manual">Add manually</button>'}${primaryAction(project)}</footer>`}`}`)
}

function eventDetail(e) {
  if (e.type === 'raise' || e.type === 'decide') return go('chat')
  show(title(e.step), `<p>${esc(new Date(e.at).toLocaleString())}</p>
    <p><b>${esc(e.actor)}</b> ${esc(activity(e))}.</p>${e.source ? `<p>Source · ${esc(e.source)}</p>` : ''}
    ${preview(e.body || e.note || e.proof || (e.type === 'start' ? project.brief : ''))}
    ${e === project.draft ? `<footer>${primaryAction(project)}</footer>` : ''}`)
}

function profile(i) {
  const a = members(project)[i]
  show('Team member', `${bio(a)}<p>${esc(a.job)}</p>${roleRules(a)}
    <h3>${a.phase} · ${status(project,i)}</h3>
    <button class="row" data-action="phase" data-id="${i}">${icon('brief')} ${a.title} ${icon('right')}</button>
    <footer><button class="text-btn" data-action="rename" data-id="${i}">${icon('pen')}Rename agent</button>
    ${i === project.step ? primaryAction(project) : ''}</footer>`)
}

const assignmentDetails = () => `<details><summary>View assignment</summary>
  ${preview(assignment(project, guides))}<button type="button" data-action="copy" class="text-btn">${icon('copy')}Copy assignment</button></details>`

async function api(url, options = {}) {
  const res = await fetch(url, options)
  const json = await res.json()
  if (!res.ok) throw Error(json.error || 'Local request failed.')
  return json
}

async function draft() {
  const a = owner(project)
  show('Draft with ' + first(a), `${bio(a)}<p>${a.job}</p>
    ${openQuestion(project) ? '' : `<button type="button" class="text-btn direction" data-action="direct">${icon('pen')}${project.feedback ? 'Edit' : 'Add'} instructions</button>`}
    ${assignmentDetails()}
    <form data-task="draft"><label>Local Ollama model
    <select name="model" disabled><option>Checking installed models…</option></select></label>
    <p>${esc(first(a))} will draft on this Mac and bring open choices to Decision chat. Keep this tab open while work continues. Only you can approve.</p>
    <div class="progress" role="status"></div>
    <footer><button type="button" data-action="manual" class="secondary">Add manually</button>
    <button type="submit" disabled class="primary">${icon('spark')}Generate draft</button></footer></form>`)
  const controller = pending = new AbortController()
  const select = modal.querySelector('select')
  try {
    const { models } = await api('/api/models', { signal: controller.signal })
    if (controller.signal.aborted) return
    if (!models.length) throw Error('No local text model found. Add a model in Ollama or submit work manually.')
    select.replaceChildren(...models.map(m => new Option(m,m)))
    if (models.includes('llama3.2:3b')) select.value = 'llama3.2:3b'
    select.disabled = false
    modal.querySelector('button[type=submit]').disabled = false
  } catch (e) {
    if (controller.signal.aborted) return
    select.replaceChildren(new Option('No models available'))
    select.after(Object.assign(document.createElement('button'), { type:'button', className:'text-btn', textContent:'Check again' }))
    select.nextSibling.dataset.action = 'draft'
    error(e.message)
  }
}

function go(destination) {
  close()
  page = destination
  history.replaceState(null, '', location.pathname + (page === 'flow' ? '#flow' : ''))
  render()
  window.scrollTo(0,0)
}

window.addEventListener('hashchange', () => {
  if (!modal.open && !writing && (page === 'flow' || location.hash === '#flow')) {
    go(location.hash === '#flow' ? 'flow' : 'room')
  }
})

function syncComposer(form) {
  const selected = form.elements.model.value
  const choice = form.querySelector('[value=decide]')
  const ask = form.querySelector('[value=ask], [data-action=retry]')
  const task = active()
  const busy = job && !task
  const waiting = unanswered(project)
  const available = selected && !busy
  choice.textContent = available ? 'Decide & resume' : 'Save decision'
  choice.disabled = !!task && (!openQuestion(project) || task.kind === 'reply')
  ask.disabled = !available || !!task && (!!waiting || task.kind === 'reply')
  form.querySelector('.chat-hint').textContent = busy ? 'Another project is using Ollama.' :
    !selected ? 'Manual mode. Save your decision for the next draft.' :
    waiting && !task ? 'Your question is saved. Retry when ready.' :
    'Only a decision changes the work.'
}

async function loadChatModels(form) {
  const select = form.elements.model
  const id = project.id
  const task = active()
  const fill = list => {
    if (!form.isConnected) return
    const selected = models.get(id) ?? (list.includes('llama3.2:3b') ? 'llama3.2:3b' : list[0])
    select.replaceChildren(...list.map(name => new Option(name, name)), new Option('Manual only',''))
    select.value = task?.model ?? (list.includes(selected) ? selected : '')
    select.disabled = !!task
    syncComposer(form)
  }
  if (task) return fill([task.model])
  form.querySelectorAll('.send button').forEach(button => { button.disabled = true })
  try {
    const info = await api('/api/models')
    fill(info.models)
  } catch {
    fill([])
    if (form.isConnected) form.querySelector('.chat-error').textContent = 'Ollama is offline. You can still record a decision.'
  }
}

async function runAgent(kind, model) {
  if (job) throw Error('A local agent is already running. Finish or cancel that request first.')
  const id = project.id
  const update = next => {
    if (project.id !== id) return
    project = next
    render(true)
  }
  const current = job = new AgentRun({
    project, model, kind, guides, save, update,
    send: (body, signal) => api('/api/draft', {
      method:'POST', headers:{'content-type':'application/json'}, signal, body:JSON.stringify(body)
    })
  })
  models.set(id, model)
  close()
  render(true)
  let failure
  try {
    await current.execute()
  } catch (e) {
    failure = current.controller.signal.aborted ? 'Request cancelled. Saved decisions are kept.' : e.message
  } finally {
    await current.queue
    job = null
    if (project.id === id) {
      update(current.project)
      if (failure) error(failure)
      else if (openQuestion(project)) notice('A decision is waiting in Decision chat.')
      else if (kind === 'work' && project.draft) notice('Updated work is ready for review.')
    } else {
      if (page === 'chat') render(true)
      notice(current.project.name + ' · ' + (failure || 'Agent finished'))
    }
  }
}

async function sendMessage(form, type) {
  if (writing || !['ask','decide'].includes(type)) return
  const model = form.elements.model.value
  const note = form.elements.message.value
  const task = active()
  const key = inputKey()
  if (!note.trim()) throw Error(type === 'ask' ? 'Enter your question.' : 'Choose an option or write your decision.')
  if (type === 'ask' && (!model || (job && !task))) throw Error('Choose an available local model to ask a question.')
  const resume = !!model && !job
  writing = true
  try {
    if (task) {
      if (task.kind === 'reply' || (type === 'decide' && !openQuestion(project))) {
        throw Error('Wait for the current response first.')
      }
      await task.enqueue({ type, note })
    } else {
      const next = change(project, { type, note })
      await save(next)
      project = next
    }
    inputs.delete(key)
    render(true)
    const thread = root.querySelector('.thread')
    thread.scrollTop = thread.scrollHeight
  } finally { writing = false }
  if (resume) await runAgent(type === 'ask' ? 'reply' : 'work', model)
}

root.addEventListener('input', e => {
  if (e.target.id === 'message') inputs.set(inputKey(), e.target.value)
})
root.addEventListener('change', e => {
  if (e.target.matches('.composer select')) {
    models.set(project.id, e.target.value)
    syncComposer(e.target.form)
  }
})
root.addEventListener('submit', e => {
  e.preventDefault()
  if (e.target.matches('.composer')) sendMessage(e.target, e.submitter?.value).catch(e => error(e.message))
})

function download(filename, content) {
  const link = document.createElement('a')
  link.download = filename
  link.href = URL.createObjectURL(new Blob([content], {type:filename.endsWith('.json')?'application/json':'text/markdown'}))
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 5000)
}

function toggleMenu() {
  if (!small.matches) return document.body.classList.toggle('collapsed')
  const open = document.body.classList.toggle('open')
  document.querySelector('.workspace').inert = open
  document.querySelector(open ? 'aside .mobile' : 'header .icon-btn').focus()
}

async function act(action, id, button) {
  const i = Number(id)
  const a = owner(project)
  if (active() && ['rename','revise','manual','reopen','direct','draft'].includes(action)) {
    throw Error('Finish or cancel this agent’s request before changing its work.')
  }
  switch (action) {
    case 'close': return close()
    case 'archive': {
      const {id,name,brief,events,sample}=await readProject(project.id)
      return download('private-teamroom-'+id+'.json', JSON.stringify({
        version:1,origin:location.origin,records:[{kind:'browser',id,name,brief,events,sample}]
      },null,2))
    }
    case 'menu': return toggleMenu()
    case 'nav': return go(id)
    case 'glossary': {
      const terms = await api('/glossary.json')
      if (page !== 'guide' || modal.open) return
      show('AiProtocol glossary', `<label>Find a term<input type="search" id="term"></label>
        <dl>${terms.map(([word,description]) => `<div><dt>${esc(word)}</dt><dd>${esc(description)}</dd></div>`).join('')}</dl>
        <p hidden id="no-terms">No matching terms.</p>`)
      modal.querySelector('#term').oninput = e => {
        for (const entry of modal.querySelectorAll('dl div')) {
          entry.hidden = !entry.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase())
        }
        modal.querySelector('#no-terms').hidden = !!modal.querySelector('dl div:not([hidden])')
      }
      return
    }
    case 'dismiss': {
      if (active()) throw Error('Wait for the agent or cancel the request first.')
      writing = true
      try {
        project = await save(change(project, { type:'dismiss' }))
        render(true)
      } finally { writing = false }
      return
    }
    case 'chat': return go('chat')
    case 'cancel-job': return active()?.cancel()
    case 'retry': return runAgent('reply', root.querySelector('.composer select').value)
    case 'choose': {
      const field = root.querySelector('#message')
      field.value = openQuestion(project)[id]
      inputs.set(inputKey(), field.value)
      field.focus()
      field.select()
      return
    }
    case 'switch':
      return show('Switch project', `${(await projects()).map(p =>
        `<button class="row" data-action="select" data-id="${esc(p.id)}">
        ${icon('mountain')}<span class="stack"><b>${esc(p.name)}</b><small>${p.sample ? 'Example project' : 'Local project'}</small></span>
        ${p.id === project.id ? icon('check') : ''}</button>`).join('')}
        <footer><button class="primary" data-action="new">${icon('plus')}New project</button></footer>`)
    case 'select': return setProject(await readProject(id))
    case 'new': return show('New project', `<form data-task="new">
      <label>Project name<input required name="name" autofocus maxlength="70" placeholder="e.g. Studio dashboard"></label>
      <label>Original brief<textarea required name="brief" maxlength="3000" rows="6" placeholder="Who is it for, what should it do, and how will you know it works?"></textarea></label>
      <p>Maya Chen will own analysis. Your original brief stays fixed. You decide when to run each agent.</p>
      <p>Projects are saved in this browser on this device. Leave credentials and private customer data out.</p>
      ${formEnd('Create project')}`)
    case 'brief': return show('Original brief', `<h3>${esc(project.name)}</h3>${preview(project.brief)}
      <p>${project.sample ? 'This example uses fictional submissions. ' : ''}The team keeps this brief unchanged. Corrections are recorded in Activity.</p>`)
    case 'profile': return profile(i)
    case 'rename': return show('Rename agent', `<form data-task="rename">
      <label>${phases[i].role}<input name="name" maxlength="36" required value="${esc(project.names[i])}"></label>
      <input type="hidden" name="index" value="${i}"><p>This changes the name for this project. Past activity keeps the original name.</p>${formEnd('Save name')}`)
    case 'phase': return phase(i)
    case 'event': return eventDetail(project.events[i])
    case 'review': return review()
    case 'reopen': return show('Reopen ' + phases[i].phase.toLowerCase(), `<form data-task="reopen">
      <p>${esc(project.names[i])} will own the next revision. This withdraws approval for this phase and all later work. Earlier versions remain in Activity.</p>
      <label>What needs to change?<textarea name="note" required rows="5" autofocus maxlength="1500"></textarea></label>
      <input type="hidden" name="index" value="${i}">${formEnd('Reopen and reassign')}`)
    case 'direct': return show('Instructions for ' + first(a), `<form data-task="direct">
      <label>Direction for the next draft<textarea name="note" required rows="5" autofocus maxlength="1500">${esc(project.feedback)}</textarea></label>
      <p>These instructions replace the previous direction for this phase. The original brief stays unchanged.</p>
      ${formEnd('Save instructions')}`)
    case 'export': return download((project.name.replace(/[^a-z0-9]+/gi, '-').slice(0,60) || 'project') + '-handoff.md', report(project))
    case 'rules': return download('Teamroom-agent-flow.md', flowGuide(guides))
    case 'draft': return draft()
    case 'copy':
      await navigator.clipboard.writeText(assignment(project, guides))
      button.textContent = 'Copied'
      return
    case 'manual': return show('Add ' + a.verb, `${bio(a)}${assignmentDetails()}
      <form data-task="submit"><label>${a.title}<textarea name="body" required rows="10" maxlength="12000" placeholder="Paste the work here for review."></textarea></label>
      <p>Recorded under ${esc(a.name)} as a manual submission.</p>${formEnd('Submit for review')}`)
    case 'revise':
    case 'unblock':
      return show(action === 'revise' ? 'Request changes' : 'Resolve block', `${bio(a)}
        <form data-task="${action}"><label>Instructions for ${esc(first(a))}<textarea name="note" required maxlength="1500" rows="6" autofocus placeholder="What needs to change, and how should it be checked?"></textarea></label>
        <p>${action === 'unblock' ? 'This reopens the phase for a new attempt.' : project.attempts === 2 ?
          'This is the third return. The phase will pause for your decision.' :
          'The current version stays in Activity. Your instructions will guide the next draft.'}</p>
        ${formEnd(action === 'revise' ? 'Return to ' + esc(first(a)) : 'Reopen phase')}`)
  }
}

document.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]')
  if (!button || writing) return
  const { action, id } = button.dataset
  if (document.body.classList.contains('open') && action !== 'menu' && !modal.open) toggleMenu()
  act(action, id, button).catch(e => error(e.message))
})
modal.addEventListener('cancel', e => {
  e.preventDefault()
  if (!writing) close()
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !modal.open && document.body.classList.contains('open')) toggleMenu()
})
small.addEventListener('change', () => {
  document.body.classList.remove('open','collapsed')
  const workspace = document.querySelector('.workspace')
  if (workspace) workspace.inert = false
})
modal.addEventListener('submit', async event => {
  event.preventDefault()
  if (writing) return
  const form = event.target
  const type = form.dataset.task
  const fields = new FormData(form)
  const data = Object.fromEntries(fields)
  if (type === 'approve') data.checks = fields.getAll('checks')
  try {
    if (type === 'draft') return await runAgent('work', data.model)
    if (active() && type !== 'new') throw Error('Wait for the active request or cancel it first.')
    if (type === 'approve' || type === 'reopen') inputs.delete(inputKey())
    if (type === 'rename' || type === 'reopen') data.index = Number(data.index)
    await persist(type === 'new' ? createProject(data) : change(project, { ...data, type }))
  } catch (e) { error(e.message) }
})

try {
  guides = await api('/guides.json')
  await openStore()
  setProject(await readProject(localStorage.getItem(lastKey) || 'example'), true)
  const params = new URLSearchParams(location.search)
  if (params.has('task')) {
    try {
      const { plan } = await readPlan()
      const row = plan?.tasks.find(t => t.id === params.get('task'))
      if (!row || plan.revision !== params.get('rev')) throw Error()
      const draft = briefFor(row, plan.revision)
      await act('new')
      modal.querySelector('[name=name]').value = draft.name
      modal.querySelector('[name=brief]').value = draft.brief
    } catch {
      notice('Task unavailable or plan changed. Reopen the delivery plan.')
    }
    history.replaceState(null, '', '/')
  }
} catch {
  root.innerHTML = '<p class="notice">Could not open Teamroom. Enable browser storage and make sure the playbook was built. <a href="/">Try again</a></p>'
}
