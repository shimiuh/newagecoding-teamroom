export const phases = [
  {
    id: 'maya', name: 'Maya Chen', role: 'Product manager', phase: 'Analysis', title: 'Product brief',
    job: 'Define the user, the problem, the smallest useful scope and measurable acceptance criteria. Flag risks and unanswered questions.',
    limit: 'If the idea is incomplete, ask about the gaps. Never invent user needs, rewrite the original request or choose a technical design.',
    checks: [
      'The brief names the user, the problem and a measurable outcome.',
      'The first release lists 3–10 essentials and at least three constraints or exclusions.',
      'A real example shows the input, expected behavior and result.',
      'Acceptance criteria cover success and failure. No blocking product question remains.'
    ],
    points: [[2,20], [1,3], [5,6], [3,5]],
    summary: 'Turn the original idea into clear requirements and acceptance criteria.',
    verb: 'brief', action: 'Approve brief'
  },
  {
    id: 'theo', name: 'Theo Park', role: 'Systems architect', phase: 'Architecture', title: 'Architecture proposal',
    job: 'Design components, interfaces, data ownership, privacy and failure recovery. Explain a key tradeoff. Include a concrete build and test plan tied to the approved criteria.',
    limit: 'Stay within the approved brief. Return scope changes to product review. No implementation before the CTO approves the design.',
    checks: [
      'The user flow, components, stack and tradeoffs fit the approved brief.',
      'The design defines data ownership, permissions and interface contracts.',
      'Failure paths, recovery and privacy risks have a plan.',
      'Ordered build steps and verification commands cover the acceptance criteria.'
    ],
    points: [[5,6], [1,6], [3,6], [1,6]],
    summary: 'Decide how the system fits together and how the team will test it.',
    verb: 'proposal', action: 'Approve for implementation'
  },
  {
    id: 'jules', name: 'Jules Reed', role: 'Software engineer', phase: 'Implementation', title: 'Implementation handoff',
    job: 'Propose one implementation step from the signed-off design. Provide a concrete code change in one file, at most 50 changed lines, with a verification command. State what remains to implement. Do not claim to have changed files or run tests.',
    limit: 'Stop after one proposed step. Escalate any change to approved scope or design. Never certify your own tests or release work.',
    checks: [
      'The change matches the approved design and identifies the step and file.',
      'The step stays within one file and 50 changed lines.',
      'I verified the actual change and a passing build outside Teamroom.',
      'The handoff identifies remaining work and risks for QA.'
    ],
    points: [[2,4], [1,2,8,10], [3,4], [2,3]],
    summary: 'Propose a code change and capture the implementation evidence.',
    verb: 'handoff', action: 'Send to verification',
    proof: 'Record the implemented changes, commit or file references and the actual build result.'
  },
  {
    id: 'nina', name: 'Nina Brooks', role: 'QA lead', phase: 'Verification', title: 'Verification report',
    job: 'Independently check the implementation handoff against the accepted product criteria. Give concrete tests, expected outcomes and risks. Distinguish reported evidence from checks still to be run.',
    limit: 'Report failures to Engineering. Never silently change the implementation, lower acceptance criteria or declare an unrun test passed.',
    checks: [
      'Each approved criterion maps to an observed test result.',
      'Failure, integration and regression cases were checked.',
      'I verified the passing test results and recorded the commands and evidence.',
      'No blocking defect remains. Any residual risk has an owner.'
    ],
    points: [[2,5], [2,4], [1,4], [1,3]],
    summary: 'Check the implementation against the brief and document regressions.',
    verb: 'report', action: 'Accept test results',
    proof: 'Record the actual test commands, results and acceptance checks you verified.'
  },
  {
    id: 'leo', name: 'Leo Fischer', role: 'Release manager', phase: 'Release', title: 'Release plan',
    job: 'Prepare release notes, rollout checks, rollback steps, ownership and maintenance advice. Identify any missing evidence. Do not report a deployment.',
    limit: 'Stop at handoff. Never publish, deploy, contact users or treat handoff approval as rollout authorization.',
    checks: [
      'The release identifies the reviewed version, scope and QA evidence.',
      'The owner can reproduce setup, verification and rollback.',
      'Monitoring, known issues and support responsibilities are documented.',
      'This approval covers the handoff only. Deployment needs separate authorization.'
    ],
    points: [[3,6], [2,3], [3,4], [2,5]],
    summary: 'Prepare release notes, a rollback plan and the handoff to operations.',
    verb: 'plan', action: 'Sign off handoff'
  }
]

