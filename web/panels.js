import {esc,icon,avatar,mark,date,short,human,badge,btn,nav,tag,area,options,pick,check,submit,feedback,form,stackOptions,usageLink} from './forms.js'
const sections=[
  ['flow','Team flow','home'],['decisions','Decision chat','chat'],['code','Code & tests','code'],
  ['activity','Activity','queue'],['team','Team & access','team'],['library','Playbook','book'],['account','My account','account']
]
const roles={questions:'Agent questions',brief:'Product brief',design:'Architecture',engineering:'Engineering',qa:'Quality assurance',release:'Release handoff'}
const tasksAt={tests:2,code:2,repair:2,review:3,ci:3,engineering:3,qa:4,'qa-review':4,integrate:4,done:5}
const position=p=>({intake:0,brief:0,'brief-review':0,design:1,'design-review':1,initialize:2,release:5,'release-review':5,promote:5,done:6})[p.phase]??Math.min(...p.tasks.filter(t=>t.status!=='done').map(t=>tasksAt[t.status]),5)
export const userLabel=(m,id)=>m?.find(x=>x.id===id)?.label||'Previous member'
const who=(s,id)=>s.catalog.agents[id]?.name||({system:'System',checks:'Verification',github:'GitHub'})[id]||userLabel(s.current?.members,id)
const actor=(s,id)=>Object.hasOwn(s.catalog.agents,id)?avatar(id,'sm'):`<span class="initial">${esc(who(s,id)[0]?.toUpperCase())}</span>`
const languages=Object.fromEntries(stackOptions)
export const isLead=s=>s.current?.p.owner===s.account.id
const status=(name)=>badge(human(name),['complete','done','approved','sent'].includes(name)?'green':['blocked','returned','failed','held','repair'].includes(name)?'red':['queued','running','active'].includes(name)?'blue':'')
const gitLink=(url,label)=>/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+(?:\/[\w./-]*)?$/.test(url)?`<a href="${esc(url)}" rel="noopener noreferrer" target="_blank">${esc(label)} ↗</a>`:''
const heading=(label,extra='',tag='')=>`<div class="heading"><div>${tag?`<span class="kicker">${esc(tag)}</span>`:''}<h2>${esc(label)}</h2></div>${extra}</div>`
const none=(a,b='')=>`<div class="empty"><strong>${esc(a)}</strong><span>${esc(b)}</span></div>`
const branch=sha=>sha?`<code title="${esc(sha)}">${esc(short(sha))}</code>`:''
const taskList=p=>p.tasks.map(t=>[t.id,t.id+' · '+t.title])
const controls=s=>{
  if(!s.current||!isLead(s))return ''
  const p=s.current.p
  return `${p.active?btn(p.paused?'resume':'pause',p.paused?'Resume':'Pause',{ico:p.paused?'play':'pause'}):''}
    ${btn('invite','Invite',{ico:'plus',style:'primary'})}`
}
function sidebar(s){
  const p=s.current?.p
  const open=p?.questions.filter(q=>q.status==='open').length||0
  const count=s.current?.reviews.filter(r=>r.ready&&r.owner===s.account.id).length||0
  return `<aside class="side" id="navigation"><div class="side-top">${mark}${btn('menu','',{ico:'close',style:'mobile bare',title:'Close navigation'})}</div>
    <div class="switcher"><span class="kicker">Project</span>
    <div class="project-select">${icon('fold')}<select aria-label="Current project" id="project">${s.projects.length?options(s.projects.map(x=>[x.id,x.name]),p.id):'<option>No projects</option>'}</select>${icon('down')}</div>
    ${btn('new','New project',{ico:'plus',style:'small-link'})}</div>
    <nav>${sections.slice(0,6).map(([id,label,ic])=>{
      const n=id==='decisions'?open:id==='flow'?count:0
      return `<button data-do="go" data-value="${id}" ${id===s.page?'aria-current="page"':''} ${!p&&id!=='library'&&id!=='flow'?'disabled':''}>${icon(ic)}${label}${n?`<b>${n}</b>`:''}</button>`
    }).join('')}</nav>
    <div class="side-bottom"><div class="health"><i class="led ${s.stopped?'off':''}"></i>${s.stopped?'Workers stopped':'Local service online'}</div>
    <button data-do="go" data-value="account" class="user" ${s.page==='account'?'aria-current="page"':''}><span class="initial">${esc(s.account.label[0].toUpperCase())}</span><span><strong>${esc(s.account.label)}</strong><small>${s.account.admin?'Workspace admin':'Workspace member'}</small></span>${icon('settings')}</button></div>
    </aside><button aria-label="Close menu" data-do="menu" class="scrim"></button>`
}
function emptyFlow(s){
  return `<div class="welcome-panel"><div><span class="kicker">GET STARTED</span><h1>What do you want<br>to build?</h1>
    <p>Start with a problem. Maya will work out the requirements with you before the team designs a solution.</p>
    <div class="buttons">${btn('new','Create a project',{style:'primary',ico:'plus'})}${btn('join','Join a project')}</div>
    </div><div class="profile-grid">${s.catalog.order.map(id=>person(s,id)).join('')}</div></div>
    <div class="grid3">${[['01','Describe the idea','Name your user, expected result, essentials and constraints.'],['02','Bring in a partner','Assign questions and approvals. Choose an AI connection and a usage limit.'],['03','Review real work','Inspect commits and evidence at each gate. The lead signs off on the handoff.']].map(([n,a,b])=>`<article class="panel"><span class="count">${n}</span><h3>${a}</h3><p>${b}</p></article>`).join('')}</div>
    <section class="panel">${heading('Already have work?')}<p>Bring in a private browser export to keep its history and create a fresh intake, or choose an issue from a configured GitHub repository.</p>
    <div class="buttons">${btn('import','Import history',{ico:'upload'})}${s.github&&s.account.admin?btn('issue','Open a GitHub issue',{ico:'branch'}):''}</div></section>`
}
function person(s,key){
  const a=s.catalog.agents[key]
  return `<button class="person" data-do="role" data-value="${key}">${avatar(key)}<span><strong>${esc(a.name)}</strong><small>${esc(a.title)}</small></span></button>`
}
function pipeline(s,p){
  const stage=position(p)
  const currentJob=s.current.jobs.find(j=>j.status==='running')
  return `<ol class="pipeline">${s.catalog.order.map((key,i)=>{
    const a=s.catalog.agents[key]
    const active=currentJob?.agent===key||i===stage
    const done=i<stage
    const label=done?'Complete':active?p.paused?'Paused':s.stopped?'Stopped':p.stop?'Blocked':p.phase==='intake'?'Intake':p.questions.some(q=>q.status==='open')?'Decision':s.current.reviews.length?'Review':currentJob?'Working':'Up next':'Waiting'
    return `<li class="${done?'past':active?'now':''}"><button data-do="role" data-value="${key}">
      <span class="profile">${avatar(key)}<i>${done?icon('check'):i+1}</i></span><strong>${esc(a.name.split(' ')[0])}</strong>
      <small>${['Product','Design','Engineering','Code review','QA','Release'][i]}</small><span class="phase-label">${label}</span></button></li>`
  }).join('')}</ol>`
}
function nextAction(s){
  const {p,gaps,reviews,next,jobs,queue,remote}=s.current
  let title='',detail=next,button='',tone='blue'
  const current=jobs.find(j=>j.status==='running')||jobs.find(j=>j.status==='queued')
  const q=p.questions.find(q=>q.status==='open')
  const review=reviews.find(r=>r.ready)
  const blockedTask=p.tasks.find(t=>t.stop)
  if(s.stopped){
    title='Workspace stopped';detail='No new workers can start. An administrator can restart the queue.'
    button=nav('account','Workspace controls','settings','primary');tone='red'
  }else if(p.policy!==s.catalog.rulesRevision){
    title='The playbook changed';button=isLead(s)?btn('policy','Review policy',{style:'primary'}):''
  }else if(p.phase==='done'){
    title='Handoff approved';detail='Verified tree '+short(p.finished.tree)+'. The project is ready to try locally. Nothing was deployed.'
    button=nav('code','Open application','play','primary');tone='green'
  }else if(p.stop||blockedTask){
    title=blockedTask?'Review '+blockedTask.id:'Work needs attention'
    detail=(p.stop||blockedTask.stop).reason
    button=p.stop?.code==='membership'?btn('reopen','Reopen brief',{value:'brief'}):btn('unblock','Give direction',{style:'primary',value:p.stop?'':blockedTask.id})
    tone='red'
  }else if(p.paused){
    title=p.cancelled?'Run cancelled':'Work paused'
    detail=p.connection?'You can inspect existing results before resuming.':'Choose a project connection and resume when ready.'
    button=!p.connection?nav('team','Choose AI','settings','primary'):isLead(s)?btn('resume','Resume work',{ico:'play',style:'primary'}):''
  }else if(p.repository&&(!remote?.enabled||p.repository.reconcile)){
    title='Check the GitHub connection'
    detail=remote?.enabled?'Review the restored state before sending queued work.':'Synchronization is paused. The lead needs to confirm the repository and installation.'
    button=nav('activity','Inspect connection','branch','primary')
    tone='red'
  }else if(queue.length&&p.active&&!q){
    title=handoffReview(s)?'Review the handoff document in GitHub':'Waiting for GitHub'
    detail=queue[0].error||'Confirming shared work before the next step.'
    button=nav('activity','View sync','branch','primary')
  }else if(q){
    title='A decision for '+userLabel(s.current.members,p.routes.questions)
    detail=q.text;button=nav('decisions','Open decision','chat','primary')
  }else if(p.phase==='intake'){
    if(gaps.length){
      title='Complete the brief';button=btn('seed','Add details',{ico:'arrow',style:'primary'})
    }else if(!p.connection){
      title='Choose the project’s AI connection';detail='Use an installed local model or a connection explicitly shared with this project.'
      button=nav('team','Choose AI','settings','primary')
    }else if(p.repository?.purpose==='pilot'&&p.pilot?.state!=='approved'){
      title='Pilot on hold';detail='The lead must resolve the outstanding checks and approve this scope.'
      button=isLead(s)&&s.account.admin?btn('pilot','Review pilot',{ico:'check'}):''
    }else{
      title='Ready for Maya';detail='The project details are complete. Check the roles and usage limits before enabling work.'
      button=isLead(s)?btn('start','Enable automation',{style:'primary',ico:'play'}):''
    }
  }else if(review){
    title=s.catalog.gates[review.gate].name+' review'
    detail='Assigned to '+userLabel(s.current.members,review.owner)+' · Revision '+short(review.revision)+(p.repository?' · GitHub approval required':'')
    button=btn('review','View work',{style:'primary',ico:'arrow',value:reviews.indexOf(review)})
  }else if(current){
    title=who(s,current.agent)+(current.status==='running'?' is working':' is next')
    detail=current.error||human(current.kind)+(current.task?' for '+current.task:'')+' · Attempt '+Math.max(1,current.attempts)
    button=nav('activity','View activity','queue')
  }else{title='Next step';button=nav('activity','View activity','queue')}
  return `<div class="focus ${tone}"><span class="focus-icon">${icon(tone==='red'?'hand':tone==='green'?'check':review?'book':'arrow')}</span><div><strong>${esc(title)}</strong><p>${esc(detail)}</p></div>${button}</div>`
}
function activity(s,max=8){
  const titles={create:'Created the project',join:'Joined the project',approve:'Approved',start:'Enabled automation',message:'Posted a private message',advice:'Agent advice',ask:'Raised a decision',decide:'Recorded a decision',return:'Requested changes',initialize:'Prepared Git workspace',integrate:'Integrated verified work',connection:'Updated AI access',revoke:'Revoked access',promote:'Verified final handoff',seed:'Updated the brief',routes:'Assigned responsibilities'}
  return `<ol class="events">${s.current.history.slice(0,max).map(h=>`<li>${actor(s,h.actor)}<div><strong>${esc(who(s,h.actor))}</strong><span>${esc(titles[h.kind]||human(h.kind))} ${esc(h.data.gate||'')} ${esc(h.data.task||'')} ${branch(h.data.head)}</span></div><time>${esc(date(h.at))}</time></li>`).join('')}</ol>`
}
function tasks(s){
  const {p,reviews,remote}=s.current
  return `<section class="panel">${heading('Work items',badge(p.tasks.filter(t=>t.status==='done').length+' of '+p.tasks.length+' done'))}
  ${p.tasks.length?p.tasks.map(t=>{
    const index=reviews.findIndex(r=>r.task===t.id)
    const record=remote?.tasks?.[t.id]
    return `<div class="task"><div><strong><code>${t.id}</code> ${esc(t.title)}</strong><small>${t.depends.length?'After '+esc(t.depends.join(', '))+' · ':''}Requirements ${t.acceptance.map(n=>'R'+n).join(', ')} ${branch(t.head)} ${gitLink(record?.issue,'Issue')} ${gitLink(record?.url,'PR')}</small></div>${status(t.paused?'paused':t.stop?'blocked':t.status)}
    ${isLead(s)&&p.phase==='build'&&t.status!=='done'?btn(t.paused?'resume-task':'pause-task',t.paused?'Resume item':'Pause item',{value:t.id,style:'quiet'}):''}
    ${index>=0?btn('review','Review',{value:index}):btn('task','Details',{value:t.id,style:'quiet'})}</div>`
  }).join(''):none('No tasks yet','Theo’s design will include the work items and their dependencies.')}</section>`
}
export function intakeDetails(p){
  return `<p class="copy">${esc(p.original.idea)}</p><dl class="kv"><dt>Primary user</dt><dd>${esc(p.seed.user)||'Unspecified'}</dd><dt>Success</dt><dd>${esc(p.seed.goal)||'Unspecified'}</dd></dl>
  <h4>Essentials</h4><ol>${p.seed.must.map(i=>`<li>${esc(i)}</li>`).join('')}</ol><h4>Constraints</h4><ul>${p.seed.limits.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>
  <h4>Example</h4><p>${esc(p.seed.example)||'Unspecified'}</p>
  ${p.origin?`<details><summary>Source revision</summary><pre>${esc(JSON.stringify(p.origin,null,2))}</pre></details>`:''}`
}
function flow(s){
  const {p,history,remote}=s.current
  const lead=isLead(s)
  return `<div class="page-title"><div><div class="eyeline">${badge(languages[p.stack])} ${p.profile==='records'?badge('Saved list','blue'):''} ${badge(p.repository?'GitHub linked':'Local Git','green')} ${p.cycle>1?badge('Cycle '+p.cycle):''}</div><h1>${esc(p.name)}</h1></div>
    <div class="buttons">${btn('brief','View intake',{ico:'book'})}${lead&&p.phase==='intake'?btn('seed','Edit details'):''}</div></div>
    <section class="panel process">${heading('Team flow',badge(p.approvals.filter(a=>a.current).length+' approved'))}${pipeline(s,p)}${nextAction(s)}</section>
    <div class="columns"><div class="column">${tasks(s)}
    <section class="panel">${heading('Project record')}${[['brief','Product brief',p.brief],['design','Design & test plan',p.design],['release','Release packet',p.packet]].map(([key,title,item])=>`<div class="docrow"><div>${icon('book')}<strong>${title}</strong></div>
      ${item?btn('document','Read',{style:'quiet',value:key}):badge('Pending')}</div>`).join('')}
    ${p.archives.length?btn('archives','Previous cycles',{ico:'history',style:'quiet'}):''}</section></div>
    <div class="column"><section class="panel">${heading('Activity',nav('activity','View all'))}${activity(s,5)}</section>
    <section class="panel">${heading('Decision owners',nav('team','Team'))}
    <div class="kv"><span>Questions</span><strong>${esc(userLabel(s.current.members,p.routes.questions))}</strong><span>Release</span><strong>${esc(userLabel(s.current.members,p.routes.release))}</strong></div>
    ${nav('decisions','Decision chat','chat','quiet')}</section></div></div>`
}

