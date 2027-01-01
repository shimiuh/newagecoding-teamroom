import { phases, lead, members, owner, first, done, status, activity, unanswered, decisions, openQuestion, nextAction } from './workflow.js'

const paths = {
  flow: 'M4 3h6v6H4zM14 15h6v6h-6zM7 9v5q0 4 4 4h3M16 5l2 2 4-4',
  chat: 'M5 3h14q3 0 3 3v9q0 3-3 3H9l-6 4V6q0-3 2-3ZM7 9h11M7 13h7',
  room: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  files: 'M7 3h8l5 5v13H7z M15 3v6h5 M3 7v14 M10 13h7 M10 17h5',
  log: 'M3 11h4l3-8 4 18 3-10h4',
  guide: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  menu: 'M3 5h18v14H3z M10 5v14',
  check: 'm5 12 5 5L20 6', plus: 'M12 5v14M5 12h14', x: 'm6 6 12 12M6 18 18 6',
  arrow: 'M4 12h16m-6-6 6 6-6 6', right: 'm9 6 6 6-6 6', down: 'm6 9 6 6 6-6',
  swap: 'm8 8 4-4 4 4m0 8-4 4-4-4', copy: 'M8 8h12v13H8zM4 16H3V3h12v1',
  export: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  brief: 'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h4',
  team: 'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M9 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8m7 0a4 4 0 0 1 0 8m1 4q5 0 5 6',
  layers: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  code: 'm7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
  shield: 'M12 2 3 6v5q0 7 9 11 9-4 9-11V6z M8 12l3 3 5-6',
  flag: 'M5 21V4q4-2 8 0t7 0v10q-3 2-7 0t-8 0',
  pen: 'm5 15 12-12 4 4-12 12-6 2z M14 6l4 4',
  spark: 'M10 4Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-9ZM19 2v6M16 5h6',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  mountain: 'm2 18 6-11 4 7 4-9 6 13Z',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3'
}