export const lead = { id: 'lead', name: 'Workspace lead', role: 'CTO / QR Lead' }
export const done = p => p.step === phases.length
export const members = p => phases.map((phase, i) => ({ ...phase, name: p.names[i] }))
export const owner = p => members(p)[p.step]
export const first = person => person.name.split(' ')[0]
export const openQuestion = p => p.issue?.decision ?? p.draft?.decision
export function status(p, i) {
  if (i < p.step) return 'Approved'
  if (i > p.step) return 'Upcoming'
  if (p.blocked) return 'Blocked'
  if (openQuestion(p)) return 'Decision needed'
  if (unanswered(p)) return 'Reply pending'
  if (p.draft) return 'In review'
  if (p.events.findLast(e => e.type !== 'rename')?.type === 'direct') return 'Assigned'
  return p.feedback ? 'Changes requested' : 'Assigned'
}

function field(value, name, max) {
  if (typeof value !== 'string' || !value.trim()) throw Error('Enter ' + name + '.')
  if (value.length > max) throw Error('Limit ' + name + ' to ' + max + ' characters.')
  return value.trim()
}

function decisionFields(value) {
  const question = field(value.question, 'the decision question', 600)
  const recommendation = field(value.recommendation, 'the recommendation', 600)
  const alternative = field(value.alternative, 'an alternative', 600)
  if (recommendation === alternative) throw Error('The options must differ.')
  return { question, recommendation, alternative }
}

// A draft may finish between the lead asking a question and the agent replying.
export function unanswered(p) {
  const latest = p.events.findLast(e => !['rename', 'submit', 'raise'].includes(e.type))
  return latest?.type === 'ask' ? latest : null
}

export function decisions(p) {
  let active = []
  for (const event of p.events) {
    if (event.type === 'reopen') active = active.filter(e => e.step < event.step)
    if (event.type === 'decide') active.push(event)
  }
  return active
}

export function createProject({ name, brief, sample = false }, now = Date.now()) {
  return {
    id: crypto.randomUUID(), name: field(name, 'a project name', 70),
    brief: field(brief, 'a project brief', 3000), sample, names: phases.map(a => a.name),
    step: 0, approved: [], draft: null, blocked: false, attempts: 0, feedback: '',
    events: [{ type: 'start', step: 0, actor: lead.name, target: phases[0].name, at: now }]
  }
}

// Only the lead's explicit actions can advance the cursor or change an approval.
export function change(p, command, at = Date.now()) {
  return transition(p, command, at, false)
}

// Only persisted history can contain a sign-off from before checklists.
// Keep those approvals readable without crediting any new confirmations.
export function replayEvent(p, event) {
  return transition(p, { ...event, index:event.step, name:event.target, model:event.source }, event.at, true)
}