export function designExamples(t){
  const rows=(name,values)=>values.map((item,i)=>`<div class="design-example">
    <strong>${name} ${i+1}</strong><small>Input</small><pre>${esc(JSON.stringify(item.input,null,2))}</pre>
    <small>Expected result</small><pre>${esc(JSON.stringify(item.expected,null,2))}</pre></div>`).join('')
  return `<section class="design-samples"><h3>${esc(t.id)} · ${esc(t.title)}</h3>
    <p>${esc(t.contract)}</p><p>${t.acceptance.map(n=>badge('R'+n,'blue')).join(' ')} ${t.depends.length?'After '+esc(t.depends.join(', ')):''}</p>
    <div class="example-grid">${rows('Unit',t.tests)}${rows('Independent QA',t.qa)}</div></section>`
}
export function proof(t){
  if(!t)return ''
  return `<h3>${esc(t.id)} · ${esc(t.title)}</h3><p>${esc(t.contract)}</p>
    <p>${t.acceptance.map(n=>badge('R'+n,'blue')).join(' ')} ${t.depends.length?'After '+esc(t.depends.join(', ')):''}</p>
    <div class="kv"><span>Allowed source</span><code>${esc(t.source)}</code><span>Test file</span><code>${esc(t.testFile)}</code>
    <span>Base</span>${branch(t.base)||'Pending'}<span>Head</span>${branch(t.head)||'Pending'}</div>
    <details><summary>Unit and independent examples</summary><pre>${esc(JSON.stringify({unit:t.tests,acceptance:t.qa},null,2))}</pre></details>
    ${t.baseline?`<small>Baseline · The placeholder failed as expected. This check does not count toward release.</small>`:''}
    ${Object.entries(t.evidence).map(([key,e])=>`<details><summary>${esc(human(key))} ${status(e.passed?'complete':'failed')} ${branch(e.sha)}</summary>
    <p>${esc(e.report)}</p>${e.review?`<p>${esc(e.review.finding)}</p>`:''}<pre>${esc(JSON.stringify(e,null,2))}</pre></details>`).join('')}
    ${t.history.map(r=>`<details><summary>Returned · ${branch(r.head)}</summary><p>${esc(r.reason)}</p><pre>${esc(JSON.stringify(r.evidence,null,2))}</pre></details>`).join('')}`
}
function decisions(s){
  const {p,members}=s.current
  const owner=p.routes.questions===s.account.id
  const open=p.questions.filter(q=>q.status==='open')
  const full=[...p.chat,...p.decisions].sort((a,b)=>b.at-a.at)
  return `<h1>Decision chat</h1><p class="intro">Discuss an option, request advice or ask ${esc(userLabel(members,p.routes.questions))} for a decision. Formal approvals happen in Team flow.</p>
    <div class="columns"><div class="column">
    ${open.map(q=>`<section class="panel choice">${heading(q.task||'Project decision',badge('Open','blue'),who(s,q.agent||q.actor))}
    <h3>${esc(q.text)}</h3>${q.options.length?`<ul>${q.options.map(o=>`<li>${esc(o)}</li>`).join('')}</ul>`:''}
    <p>${q.task?'Only this item and its dependants wait. Changing it repeats review.':'An answer that affects approved scope reopens the affected plan and invalidates dependent work.'}</p>
    ${owner?form('decide',`<input type="hidden" name="id" value="${q.id}">`+area('note','Decision and reason · part of the shared project record','','required rows="3" maxlength="2000"'),'Record decision','check'):''}
    ${q.actor===s.account.id?btn('withdraw','Withdraw request',{style:'quiet',value:q.id}):''}</section>`).join('')}
    <section class="panel">${heading('Conversation',badge('Project members','green'))}
    ${form('chat',pick('type','Message type',p.phase==='confirm-handoff'||p.phase==='done'?[['message','Private discussion']]:[['message','Private discussion'],['advice','Ask an agent for advice'],['ask','Request a decision']])+
      `<div class="pair">${pick('task','Affected work',[['','Whole project'],...taskList(p).filter(([k])=>p.tasks.find(t=>t.id===k).status!=='done')])}
      ${pick('agent','Agent for advice',s.catalog.order.map(k=>[k,s.catalog.agents[k].name]),'maya','disabled')}</div>`+
      area('note','Message','','required rows="3" maxlength="2000" placeholder="What needs to be decided?"')+
      '<small id="chat-note">Private discussion stays in this workspace and never signs off work.</small>','Send','send')}
    ${p.advice?`<p class="callout">Waiting for ${esc(who(s,p.advice.agent))}. ${btn('dismiss-advice','Cancel advice',{style:'quiet'})}</p>`:''}
    <div class="chat-feed">${full.length?full.map(e=>`<article>${actor(s,e.actor)}<div><div class="line"><strong>${esc(who(s,e.actor))}</strong> <small>${date(e.at)}</small> ${badge(e.answer?'Decision':e.reply?'Advice':e.agent?'Question for '+who(s,e.agent):'Discussion',e.answer?'green':'')}</div>
      ${e.question?`<h4>${esc(e.question)}</h4>`:''}<p class="copy">${esc(e.answer||e.note)}</p></div></article>`).join(''):none('No messages yet','Decisions and discussions will appear here.')}</div>
    </section></div>
    <div class="column"><section class="panel">${heading('Decision record',badge(String(p.decisions.length)))}
    ${p.decisions.length?p.decisions.slice().reverse().map(d=>`<details><summary>${esc(d.question)}</summary><p>${esc(d.answer)}</p><small>${esc(who(s,d.actor))} · ${date(d.at)}</small></details>`).join(''):none('No decisions recorded')}
    </section>${tasks(s)}</div></div>`
}
function code(s){
  const {p}=s.current
  const task=p.tasks.find(t=>t.id===s.task)||p.tasks[0]
  const file=s.file?.head&&s.file.task===task?.id&&s.file.head===task?.head?s.file:null
  return `<div class="page-title"><h1>Code & tests</h1>${p.finished?btn('bundle','Download Git bundle',{ico:'download',style:'primary'}):''}</div>
    ${p.finished&&p.profile==='records'?`<section class="panel">${heading('Saved list',btn('open-list','Open application',{style:'primary',ico:'play'}))}<p>Members can add and edit shared records here. Data stays in this local workspace and is separate from the Git bundle.</p></section>`:''}
    ${p.finished?`<div class="callout positive">Verified handoff ${branch(p.finished.head)} · Tree ${branch(p.finished.tree)}. Clone the bundle with <code>git clone teamroom-project.bundle my-project</code>. Review the modules, then run <code>node start.mjs</code> inside the new directory.</div>`:''}
    ${!task?none('Waiting for an approved design','Implementation branches will appear here.'):`<div class="columns code-cols"><div class="column">
    <section class="panel">${heading(p.finished?'Run application':'Feature preview',status(task.status))}
    ${pick('feature','Feature',taskList(p),task.id,'id="task-select"')}
    <p>${esc(task.contract)}</p>
    ${task.evidence.code?.passed?form('preview',area('input','Input · JSON',JSON.stringify(task.tests[0].input,null,2),'rows="4" required spellcheck="false" class="mono"')+
      '<small>Use synthetic inputs. Each preview runs in a fresh sandbox.</small>','Run feature','play',btn('test-data','Load example'))+
      '<div id="output" aria-live="polite"></div>':none('Preview will unlock when the code passes its checks.')}
    </section>
    <section class="panel">${heading('Git workspace',task.head?btn('files','Browse files',{ico:'fold'}):'')}
    ${task.head?`<p><code>${esc(task.branch)}</code> · ${branch(task.head)}</p>`:none('No commits yet')}
    ${file?pick('file','File',file.files.map(f=>[f,f]),file.path,'id="file-select"')+`<pre>${esc(file.contents)}</pre><details><summary>Changes from base</summary>${diff(file.diff)}</details>`:''}</section>
    </div><section class="panel">${heading('Verification')}${proof(task)}</section></div>`}`
}
export function diff(text){
  return `<pre class="diff">${text.split('\n').map(l=>`<span class="${l.startsWith('+')?'add':l.startsWith('-')?'del':''}">${esc(l)}</span>`).join('\n')}</pre>`
}
function handoffReview(s){
  const {p,remote}=s.current
  const record=remote?.reviews?.['project-handoff']
  return record&&record.revision===p.packet?.head&&remote.pulls.some(pr=>pr.number===record.number&&pr.status!=='merged')?record:null
}
function reviewInstructions(s,record,owner){
  const {remote}=s.current
  const login=remote?.mapped?.[owner]
  if(!record||!remote?.enabled)return '<p class="callout">Waiting for a confirmed GitHub revision. Check synchronization in Activity.</p>'
  const mine=s.account.id===owner
  return `<section class="callout github-sign">
    <strong>${gitLink(record.url,'Review PR #'+record.number)} · ${record.gate==='handoff'?'Handoff document':esc(roles[record.gate])}</strong>
    <small>Check the base and head before you approve.</small>
    <code>Base ${esc(record.baseSha)}<br>Head ${esc(record.sha)}</code>
    ${!login?'<p>The operator must map this reviewer to a verified GitHub account.</p>':`<p>${mine?'Sign in as':'Waiting for'} <strong>${esc(login)}</strong>${mine?'. Choose Approve in GitHub and include this line in the review body.':'.'}</p>
    ${mine?`<code>${esc(record.phrase)}</code>${btn('copy-review','Copy review line',{value:record.phrase})}`:''}`}
    ${record.gate==='handoff'?'<small>The release pull request follows after these documents merge.</small>':''}
  </section>`
}
export function syncPanel(s){
  const {p,remote,queue}=s.current
  const held=p.repository&&(!remote?.enabled||p.repository.reconcile||queue.some(x=>x.status==='held'))
  const handoff=handoffReview(s)
  return `<section class="panel">${heading('GitHub',p.repository?held?badge('On hold','red'):badge(queue.length?queue.length+' pending':remote.at?'Synced':'Linked',queue.length?'blue':'green'):badge('Local only'))}
  ${p.repository?`<p>${esc(p.repository.slug)} · ${p.repository.purpose==='pilot'?'Private pilot':'Synthetic trial'} · ${gitLink(remote?.url,'Root issue')}</p>
  ${remote?.milestone?.url?`<p>${gitLink(remote.milestone.url,'Delivery milestone')} · ${esc(remote.milestone.state)}</p>`:''}
  ${remote?.board?.url?`<p>${gitLink(remote.board.url,'Project board')}${remote.board.differences?.length?' · External edits preserved. Review the board.':''}</p>`:''}
  ${remote?.root?.title?`<p>${esc(remote.root.title)} · ${status(remote.root.state)} · ${date(remote.root.updated)}</p>`:''}
  ${remote?.root?.changed?'<p class="problem">The source issue changed. Resolve the change before the next delivery or approval.</p>':''}
  <p>Last confirmation ${date(remote?.at)}. ${esc(remote?.message)}</p>
  ${!remote?.enabled?'<p class="problem">The configured installation is unavailable. Queued changes stay here.</p>':''}
  ${handoff?reviewInstructions(s,handoff,p.routes.release):''}
  ${remote?.pulls?.map(pr=>`<div class="docrow remote-pr"><span>${gitLink(pr.url,pr.title)} ${branch(pr.sha)} ${gitLink(pr.checks?.url,'PR checks')} ${gitLink(pr.integration?.url,'Branch checks')}</span> ${status(pr.status)}</div>`).join('')||''}
  ${queue.map(x=>`<p>Revision ${x.revision} · ${status(x.status)} ${esc(x.error)}</p>`).join('')}
  ${isLead(s)&&remote?.enabled?btn('sync',p.repository.reconcile?'Confirm restored state and reconcile':'Reconcile now',{ico:'refresh'}):''}`:`<p>Branches, tests and commits stay on this computer. Connecting a project shares its project record with the configured repository.</p>
    ${s.github&&s.account.admin&&isLead(s)&&!p.active&&p.phase==='intake'?btn('bind','Link repository',{ico:'branch'}):'<small>Use an authorized GitHub App installation to enable synchronization.</small>'}`}</section>`
}
function duration(ms){
  if(ms==null)return 'Unavailable'
  const seconds=Math.max(0,Math.ceil(ms/1000))
  if(seconds<60)return seconds+' s'
  if(seconds<3600)return Math.floor(seconds/60)+' m '+seconds%60+' s'
  return Math.floor(seconds/3600)+' h '+Math.floor(seconds/60)%60+' m'
}
function operations(s){
  const {p,jobs,jobsByStatus,grants,stats}=s.current
  const total=key=>jobsByStatus.reduce((a,b)=>a+(b[key]||0),0)
  const count=k=>jobsByStatus.find(j=>j.status===k)?.amount||0
  const passed=count('complete'),returned=count('returned'),blocked=count('blocked')
  const grant=grants.find(g=>g.id===p.connection)
  const metric=(key,value,hint)=>`<div class="stat"><small>${key}</small><strong>${value}</strong><small>${hint}</small></div>`
  return `<div class="page-title"><h1>Activity</h1>${isLead(s)?btn('budget','Usage limits',{ico:'settings'}):''}</div>
  <section class="panel metrics">${metric('Agent calls',p.usage.calls+' / '+p.budget.calls,esc(grant?.model||'Not assigned'))}
    ${metric('Tokens reported',p.usage.tokens.toLocaleString(),p.usage.unreported+' unreported calls')}
    ${metric('Worker time',Math.ceil(p.usage.ms/1000)+' s','Limit '+p.budget.seconds+' s')}
    ${metric('Completed jobs',passed+' / '+(passed+returned+blocked),returned+' returned · '+blocked+' blocked')}</section>
  <section class="panel metrics">
    ${metric('Elapsed',duration(stats.elapsedMs),duration(stats.heldMs)+' with a pause, blocker or question')}
    ${metric('Oldest queued job',stats.ageMs==null?'Empty':duration(stats.ageMs),total('attempts')+' attempts')}
    ${metric('Job pass rate',stats.passRate==null?'Pending':stats.passRate+'%',stats.repairs+' repair jobs')}
    ${metric('Actions runtime',duration(stats.actionsMs),stats.actionsJobs+' verified jobs with durations')}
  </section>
  <div class="columns"><div class="column"><section class="panel">${heading('Job history',badge(total('attempts')+' attempts'))}
    <p>${grant?.type==='personal'?'Using ChatGPT plan · '+usageLink:'Local processing'} · Spend unavailable. No metered fallback.</p>
    ${jobs.length?jobs.map(j=>`<details><summary>${status(j.status)} ${esc(j.task)} ${esc(human(j.kind))} · ${esc(who(s,j.agent))}</summary>
      <p>Queued ${date(j.created)} · ${j.attempts} attempts · ${Math.max(0,Math.round(((j.started||j.finished||Date.now())-j.created)/1000))} s in queue</p>
      ${j.error?`<p class="problem">${esc(j.error)}</p>`:''}
      <pre>${esc(JSON.stringify(j.driver,null,2))}</pre></details>`).join(''):none('Waiting for work')}
    </section>${syncPanel(s)}</div>
    <div class="column"><section class="panel">${heading('Project history')}${activity(s,100)}</section>
    ${isLead(s)&&p.active?`<section class="panel"><h3>Stop project</h3><p>Cancels active attempts and preserves committed work. The owner can resume later.</p>${btn('cancel','Cancel run',{style:'danger'})}</section>`:''}</div></div>`
}