export const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`
export const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
export const avatar = a => a.id === 'lead'
  ? '<span class="avatar initials" aria-hidden="true">WL</span>'
  : `<img alt="" class="avatar" src="portraits/${a.id}.svg">`

export const person = (a, subtitle = a.role) => `${avatar(a)}<span class="stack"><b>${esc(a.name)}</b><small>${esc(subtitle)}</small></span>`
const pageNames = { room: 'Project room', flow: 'Team flow', chat: 'Decision chat', files: 'Deliverables', log: 'Activity', guide: 'Playbook' }
const symbols = ['brief', 'layers', 'code', 'shield', 'flag']
const count = p => p.step + Number(Boolean(p.draft))
const stateClass = (p,i) => i < p.step ? 'past' : i === p.step ? 'current' : ''
const phaseIcon = (p,i) => `<span class="phase-icon">${icon(i < p.step ? 'check' : symbols[i])}</span>`
const date = time => new Date(time).toLocaleString([], { month:'short', day:'numeric', hour:'numeric', minute:'2-digit' })
function elapsed(time) {
  const minutes = Math.floor((Date.now() - time) / 60000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return minutes + 'm ago'
  if (minutes < 1440) return Math.floor(minutes/60) + 'h ago'
  return date(time)
}

function sidebar(p, page) {
  return `<aside id="sidebar">
    <div class="brand"><img src="mark.svg" alt="" width="32">Teamroom
    <button class="icon-btn mobile" data-action="menu" aria-label="Close menu">${icon('x')}</button></div>
    <button class="switch" data-action="switch" aria-label="Switch project">
      <span class="project-icon">${icon('mountain')}</span><span>${esc(p.name)}</span>${icon('swap')}
    </button>
    <nav aria-label="Workspace">${Object.entries(pageNames).map(([id, name]) =>
      `<button data-action="nav" data-id="${id}" ${page === id ? 'aria-current="page"' : ''}>${icon(id)}${name}
      ${id === 'chat' && openQuestion(p) ? '<small class="count waiting">1</small>' : ''}
      ${id === 'files' ? `<small class="count">${count(p)}</small>` : ''}</button>`).join('')}
      <a class="plan-link" href="plan.html" target="_blank" rel="noopener">${icon('layers')}Delivery plan${icon('arrow')}</a></nav>
    <div class="team">
      <h2>Your team <span>${phases.length}</span></h2>
      ${members(p).map((a,i) => `<button data-action="profile" data-id="${i}" class="member ${stateClass(p,i)}">
        ${person(a)}${i === p.step ? '<i title="Current owner"></i>' : ''}</button>`).join('')}
    </div>
    <div class="lead">${person(lead)}<small>You</small></div>
  </aside><button class="scrim" aria-label="Close menu" data-action="menu" tabindex="-1"></button>`
}

function flow(p) {
  return `<ol class="flow" aria-label="Project lifecycle">${phases.map((a,i) =>
    `<li class="${stateClass(p,i)}"><button data-action="phase" data-id="${i}" ${i === p.step ? 'aria-current="step"' : ''}>
    ${phaseIcon(p,i)}<span>${a.phase}</span></button></li>`).join('')}</ol>`
}

export function primaryAction(p) {
  if (done(p)) return `<button class="primary" data-action="export">${icon('export')}Export handoff</button>`
  const a = owner(p)
  if (p.blocked) return '<button class="primary" data-action="unblock">Resolve block</button>'
  if (openQuestion(p) || unanswered(p)) return `<button class="primary" data-action="chat">${icon('chat')}Open decision chat</button>`
  if (p.draft) return `<button class="primary" data-action="review">Review ${a.verb} ${icon('arrow')}</button>`
  return `<button class="primary" data-action="draft">${icon('spark')}Draft with ${esc(first(a))}</button>`
}

function focus(p, task) {
  const a = owner(p) ?? members(p).at(-1)
  let label = 'Ready to start', text = a.summary
  if (task) {
    label = task.kind === 'work' ? 'Working' : 'Replying'
    text = task.kind === 'work' ? first(a) + ' is drafting. You can open Decision chat while work continues.' :
      first(a) + ' is responding in Decision chat.'
  } else if (openQuestion(p)) {
    label = 'Needs your decision'
    text = openQuestion(p).question
  } else if (unanswered(p)) {
    label = 'Reply pending'
    text = nextAction(p)
  } else if (p.blocked) {
    label = 'Decision needed'
    text = 'Three versions were returned. Give ' + first(a) + ' new instructions to resume work.'
  } else if (p.draft) {
    label = 'Needs your review'
    text = p.step === 1 ? 'Review the design and approve it before implementation begins.' :
      a.proof ? 'Check the handoff and add your evidence before signing off.' :
      p.step === 4 ? 'Review the release steps and sign off on the final handoff.' :
      'Check the proposed scope, risks and acceptance criteria before design begins.'
  } else if (p.events.at(-1).type === 'decide') {
    label = 'Decision recorded'
    text = p.events.at(-1).note
  } else if (p.feedback) {
    label = 'Instructions updated'
    text = p.feedback
  } else if (done(p)) {
    label = 'All phases approved'
    text = 'Your release handoff is ready to share. No deployment has been made.'
  }
  return `<section class="focus">
    <img class="art" src="blueprint.svg" alt="">
    <div class="focus-copy"><span class="status ${p.blocked ? 'blocked' : ''}"><i></i>${label}</span>
    <h2>${done(p) ? 'Handoff complete' : a.title}</h2>
    <div class="byline">${avatar(a)}<b>${esc(a.name)}</b><span>·</span>${a.role}</div>
    <p>${esc(text)}</p>
    <div class="actions">${task ? '<button class="primary" data-action="chat">Open decision chat</button>' : primaryAction(p)}
      ${task ? '<button class="secondary" data-action="cancel-job">Cancel</button>' :
      openQuestion(p) ? (p.draft ? '<button class="secondary" data-action="review">View work</button>' : '<button class="secondary" data-action="draft">Continue work</button>') :
      done(p) || unanswered(p) ? '' : p.draft ? '<button class="secondary" data-action="revise">Request changes</button>' :
      `<button class="secondary" data-action="${p.blocked ? 'phase' : 'manual'}" data-id="${p.step}">${p.blocked ? 'View details' : 'Add manually'}</button>`}
    </div></div>
  </section>`
}

function timeline(p, full) {
  const events = p.events.map((e,i) => [e,i]).filter(([e]) => !['ask','reply'].includes(e.type)).reverse()
  return `<section class="timeline">
    <div class="section-title"><h2>${full ? 'Activity' : 'Recent activity'}</h2>
    ${!full ? `<button class="text-btn" data-action="nav" data-id="log">View all ${icon('arrow')}</button>` : ''}</div>
    ${(full ? events : events.slice(0,3)).map(([e,i]) => `<button class="entry" data-action="event" data-id="${i}">
      ${avatar(['submit','raise'].includes(e.type) ? phases[e.step] : lead)}
      <span><b>${esc(e.actor)}</b> ${esc(activity(e))}</span>
      <time title="${esc(date(e.at))}">${full ? date(e.at) : elapsed(e.at)}</time>
    </button>`).join('')}
  </section>`
}

function deliverables(p) {
  return `<h1>Deliverables</h1><p>Review each phase’s work and its approval status.</p>
    <p><button class="secondary" data-action="archive">Save private history</button> Keep this browser export private. It includes decisions and discussions.</p>
    <div class="panel">${members(p).map((a,i) => `<button class="row ${stateClass(p,i)}" data-action="phase" data-id="${i}">
      ${phaseIcon(p,i)}<span class="stack"><b>${a.title}</b><small>${esc(a.name)} · ${a.phase}</small></span>
      <span class="tag">${status(p,i)}</span>${icon('right')}</button>`).join('')}</div>`
}

export function roleRules(agent) {
  return `<div class="role-rules"><p>${esc(agent.limit)}</p>
    <h3>What you check before approval</h3>
    <ul>${agent.checks.map(text => `<li>${esc(text)}</li>`).join('')}</ul>
    ${agent.proof ? `<p><b>Evidence required</b> · ${esc(agent.proof)}</p>` : ''}</div>`
}

function teamFlow(p, task) {
  const team = members(p)
  return `<section class="flow-title">
      <div><h1>Team flow</h1><p>${esc(p.name)} · ${p.step} of ${phases.length} approved</p></div>
      <div class="rule-actions">
        <button class="secondary" data-action="rules">${icon('export')}Download rules</button>
        <button class="secondary" data-action="nav" data-id="guide">${icon('guide')}Playbook</button>
      </div>
    </section>
    <section class="next-step">
      <div><h2>${done(p) ? 'Signed off' : esc(owner(p).name) + ' · ' + status(p,p.step)}</h2>
        <p>${task ? 'Work is running. Discuss open choices in Decision chat.' : esc(nextAction(p))}</p>
      </div>
      ${task ? '<button class="primary" data-action="chat">Open decision chat</button>' : primaryAction(p)}
    </section>
    <p class="flow-policy">Start with your idea. Agents propose work and bring questions to you. Only you can approve each handoff. Three returns pause the phase. Reopening it withdraws later approvals.</p>
    <div class="chain">${team.map((a,i) => {
      const item = p.approved[i]
      return `<details class="stage ${stateClass(p,i)}" ${i === p.step ? 'open' : ''}>
        <summary>
          <span class="step-no">${item ? icon('check') : i+1}</span>
          ${avatar(a)}
          <span class="stack"><b>${a.phase} · ${a.title}</b><small>${esc(a.name)} · ${a.role}</small></span>
          <span class="step-state">${status(p,i)}</span>${icon('down')}
        </summary>
        <div class="stage-rules">
          <p><b>Starts with</b> · ${i ? 'Approved ' + team[i-1].title.toLowerCase() : 'Your original request and follow-up decisions'}</p>
          <p>${esc(a.job)}</p>
          ${roleRules(a)}
          <p><b>After your approval</b> · ${team[i+1] ? esc(team[i+1].name) + ' takes over ' + team[i+1].phase.toLowerCase() + '.' : 'Export the handoff. No release is triggered.'}</p>
          ${item && !item.checks ? '<p>Earlier approval. Individual confirmations were not recorded.</p>' : ''}
          <div class="rule-actions"><button class="secondary" data-action="phase" data-id="${i}">${item ? 'See approved work' : 'View phase'} ${icon('right')}</button></div>
        </div></details>`
    }).join('')}</div>
    <p class="flow-policy">Your checklist records what you verified. Teamroom cannot inspect a code change, run a test or deploy a release.</p>`
}

function playbook(guides) {
  return `<h1>Team playbook</h1><p>AiProtocol v3 · Five phases, each with four procedure guides.</p>
    <p>The original library is a draft. All 400 topics are present and fall short of its 400-word depth target.</p>
    <div class="rule-actions"><button class="secondary" data-action="nav" data-id="flow">${icon('flow')}Team flow</button>
    <button class="secondary" data-action="glossary">${icon('guide')}Glossary · 100 terms</button></div>
    ${guides.map((group,i) => `<section class="guide"><h2>0${i+1} &nbsp; ${phases[i].phase}</h2>
      ${group.map(g => `<details><summary>${esc(g.title)}</summary><p>${esc(g.purpose)}</p>
        <ol>${g.steps.map(s => {
          const [title,...lines] = s.split('\n')
          return `<li><b>${esc(title)}</b><br>${esc(lines.join(' '))}</li>`
        }).join('')}</ol></details>`).join('')}</section>`).join('')}`
}

export function view(p, page, guides, task) {
  const intro = `<div class="intro"><div>
      <div class="title"><h1>${esc(p.name)}</h1>${p.sample ? '<span class="tag">Example</span>' : ''}</div>
      <p>${esc(p.brief)}</p></div>
      <button class="text-btn" data-action="brief">${icon('brief')}View brief</button></div>`
  const body = page === 'room' ? intro + flow(p) + focus(p,task) + timeline(p,false)
    : page === 'flow' ? teamFlow(p,task)
    : page === 'chat' ? chat(p, task)
    : page === 'files' ? deliverables(p) : page === 'guide' ? playbook(guides) : timeline(p,true)
  return `${sidebar(p,page)}
    <div class="workspace"><header>
    <button class="icon-btn" data-action="menu" aria-label="Toggle sidebar" aria-controls="sidebar">${icon('menu')}</button>
    <span class="crumb">${pageNames[page]}</span>
    <button class="text-btn" data-action="export" aria-label="Export project">${icon('export')}<span>Export</span></button>
    <button class="dark" data-action="new">${icon('plus')} New project</button></header>
    <main class="page-${page}" tabindex="-1">${body}</main></div>`
}

function questionCard(e, open) {
  const {question, recommendation, alternative} = e.decision
  const option = (name, key, text) => {
    const label = `<b>${name}</b><span>${esc(text)}</span>`
    if (!open) return `<div class="past-option">${label}</div>`
    return `<button class="choice ${key}" data-action="choose" data-id="${key}"><span>${label}</span>${icon('down')}</button>`
  }
  return `<div class="question"><h3>${esc(question)}</h3>
    ${option('Recommended', 'recommendation', recommendation)}
    ${option('Alternative', 'alternative', alternative)}
    ${open ? '<small>Pick an option to edit it below, or write your own decision.</small>' : ''}</div>`
}

function thread(p) {
  const active = decisions(p)
  const items = p.events.filter(e => e.decision || ['ask','reply','decide','dismiss'].includes(e.type))
  if (!items.length) return `<div class="hello">${icon('chat')}<h2>Start a conversation</h2>
    <p>Discuss a choice with the current owner or give the team a decision to work from. Project drafts stay in Deliverables.</p></div>`
  let phase
  return items.map(e => {
    const change = phase !== e.step
    phase = e.step
    const self = ['ask','decide','dismiss'].includes(e.type)
    const badge = e.type === 'decide' ? (active.includes(e) ? 'Decision recorded' : 'Superseded')
      : e.decision ? ((p.issue ?? p.draft) === e ? 'Needs your decision' : 'Previous question') : null
    return `${change ? `<div class="divider">${phases[phase].phase}</div>` : ''}
      <article class="message ${self ? 'self' : ''}">
        ${avatar(self ? lead : phases[phase])}
        <div><div class="author"><b>${esc(e.actor)}</b>
          <time title="${esc(date(e.at))}">${elapsed(e.at)}</time>
          ${badge ? `<span class="tag">${badge}</span>` : ''}
        </div>
        ${e.decision ? questionCard(e, (p.issue ?? p.draft) === e) : `<div class="bubble">${esc(e.note)}</div>`}
        </div>
      </article>`
  }).join('')
}

function chat(p, task) {
  const a = owner(p)
  const open = openQuestion(p)
  const waiting = unanswered(p)
  const title = a ? esc(a.name) : 'Decisions'
  const action = waiting ? '<button class="secondary" data-action="dismiss">Withdraw question</button>' :
    !open ? primaryAction(p) : p.draft ? '<button class="secondary" data-action="review">View work</button>' : '<button class="secondary" data-action="draft">Continue work</button>'
  const busy = task && (task.kind === 'work' ? 'Drafting ' + a.title.toLowerCase() + '…' : 'Writing a reply…')
  const subtitle = a ? a.role + ' · ' + a.phase : 'All phases approved'
  return `<div class="chat-top">
      ${a ? avatar(a) : icon('chat')}<div><h1>${title}</h1><p>${subtitle} · ${esc(p.name)}</p></div>
      <div class="chat-work">${task ? '<button class="secondary" data-action="cancel-job">Cancel</button>' : action}</div>
    </div>
    <section class="conversation" aria-label="Decision chat">
      <div class="thread" role="log" aria-label="Conversation history" tabindex="0">${thread(p)}
        ${busy ? `<p class="thinking" role="status">${busy} ${waiting && task.kind === 'work' ? 'Your question is next.' : ''}</p>` : ''}
      </div>
      ${!a || p.blocked ? '' : `<form class="composer">
        <div class="composer-top">
          <label for="message">Message ${esc(first(a))}</label>
          <select aria-label="Local model" name="model"><option value="">Checking Ollama…</option></select>
        </div>
        <textarea id="message" autocomplete="off" name="message" rows="2" maxlength="1500" placeholder="Ask a question or describe your decision…"></textarea>
        <div class="send">
          <span class="chat-hint">Only a decision changes the work.</span>
          ${waiting && !task ? '<button class="secondary" type="button" data-action="retry">Retry reply</button>' :
            `<button class="secondary" type="submit" value="ask" ${waiting || task?.kind === 'reply' ? 'disabled' : ''}>${icon('chat')}${task?.kind === 'work' ? 'Ask next' : 'Ask ' + esc(first(a))}</button>`}
          <button class="primary" type="submit" value="decide" ${task && (!open || task.kind === 'reply') ? 'disabled' : ''}>Save decision</button>
        </div>
        <div class="chat-error" role="alert"></div>
      </form>`}
    </section>`
}