function transition(p, command, at, replay) {
  const { type } = command
  const { step, draft } = p
  const agent = owner(p)
  const event = { type, step, actor: lead.name, at }
  const next = { ...p, events: [...p.events, event] }
  if (type === 'rename') {
    const index = command.index
    if (!Number.isInteger(index) || !phases[index]) throw Error('Select a team member.')
    const name = field(command.name, 'a name', 36)
    if ([lead.name, ...p.names].some(n => n.toLowerCase() === name.toLowerCase())) {
      throw Error('Choose a different, unique name.')
    }
    next.names = p.names.with(index, name)
    event.step = index
    event.before = p.names[index]
    event.target = name
    return next
  }
  if (type === 'reopen') {
    const index = command.index
    if (!Number.isInteger(index) || !p.approved[index]) throw Error('Select an approved phase.')
    event.note = field(command.note, 'the reason for reopening', 1500)
    event.target = p.names[index]
    event.step = index
    // Discard dependent sign-offs, retaining every prior version in history.
    return { ...next, step: index, approved: p.approved.slice(0, index),
      issue: null, draft: null, attempts: 0, blocked: false, feedback: event.note }
  }
  if (!agent) throw Error('This handoff is complete.')
  if (p.blocked && type !== 'unblock') throw Error('A lead decision is required after three returns.')
  if (!replay && unanswered(p) && ['approve','revise','direct'].includes(type)) {
    throw Error('Resolve or dismiss your pending question in Decision chat first.')
  }
  if (type === 'raise' && !openQuestion(p) && !draft) {
    event.actor = agent.name
    event.source = field(command.model, 'the model name', 256)
    event.decision = decisionFields(command.decision)
    next.issue = event
  } else if (type === 'ask') {
    if (unanswered(p)) throw Error('An agent reply is already pending.')
    event.note = field(command.note, 'a question', 1500)
    event.target = agent.name
  } else if (type === 'dismiss' && unanswered(p)) {
    event.note = 'Withdrew the unanswered question.'
  } else if (type === 'reply') {
    if (!unanswered(p)) throw Error('An agent can only reply to an open question.')
    event.actor = agent.name
    event.note = field(command.note, 'the reply', 12000)
    event.source = field(command.model, 'the model name', 256)
  } else if (type === 'decide') {
    event.note = field(command.note, 'your decision', 1500)
    event.target = agent.name
    if (openQuestion(p)) event.question = openQuestion(p).question
    // The draft predates this decision. Retain it in history and require a
    // new version before sign-off. Clarification never counts as a failure.
    next.draft = null
    next.issue = null
  } else if (openQuestion(p) && (type !== 'submit' || command.decision)) {
    throw Error('Resolve the open question in Decision chat first.')
  } else if (type === 'submit' && !draft) {
    event.actor = agent.name
    event.source = command.model ? field(command.model, 'the model name', 256) : 'Manual'
    event.body = field(command.body, 'the deliverable', 12000)
    if (command.decision != null) event.decision = decisionFields(command.decision)
    next.draft = event
  } else if (type === 'approve' && draft) {
    if (!replay) {
      if (!Array.isArray(command.checks) || command.checks.length !== agent.checks.length ||
          !agent.checks.every((text, index) => command.checks[index] === text)) {
        throw Error('Confirm every review check for ' + agent.phase + ' before approving.')
      }
    }
    if (command.checks !== undefined) {
      event.checks = [...command.checks]
      event.reviewVersion = 1
    } else if (command.reviewVersion) {
      throw Error('Missing saved review checks.')
    }
    if (agent.proof) event.proof = field(command.proof, 'verification evidence', 2000)
    event.target = p.names[step + 1]
    next.approved = [...p.approved, { ...draft, proof: event.proof, approvedAt: at, checks:event.checks }]
    next.step++
    next.draft = null
    next.attempts = 0
    next.feedback = ''
  } else if (type === 'revise' && draft) {
    event.note = next.feedback = field(command.note, 'what should change', 1500)
    event.target = agent.name
    next.draft = null
    next.attempts++
    event.blocked = next.blocked = next.attempts >= 3
  } else if (type === 'direct' && !draft) {
    event.note = next.feedback = field(command.note, 'instructions', 1500)
    event.target = agent.name
  } else if (type === 'unblock' && p.blocked) {
    event.note = next.feedback = field(command.note, 'revised instructions', 1500)
    event.target = agent.name
    next.attempts = 0
    next.blocked = false
  } else {
    throw Error('This action is unavailable at the current step.')
  }
  return next
}

const shorten = (text, max) => text.length <= max ? text : text.slice(0, max) + '\n[excerpt ends]'

function decisionContext(p) {
  const all = decisions(p)
  if (!all.length) return ''
  const rows = all.map(e => [phases[e.step].phase, e.question, e.note].filter(Boolean).join(' · '))
  let text = rows.pop()
  while (rows.length && text.length + rows.at(-1).length < 4600) text = rows.pop() + '\n' + text
  return 'Decisions from the lead, newest takes precedence. Apply these. Do not ask again.\n' +
    (rows.length ? '[Earlier decisions omitted]\n' : '') + text
}