function team(s){
  const {p,members,grants}=s.current
  const lead=isLead(s),me=s.account.id
  const people=members.map(u=>[u.id,u.label+' · '+u.login])
  const list=Object.entries(roles).map(([key,label])=>lead?pick(key,label,people,p.routes[key]):`<div class="docrow">${esc(label)}<b>${esc(who(s,p.routes[key]))}</b></div>`).join('')
  return `<h1>Team & access</h1>
    <div class="columns"><div class="column"><section class="panel">${heading('People',lead?btn('invite','Invite',{ico:'plus'}):'')}
    ${members.map(u=>`<div class="member">${actor(s,u.id)}<div><strong>${esc(u.label)}</strong><small>${esc(u.login)} · ${p.owner===u.id?'Project lead':'Member'}</small></div>
      ${lead&&u.id!==me?btn('remove','Remove',{value:u.id,style:'quiet'}):''}</div>`).join('')}
    ${lead&&members.length>1?btn('transfer','Transfer project',{style:'quiet'}):''}</section>
    <section class="panel">${heading('AI connections',btn('grant','Add connection',{ico:'plus',style:'primary'}))}
    <p>Each person authorizes their own model for this project. The lead selects which grant runs jobs.</p>
    ${grants.length?grants.map(g=>`<div class="grant"><div><strong>${esc(g.model)}</strong> ${p.connection===g.id?badge('In use','green'):''}
    <small>${esc(who(s,g.uid))} · ${g.type==='personal'?'Using ChatGPT plan · '+usageLink:'Local Ollama'}</small></div>
    <div class="buttons">${lead&&g.id!==p.connection?btn('assign','Use',{value:g.id}):''}${lead||g.uid===me?btn('revoke','Revoke',{style:'quiet',value:g.id}):''}</div></div>`).join(''):none('No AI selected','An explicit grant is required before work begins.')}
    ${nav('account','Manage my accounts','account')}</section>
    ${syncPanel(s)}</div><div class="column">
    <section class="panel">${heading('Responsibilities')}<p>One person can cover several roles. A review remains tied to its original approver and revision.</p>
    ${lead?form('routes',list,'Save assignments','check'):list}</section>
    <section class="panel">${heading('Agent rules')}${s.catalog.order.map(k=>person(s,k)).join('')}</section>
    </div></div>`
}
function library(s){
  const c=s.catalog
  return `<div class="page-title"><h1>Playbook</h1>${btn('glossary','Glossary',{ico:'book'})}</div>
    <p class="intro">${c.guides.length} guides · ${c.coverage.length} topics · ${c.glossary.length} terms. The original protocol is preserved. Expanded procedures are drafts awaiting independent review.</p>
    <section class="panel">${heading('Role contracts',badge(c.policy))}<div class="profile-grid">${c.order.map(k=>person(s,k)).join('')}</div></section>
    <section class="panel">${heading('SDLC library')}${tag('search','Find a topic','','search','id="search" placeholder="Search the guides and topics"')}
    <div id="guides">${c.guides.map(g=>`<button class="guide" data-do="guide" data-value="${g.id}"><span class="count">${g.id}</span>
      <span><strong>${esc(g.name)}</strong><small>${esc(g.purpose)}</small></span>${badge('20 topics')}${icon('right')}</button>`).join('')}</div>
    <p id="no-results" hidden>No matching guide.</p></section>`
}
function account(s){
  const a=s.account
  return `<h1>My account</h1><div class="columns"><div class="column">
    <section class="panel">${heading(a.label,badge(a.admin?'Admin':'Member'))}<p>${esc(a.login)}</p>
    <div class="buttons">${btn('join','Join with a code',{ico:'plus'})}${btn('logout','Sign out')}${btn('lock','End all my sessions',{style:'quiet'})}</div>
    <hr><h3>Google login</h3>${a.google?badge('Linked','green'):s.about.google?btn('google-link','Connect Google'):'<p>Google login needs local OAuth configuration. You can sign in with your passphrase.</p>'}
    </section>
    <section class="panel">${heading('Personal AI')}
    <p>Eligible requests can use your ChatGPT plan. Review credit limits first. Teamroom does not use an API key or switch accounts if a limit is reached.</p>
    ${s.plans.map((r,i)=>`<div class="grant"><div><strong>${esc(r.label)} · ${i+1}</strong><small>${r.connected?'Connected for this server session':'Sign-in required'}</small></div>
      ${r.connected?btn('disconnect','Disconnect',{value:r.key}):btn('plan','Reconnect',{value:r.key})}</div>`).join('')}
    <div class="buttons">${btn('plan','Continue with ChatGPT')}${usageLink}</div>
    <small>Plan access and project grants are separate. Provider tokens stay in memory until disconnect or server restart. To use local Ollama, choose Add connection in Team & access.</small></section>
    ${a.admin?`<section class="panel">${heading('Workspace controls',badge(s.stopped?'Stopped':'Running',s.stopped?'red':'green'))}
    <div class="buttons">${btn('readiness','Check setup',{ico:'check'})}${btn('board','Implementation board',{ico:'queue'})}${btn('pilot','Pilot readiness',{ico:'check'})}</div>
    <p>Halting stops active jobs and blocks the entire queue. You can still sign in and inspect saved work.</p>
    ${btn('halt',s.stopped?'Restart workers':'Stop all workers',{style:s.stopped?'primary':'danger',ico:s.stopped?'play':'hand'})}</section>`:''}</div>
    <div class="column"><section class="panel">${heading('Private archives',btn('import','Import',{ico:'upload'}))}
    <p>From the original workspace, choose Deliverables → Save private history. Use Save my marks for plan notes. Preview each file before importing.</p>
    ${s.archives.length?s.archives.map((a,i)=>`<button class="guide" data-do="archive" data-value="${i}"><span><strong>${esc(a.name)}</strong><small>${esc(a.kind)} · ${esc(a.origin)} · ${short(a.revision)}</small></span>${icon('right')}</button>`).join(''):none('No imports yet')}
    </section><section class="panel">${heading('Project list',btn('new','New',{ico:'plus'}))}
      ${s.projects.map(p=>`<button class="guide" data-do="select" data-value="${p.id}"><span><strong>${esc(p.name)}</strong><small>${esc(p.next)}</small></span>${icon('right')}</button>`).join('')}
      ${s.github&&a.admin?btn('issue','Start from a GitHub issue',{ico:'branch'}):''}</section></div></div>`
}
export function page(s){
  const p=s.current?.p
  const selected=sections.find(([key])=>key===s.page)||sections[0]
  const screens={flow,team,decisions,activity:operations,library,code,account}
  const render=!p&&!['account','library'].includes(s.page)?emptyFlow:screens[selected[0]]
  return `${sidebar(s)}<div class="body">
    <header class="bar">${btn('menu','',{ico:'menu',style:'mobile bare',title:'Open navigation'})}
      <div class="crumb"><span>Workspace</span>${icon('right')}<strong>${esc(selected[1])}</strong></div>
      <div class="buttons">${btn('refresh','',{style:'bare',ico:'refresh',title:'Refresh workspace'})}${p&&s.page!=='account'?controls(s):''}</div>
    </header>
    <main id="content" tabindex="-1">${s.warning?`<p class="problem">${esc(s.warning)}</p>`:''}
      ${s.stopped&&s.page!=='account'?`<div class="callout">Workspace stopped. ${nav('account','View controls')}</div>`:''}
      ${render(s)}
    </main></div>`
}