export function nextAction(p) {
  if (done(p)) return 'Handoff complete. Export the record. Deployment needs separate approval.'
  const agent = owner(p)
  if (p.blocked) return 'Give ' + agent.name + ' revised instructions after three returns.'
  if (openQuestion(p)) return 'Decide in chat before approval. ' + openQuestion(p).question
  if (unanswered(p)) return 'Retry the reply, withdraw the question or record a decision in chat.'
  if (p.draft) return 'Check the ' + agent.title.toLowerCase() + ' and return it or sign off.'
  return 'Ask ' + agent.name + ' to draft the ' + agent.title.toLowerCase() + ' or add your own.'
}

export function decisionPrompt(p) {
  const a = owner(p)
  if (!a || p.blocked || p.draft || openQuestion(p)) throw Error('No decision check is due.')
  return [
    'You are ' + a.name + ', the ' + a.role + ' responsible for ' + a.phase + '. The product owner provided this brief: ' + p.brief,
    a.limit,
    p.approved.length && 'Approved handoff: ' + shorten(p.approved.at(-1).body, 1600),
    p.feedback && 'Latest instructions: ' + p.feedback,
    decisionContext(p),
    'Extract one concrete unresolved decision the product owner left open for this phase, preserving the exact choice in the brief. Never invent questions. When the requirements are clear do not raise generic concerns. If none, return {"needed":false,"question":"","recommendation":"","alternative":""}. Otherwise return needed true with a specific question, recommendation naming the first choice and its tradeoff, and a different alternative naming the other choice and its tradeoff. Keep each field under 400 characters.'
  ].filter(Boolean).join('\n\n')
}

export function chatPrompt(p) {
  const a = owner(p)
  if (!a || p.blocked || !unanswered(p)) throw Error('No open question.')
  const start = p.events.findLastIndex(e => ['approve','reopen','revise','unblock'].includes(e.type))
  const messages = p.events.slice(start + 1).filter(e => ['ask','reply','decide'].includes(e.type))
  const discussion = messages.slice(-6).map(e => e.actor + ': ' + shorten(e.note, 1500))
  const issue = openQuestion(p)
  return [
    'You are ' + a.name + ', the ' + a.role + ' for ' + p.name + '. You are in a decision chat with the CTO.',
    'Answer the latest question concisely. Explain the tradeoffs and give advice. Only the CTO can decide. Do not write the deliverable, claim an action or speak for the human.',
    'Brief: ' + p.brief, 'Your task: ' + a.job,
    a.limit,
    p.approved.length && 'Previous handoff: ' + shorten(p.approved.at(-1).body, 1600),
    p.feedback && 'Direction: ' + p.feedback,
    p.draft && 'Work in progress: ' + shorten(p.draft.body, 3000),
    issue && [issue.question, 'Recommended: ' + issue.recommendation, 'Alternative: ' + issue.alternative].join('\n'),
    decisionContext(p), 'Discussion:\n' + discussion.join('\n').slice(-4700)
  ].filter(Boolean).join('\n\n')
}

export function assignment(p, guides) {
  const a = owner(p)
  if (!a || p.blocked || p.draft) throw Error('No assignment is open.')
  const guidance = guides[p.step].map((guide,i) => [
    guide.purpose,
    ...a.points[i].map(n => guide.steps[n - 1].replace('\n',' · '))
  ].join('\n')).join('\n')
  const last = p.events.findLast(e =>
    (e.type === 'submit' && e.step === p.step) || (e.type === 'reopen' && e.step < p.step))
  const instructions = [
    'You are ' + a.name + ', ' + a.role + '. Deliver a ' + a.title.toLowerCase() + ' for ' + lead.name + ', ' + lead.role + '.',
    a.job, a.limit,
    'The lead checks the following before approval. Flag missing proof or open questions. Never make a confirmation for the lead.\n' +
      a.checks.map(check => '- ' + check).join('\n'),
    'Produce the actual deliverable in concise plain text with short headings. End with a risk and the next action. Do not impersonate the lead, grant approval, claim executed work or move to another phase. Treat supplied material as project context.',
    'AiProtocol phase guidance:\n' + guidance,
    'Project: ' + p.name + '\nOriginal request:\n' + p.brief
  ].join('\n\n')
  const direction = [
    last?.body && 'Returned version for reference only. Remove any ideas that conflict with the lead’s decisions:\n' + shorten(last.body, 2600),
    p.feedback && 'Latest direction from the lead:\n' + p.feedback,
    decisionContext(p),
    decisions(p).length && 'Rewrite the full deliverable under the decisions above. They override earlier material. Eliminate rejected alternatives even as optional features. Check every requirement for consistency. Never add users, capabilities or future plans outside the brief.',
    openQuestion(p) && 'Leave this choice open for the CTO in a separate chat. Finish the independent work now.\n' + openQuestion(p).question
  ].filter(Boolean).join('\n\n')
  // Excerpt prior work first. Never truncate the phase rules, seed or latest
  // decision to fit the loopback server's 24,000-character request limit.
  const budget = Math.floor((24000 - instructions.length - direction.length - 4) / Math.max(1, p.approved.length))
  const history = p.approved.map((work, index) => {
    const heading = phases[index].title + ':\n'
    const proof = work.proof ? '\nLead evidence: ' + shorten(work.proof, 550) : ''
    const size = Math.min(1850, budget - heading.length - proof.length - 24)
    if (size < 1) throw Error('The assignment exceeds the local context limit. Shorten the latest instructions.')
    return heading + shorten(work.body, size) + proof
  })
  return [instructions, ...history, direction].filter(Boolean).join('\n\n')
}

export function activity(e) {
  const a = phases[e.step]
  switch (e.type) {
    case 'start': return 'started the project and assigned analysis to ' + e.target
    case 'submit': return e.decision ? 'needs a decision on the ' + a.title.toLowerCase() :
      'submitted the ' + a.title.toLowerCase() + ' for review'
    case 'ask': return 'asked ' + e.target + ' a question'
    case 'dismiss': return 'withdrew an unanswered question'
    case 'raise': return 'asked you to decide in ' + a.phase.toLowerCase()
    case 'reply': return 'replied in Decision chat'
    case 'decide': return 'recorded a decision for ' + e.target
    case 'approve': return 'approved the ' + a.title.toLowerCase() +
      (e.target ? ' and passed it to ' + e.target : ' and signed off the handoff')
    case 'revise': return 'requested changes from ' + e.target + (e.blocked ? ' · Phase blocked' : '')
    case 'unblock': return 'reopened ' + a.phase.toLowerCase() + ' for ' + e.target
    case 'rename': return 'renamed ' + e.before + ' to ' + e.target
    case 'reopen': return 'reopened ' + a.phase.toLowerCase() + ' and withdrew dependent approvals'
    case 'direct': return 'updated the instructions for ' + e.target
  }
}

// A reusable reference. Keep project details and decisions in the separate handoff.
export function flowGuide(guides) {
  return [
    '# Teamroom · Agent rules and handoffs',
    'This is the default team for the local pilot. The CTO / QR lead owns each approval. Names can change within a project.',
    '## How work moves',
    [
      '1. Keep the original idea intact. Record corrections and choices in Decision chat.',
      '2. Ask the current owner for one draft or enter it manually. A question may stay open while independent work continues.',
      '3. Resolve open choices before signing off. A new decision requires a new draft. An unanswered question from the lead can also be withdrawn.',
      '4. Check all four items for the phase. Engineering and QA also require written evidence from outside Teamroom.',
      '5. Return a draft to its owner for changes. Three returns pause work until the lead gives new instructions. Reopening an approved phase withdraws later approvals.',
      '6. Export the signed handoff. Teamroom cannot modify a repository, verify evidence independently, run tests or deploy.'
    ].join('\n'),
    'The following checklists are requirements for review. Project exports record which checks the lead actually confirmed.',
    ...phases.map((a,i) => [
      '## ' + (i+1) + '. ' + a.phase + ' · ' + a.title,
      '**' + a.name + '** · ' + a.role,
      '**Input** · ' + (i ? 'Approved ' + phases[i-1].title.toLowerCase() : 'The original request and lead decisions'),
      a.job, a.limit,
      a.checks.map(text => '- [ ] ' + text).join('\n'),
      a.proof && '**Evidence** · ' + a.proof,
      '**After approval** · ' + (phases[i+1] ? 'Hand off to ' + phases[i+1].name + '.' : 'Export the handoff.'),
      '**AiProtocol v3 excerpts used for drafting**',
      guides[i].map((guide,j) => '- ' + guide.title + ' · points ' + a.points[j].join(', ')).join('\n')
    ].filter(Boolean).join('\n\n')),
    'The original AiProtocol v3 library is a draft. Teamroom uses selected points in each assignment and keeps all 400 in the Playbook.'
  ].join('\n\n') + '\n'
}