function guideReview(s,r,mine){
  const topics=s.catalog?.coverage?.filter(t=>t.gate===r.gate)||[]
  if(!topics.length)return ''
  const groups=[...new Set(topics.map(t=>t.guide))]
  return `<details class="review-topics"><summary>Playbook · ${topics.length} topics across ${groups.length} guides</summary>
    <p>Check the relevant points for this revision. Record any exclusions from human review. Automated checks stay required.</p>
    ${groups.map(group=>`<details><summary>${esc(group)}</summary>
      ${topics.filter(t=>t.guide===group).map(t=>`<div class="topic-rule"><strong>${t.id} · ${esc(t.title)}</strong> ${badge(t.mode)}
        <p>${esc(t.rule)}</p><small>${t.test?esc(t.test):'Review check '+t.check} · ${esc(t.evidence)}</small></div>`).join('')}</details>`).join('')}
    ${mine?area('exceptions','Topic exclusions and reasons · optional','','rows="2" maxlength="3200" placeholder="One per line. Start with a topic ID, a space and the reason."'):''}
    <small>Policy ${esc(short(s.current.p.policy))}</small>
  </details>`
}
export function approval(s,index,file){
  const {p,members,reviews,remote,queue}=s.current
  const r=reviews[index]
  const t=p.tasks.find(x=>x.id===r.task)
  const mine=r.owner===s.account.id
  const doc=r.gate==='release'?p.packet:p[r.gate]
  const candidate=remote?.reviews?.[(r.task||'project')+'-'+r.gate]
  const record=candidate?.revision===r.revision?candidate:null
  const canVerify=!p.repository||(remote?.enabled&&!p.repository.reconcile&&record&&remote.mapped?.[r.owner])
  const candidateBranch=t?.branch||(r.gate==='release'?p.packet?.branch:null)
  const verify=t?(p.stack==='python'?'python3 -I -B -S verify.py ':'node verify.mjs ')+t.source+' '+(r.gate==='qa'?t.testFile.replace('tests/','acceptance/'):t.testFile):''
  const body=`<div class="eyeline">${badge('Review '+r.phase+' of 5','blue')}${branch(r.revision)} ${badge(userLabel(members,r.owner))}</div>
    ${doc?`<div class="copy document">${esc(doc.body)}</div>`:''}
    ${r.gate==='design'?`<h3>Check the proposed results</h3>
      <p>Compare the exact inputs and outputs with the brief, including spaces, punctuation and empty values. Return any incorrect examples before coding.</p>
      ${p.tasks.map(designExamples).join('')}`:''}
    ${t?proof(t):''}
    ${file?`<details open><summary>Candidate diff</summary>${diff(file.diff)}</details>`:''}
    ${candidateBranch&&r.ready&&(mine||isLead(s))?`<details class="reproduce">
      <summary>Reproduce this revision</summary>
      <p>This bundle contains the candidate branch and its history. Inspect the code in a disposable environment before running it. Confirm the revision matches the one below.</p>
      ${btn('candidate','Download candidate',{ico:'download'})}
      <pre>git clone -b ${esc(candidateBranch)} review-candidate.bundle review
cd review
git rev-parse HEAD
# ${esc(r.revision)}
${esc(verify||'# Follow each verification step in README.md.')}</pre>
    </details>`:''}
    ${p.repository?reviewInstructions(s,record,r.owner):''}`
  return body+(mine?`<form data-form="review"><input type="hidden" name="index" value="${index}">
    ${guideReview(s,r,mine)}
    <h3>Required checks</h3>${r.checks.map((label,i)=>check('c'+i,label,'')).join('')}
    ${area('note','Review rationale or requested changes','','required maxlength="1600" rows="3"')}
    ${feedback}<footer><button type="submit" name="choice" value="return" class="danger">Request changes</button>
    <button name="choice" type="submit" value="approve" class="primary" ${!r.ready||queue.length||s.stopped||!canVerify?'disabled':''}>${p.repository?'Verify approval':r.gate==='release'?'Approve handoff':'Approve revision'}</button></footer>
  </form>`:`${guideReview(s,r,mine)}<p class="callout">Waiting for ${esc(userLabel(members,r.owner))} to review this revision.</p>`)
}

export function boardPanel(b){
  if(!b)return none('No local board snapshot','An operator can run npm run board -- owner/repository numeric-id to import the reviewed issue list on this computer.')
  const count=b.work.filter(i=>i.state==='closed').length
  const tested=b.work.filter(i=>i.evidence?.[0]==='Tested').length
  const groups=[...new Set(b.work.map(i=>i.milestone))]
  return `<p>${esc(b.slug)} · Updated ${date(b.at)}</p>
    <div class="eyeline">${badge(b.work.length+' packages','blue')} ${badge(count+(count===1?' issue closed':' issues closed'))} ${badge(tested+' tested','green')}</div>
    <p>Issue state comes from the last GitHub snapshot. Test coverage and human sign-off are tracked separately.</p>
    <div class="board-filters">${tag('board-search','Find a package','','search','placeholder="Look up a role, issue or task"')}
    ${pick('board-filter','Evidence',[['','All evidence'],...['Tested','Access needed','Live trial','Human review'].map(v=>[v,v])])}</div>
    <small id="board-count" aria-live="polite">${b.work.length} packages</small>
    ${groups.map(group=>`<section class="board-group"><h3>${esc(group)}</h3>${b.work.filter(x=>x.milestone===group).map(row=>{
      const [status,summary,file]=row.evidence||['Human review','Review evidence.','']
      return `<details data-evidence="${esc(status)}"><summary>
        <span><strong>${esc(row.id)} · ${esc(row.summary)}</strong><small>${esc(row.role)} · #${row.number} · ${esc(row.state)}</small></span>
        ${badge(status,status==='Tested'?'green':status==='Access needed'?'red':'blue')}</summary>
        <p>${esc(summary)}</p><small>Acceptance evidence</small><p>${esc(row.acceptance)}</p>
        <p>${row.pending.length?'Open prerequisites · '+esc(row.pending.join(', ')):'No open prerequisites'} · ${esc(row.fields.Decision)}</p>
        <div class="buttons">${gitLink(row.url,'Issue #'+row.number)} ${file?gitLink('https://github.com/'+b.slug+'/blob/main/tests/'+file+'.test.mjs','Test coverage'):''}</div>
      </details>`
    }).join('')}</section>`).join('')}`
}