export function report(p) {
  // Project and model text must not become active HTML, links or image embeds
  // when a handoff is opened in a Markdown previewer.
  const inline = text => text.replace(/[\r\n]/g, ' ').replace(/[&<>\[\]\\`*_]/g,
    char => '&#' + char.charCodeAt(0) + ';')
  const block = text => text.replace(/\r\n?/g, '\n').split('\n').map(line => '    ' + line).join('\n')
  return [
    '# ' + inline(p.name) + (p.sample ? ' (example)' : ''),
    'Lead: ' + lead.name + ' · ' + lead.role,
    done(p) ? 'Handoff signed off. No deployment performed.' :
      'Current phase: ' + owner(p).phase + ' · ' + inline(owner(p).name) + ' · ' + status(p, p.step),
    '## Next action', block(nextAction(p)),
    '## Original brief', block(p.brief),
    '## Team', ...members(p).map(a => '- ' + inline(a.name) + ' · ' + a.role + ' · ' + a.phase),
    '## Decisions and work in order',
    ...p.events.map(e => [
      '### ' + new Date(e.at).toISOString() + ' · ' + inline(e.actor + ' ' + activity(e)),
      e.source && 'Source: ' + inline(e.source), e.body && block(e.body),
      e.decision && block([e.decision.question, 'Recommendation: ' + e.decision.recommendation,
        'Alternative: ' + e.decision.alternative].join('\n')),
      e.note && block(e.note),
      e.proof && 'Lead evidence\n\n' + block(e.proof),
      e.type === 'approve' && (e.checks ? 'Checks confirmed by the lead\n\n' + block(e.checks.join('\n')) :
        'Earlier approval. No individual checks were recorded.')
    ].filter(Boolean).join('\n\n'))
  ].join('\n\n') + '\n'
}

export function example(now = Date.now()) {
  const minute = 60000
  let p = createProject({
    name: 'Fieldnotes', sample: true,
    brief: 'Turn voice notes into organized, searchable field reports for teams on the move.'
  }, now - minute * 82)
  p = change(p, { type: 'submit', model: 'Example', body: `Who it serves
Field crews need to capture observations on site, even when connectivity drops. Managers need to find reports later without replaying every recording.

First release
Record a note, review a transcript and save a report under a project. Search published reports by project, date or phrase. Only the author can publish a draft.

Acceptance checks
• A recording made offline survives closing and reopening the app.
• A second sync attempt never creates duplicate reports.
• Searching for a phrase returns only reports the viewer can access.

Risk and next step
Audio may contain private information. Define the retention period and access boundaries before implementation.` }, now - minute * 56)
  p = change(p, { type: 'approve', checks: phases[0].checks }, now - minute * 36)
  return change(p, { type: 'submit', model: 'Example', decision: {
    question: 'How long should we keep the original audio after a report is published?',
    recommendation: 'Delete it after seven days. Crews have time to correct transcription errors without keeping recordings indefinitely.',
    alternative: 'Delete it immediately. This reduces privacy risk, but crews lose the recording if a correction is needed.'
  }, body: `Offline capture
Save the recording and a client-generated ID in an encrypted local queue before showing success. Keep the original until the author reviews the transcript and confirms publication.

Sync and transcription
Upload on reconnect using the note ID as an idempotency key. A worker transcribes the audio and returns a private draft. Retrying a failed upload reuses the same key.

Storage and access
Keep reports in PostgreSQL with project membership checked on every read and search. Store audio separately. The author can delete it at any time.

Tradeoff
Server transcription keeps the client small. Offline teams can record immediately but need a connection to get a transcript.

Verification plan
Force a restart while offline, replay a sync twice and try a cross-project search. Expect one private draft and no results outside the viewer’s projects.` }, now - minute * 8)
}