export function pilotPanel(report){
  const label=report.approved?'Approved scope':'Pilot on hold'
  const blocks=report.blockedBy.map(reason=>'<li>'+esc(reason)+'</li>').join('')
  const reference=report.trials.map(t=>`<li><a href="https://github.com/${esc(t.slug)}/pull/${esc(t.pr)}" target="_blank" rel="noreferrer">${esc(t.slug)} #${esc(t.pr)}</a> · ${short(t.merge)}</li>`).join('')
  const approvals=report.checks.map((x,i)=>check('confirmed-'+i,x)).join('')
  const notes=report.prior.slice().reverse().map(x=>`<details><summary>${esc(x.state)} · ${date(x.at)}</summary><p>${esc(x.note)}</p>
    <small>Scope ${short(x.scope)} · ${x.trials.length} private runs · ${x.blockedBy.length} blockers</small></details>`).join('')
  const formNote=area('note','Decision, evidence and retest instructions','','rows="3" maxlength="1600" required')
  return `<div class="docrow"><strong>${esc(report.name||'Workspace readiness')}</strong>${badge(label,report.approved?'green':'red')}</div>
    <p>Use synthetic examples for practice. A formal pilot needs a separate private project and explicit approval. A pilot decision never starts a job or authorizes deployment.</p>
    <h3>Private trial evidence</h3><p>${report.trials.length} verified handoffs · ${report.people} personal plan users</p>
    ${reference?'<ul>'+reference+'</ul>':''}
    ${blocks?'<h3>What still needs work</h3><ul>'+blocks+'</ul>':''}
    ${notes?'<h3>Prior decisions</h3>'+notes:''}
    ${report.canDecide?form('pilot-hold',formNote,'Keep pilot on hold','hand'):''}
    <h3>Lead review</h3>
    ${report.canDecide&&!blocks&&!report.approved?form('pilot-approve',approvals+formNote+
      check('confirm','I approve a pilot for this exact intake, repository and team. Further work still needs explicit activation.'),'Approve pilot scope','check'):
      '<ul>'+report.checks.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'}
    <small>Only the workspace lead can record a decision on a new private intake. Recording a hold blocks activation of that intake.</small>`
}
