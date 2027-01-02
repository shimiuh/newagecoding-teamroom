import {esc,icon,avatar,date,badge,btn,tag,area,pick,check,feedback,form,entry,intakeForm,pilotSample,taskSample,stackOptions,profileOptions,usageLink,short,human} from './forms.js'
import {planView,mountPlan} from './archive.js'
import {page,approval,intakeDetails,proof,userLabel,boardPanel,pilotPanel} from './panels.js'

const $=query=>document.querySelector(query)
const root=$('#room'),dialog=$('dialog')
let pilot
let serial=0,working=false,polling=false,draft=false,timer,imported,grantAccounts=[],archiveData,openReview,joinCode=''
const storeKey='teamroom.session'
const hash=new URLSearchParams(location.hash.slice(1))
let invite=hash.get('invite')||''
const callback=hash.get('callback')
if(callback||invite)history.replaceState(null,'','/')
const s={token:sessionStorage.getItem(storeKey),page:'flow',mode:invite?'register':'login',catalog:null,file:null,task:null}
const notify=(message,error=false)=>{
  clearTimeout(timer)
  const n=$('#notice')
  n.textContent=message
  n.className=error?'problem':''
  n.hidden=false
  timer=setTimeout(()=>{n.hidden=true},error?8000:3800)
}
function error(e){
  const message=e.message||'Something went wrong. Please try again.'
  const target=dialog.open?dialog.querySelector('.problem'):document.activeElement?.closest('form')?.querySelector('.problem')||(!s.account&&root.querySelector('.problem'))
  if(target){target.textContent=message;target.hidden=false;target.scrollIntoView({block:'nearest'})}
  else notify(message,true)
}
function reset(){
  sessionStorage.removeItem(storeKey)
  s.token=s.account=s.current=s.fingerprint=s.catalog=s.file=s.task=null
  s.projects=[];s.archives=[];s.plans=[];s.mode='login';s.page='flow'
  imported=archiveData=openReview=null;grantAccounts=[];draft=false;serial++
  if(dialog.open)dialog.close()
  if(s.about)render()
}
async function call(name,body={},anonymous=false){
  const headers={'Content-Type':'application/json','X-Teamroom':'workspace'}
  if(s.token&&!anonymous)headers.Authorization='Bearer '+s.token
  let r
  try{r=await fetch('/api/'+name,{method:'POST',headers,body:JSON.stringify(body),cache:'no-store'})}
  catch{throw Error('Cannot reach the local service. Open Start Workspace.command and try again.')}
  if(['bundle','candidate'].includes(name)&&r.ok)return r.blob()
  const result=await r.json()
  if(!r.ok){
    if(r.status===401&&s.token&&!anonymous)reset()
    throw Object.assign(Error(result.error||'Request failed.'),{code:result.code})
  }
  return result
}
const current=()=>s.current?.p
const project=(name,data={})=>call(name,{id:current()?.id,rev:current()?.rev,...data})
async function act(action){
  const prior=current()
  const key=crypto.randomUUID()
  try{return await project('command',{action,key})}
  catch(e){
    if(e.code!=='stale'||!['message','ask'].includes(action.type))throw e
    // A new chat reply can arrive as someone types. Only repeat a new message
    // across chat-only events, never rebase a decision or a formal approval.
    const latest=await call('state',{id:prior.id})
    const {p,history}=latest.current
    const newer=history.filter(h=>h.rev>prior.rev)
    if(p.run!==prior.run||p.rev-prior.rev!==newer.length||newer.some(h=>!['message','usage','advice'].includes(h.kind)))throw e
    return call('command',{id:prior.id,rev:p.rev,action,key})
  }
}
const choice=(q,def='')=>q?.value||def
function render(){
  document.body.classList.remove('drawer')
  root.innerHTML=s.account?page(s):entry(s.about,invite,s.mode)
  document.title=(s.account?current()?.name||'Workspace':'Sign in')+' · Teamroom'
}
function modal(title,html,large=false){
  dialog.className=large?'wide':''
  dialog.innerHTML=`<header><h2 id="dialog-title">${esc(title)}</h2>${btn('close','',{ico:'close',style:'bare',title:'Close dialog'})}</header><div class="dialog-content">${html}${html.includes('role="alert"')?'':feedback}</div>`
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
  const focus=[...dialog.querySelectorAll('input:not([type="hidden"]):not([type="checkbox"]), textarea, select')].find(el=>el.getClientRects().length>0)
  if(focus)focus.focus({preventScroll:true})
  else dialog.querySelector('button')?.focus()
}
dialog.addEventListener('close',()=>{dialog.replaceChildren();imported=archiveData=openReview=null;grantAccounts=[]})
dialog.addEventListener('input',event=>{
  if(!event.target.name?.startsWith('board-'))return
  const term=dialog.querySelector('[name="board-search"]').value.trim().toLowerCase()
  const status=dialog.querySelector('[name="board-filter"]').value
  let total=0
  for(const group of dialog.querySelectorAll('.board-group')){
    let count=0
    for(const row of group.querySelectorAll('details')){
      row.hidden=Boolean((status&&row.dataset.evidence!==status)||(term&&!row.textContent.toLowerCase().includes(term)))
      if(!row.hidden)count++
    }
    group.hidden=count===0
    total+=count
  }
  $('#board-count').textContent=total+' '+(total===1?'package':'packages')
})
function move(page){
  s.page=page
  if(dialog.open)dialog.close()
  draft=false;serial++
  render()
  $('#content').focus({preventScroll:true})
  window.scrollTo(0,0)
}
async function load(id=current()?.id,background=false){
  const n=++serial
  const data=await call('state',{id,fingerprint:background?s.fingerprint:null})
  if(data.same||n!==serial||background&&(draft||working||dialog.open||document.body.classList.contains('drawer')||document.activeElement?.matches('input,textarea,select')))return
  const selected=data.current?.p.id
  if(selected!==current()?.id){s.task=null;s.file=null}
  Object.assign(s,data)
  if(selected)sessionStorage.setItem('selected',selected)
  const saved=background?[...root.querySelectorAll('details[open]')].map(d=>d.querySelector('summary')?.textContent):[]
  render()
  if(saved.length)for(const d of root.querySelectorAll('details'))if(saved.includes(d.querySelector('summary')?.textContent))d.open=true
}
async function refresh(id=current()?.id){
  draft=false
  if(dialog.open)dialog.close()
  try{await load(id)}catch(e){
    if(id&&e.message==='Item unavailable.'){s.current=null;s.page='flow';await load(null)}
    else throw e
  }
}
async function authorized(data){
  if(data?.token){
    s.token=data.token
    sessionStorage.setItem(storeKey,s.token)
    invite=''
  }
  s.catalog=await call('catalog')
  await refresh(sessionStorage.getItem('selected'))
  if(invite){joinCode=invite;invite='';showJoin()}
}
async function startAuth(purpose,data={}){
  const start=await call('oauth-start',{purpose,...data})
  sessionStorage.setItem('authorization',JSON.stringify({state:start.state,proof:start.proof}))
  location.assign(start.url)
}
async function open(){
  s.about=await call('about',{},true)
  if(callback){
    const proof=JSON.parse(sessionStorage.getItem('authorization')||'null')
    sessionStorage.removeItem('authorization')
    try{
      if(!proof||proof.state!==callback)throw Error('Return to the tab where you started sign-in.')
      const result=await call('oauth-finish',proof)
      if(result.token)return authorized(result)
      s.page='account'
      await authorized()
      if(result.plan?.first)modal('Your ChatGPT plan',`<p>Eligible requests from this app use your ChatGPT plan. Review limits and disable paid credit use before sharing a project connection.</p><p>${usageLink}</p>${btn('close','Continue',{style:'primary'})}`)
      else notify('Account connected.')
      return
    }catch(e){notify(e.message,true)}
  }
  if(s.token)try{await authorized();return}catch(e){if(s.token)throw e}
  if(s.about.setup)s.mode='register'
  render()
}
function showJoin(){
  modal('Join a project',form('join',tag('code','One-time invitation',joinCode,'password','required autocomplete="off"'),'Join project','arrow'))
  joinCode=''
}
function confirm(title,k,description,button,value='',extra=''){
  modal(title,form('confirm',`<p>${esc(description)}</p>${extra}<input name="action" type="hidden" value="${esc(k)}"><input name="value" type="hidden" value="${esc(value)}">`,button,'',btn('close','Cancel')))
}
async function grant(){
  grantAccounts=[['','Local Ollama'],...s.plans.filter(r=>r.connected).map(r=>[r.key,'ChatGPT · '+r.label])]
  modal('Share a connection',form('grant',`<p>Only this project can use this grant. The project lead can assign it to the team. You can revoke it at any time.</p>
    ${pick('registration','Provider',grantAccounts,'','id="provider"')}<div id="models" aria-live="polite"></div>${check('consent','Allow this project to use this connection for its agents.') }`,'Authorize connection','check'))
  await modelList('')
}
async function modelList(key){
  const box=$('#models')
  const submit=dialog.querySelector('button[type="submit"]')
  submit.disabled=true
  box.textContent='Checking available models…'
  try{
    const {models}=await call('models',{registration:key})
    if(!box.isConnected||$('#provider').value!==key)return
    if(!models.length)throw Error(key?'No eligible models were returned.':'No local models found. Install a model in Ollama and try again.')
    box.innerHTML=pick('model','Model',models.map(m=>[m.model,m.display]))+(key?`<p>Using ChatGPT plan · ${usageLink}</p>${check('includedOnly','I verified that paid credits and overages are disabled for this app.') }`:'')
    submit.disabled=false
  }catch(e){if(box.isConnected&&$('#provider').value===key)box.textContent=e.message}
}
async function openArchive(index){
  const ref=s.archives[index]
  const a=await call('archive',{ref})
  archiveData={ref,a}
  if(a.kind==='plan'){
    modal(ref.name,planView(a),true)
    archiveData.update=mountPlan(dialog,a)
    return
  }
  const copy=a.kind==='browser'?`<p>${esc(a.brief)}</p><p>${a.events.length} original events · ${a.approvals} archived approvals</p>`:
    '<p>Your original marks are private. They do not change the source plan.</p>'
  modal(ref.name,copy+(a.kind==='browser'?form('from-archive',pick('stack','Language',stackOptions)+'<small>Starts a separate project with no approvals or AI grants.</small>','Create intake'):'')+
    `<details><summary>Original archive</summary><pre>${esc(JSON.stringify(a,null,2))}</pre></details>`,true)
}
const agentHelp=a=>`<div class="person">${avatar(a.id)}<div><h3>${esc(a.name)}</h3><small>${esc(a.title)}</small></div></div>
 <h4>Assignment</h4><p>${esc(a.job)}</p><h4>Limits</h4><p>${esc(a.limit)}</p>
 <h4>Checks</h4><ul>${a.checks.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`
async function guide(id){
  const g=await call('guide',{key:id})
  const q=$('#search')?.value.trim().toLowerCase()||''
  modal(g.id+' · '+g.name,`<p>${esc(g.purpose)}</p>${g.points.map(t=>{
    const item=s.catalog.coverage.find(r=>r.id===t.id)
    const match=q&&[t.id,t.title,t.rule].join(' ').toLowerCase().includes(q)
    return `<details ${match?'open':''}><summary>${t.id} · ${esc(t.title)}</summary>
      <p>${esc(t.rule)}</p>${badge(item.mode)} ${badge(s.catalog.agents[item.agent].name)}
      <p>Evidence · ${esc(item.evidence)}</p><small>${esc(item.trigger)} · Check ${item.check} · ${esc(item.test||item.control)}</small>
      <p>${esc(item.exception)}</p>${t.draft?`<h4>Draft procedure · for review</h4><div class="copy">${esc(t.draft)}</div>`:''}</details>`
  }).join('')}`,true)
}
function saveBlob(blob,name){
  const link=document.createElement('a')
  link.href=URL.createObjectURL(blob)
  link.download=name
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
async function files(path){
  const task=s.task||current().tasks[0].id
  const file=await project('files',{task,path})
  s.file={...file,task}
  render()
}

async function action(what,value){
  const p=current()
  switch(what){
    case 'menu':{
      const visible=document.body.classList.toggle('drawer')
      document.querySelector(visible?'#navigation [data-do="menu"]':'.bar [data-do="menu"]')?.focus()
      return
    }
    case 'close': dialog.close();return
    case 'go': return move(value)
    case 'refresh':return refresh()
    case 'logout':case 'lock':await call(what);reset();return
    case 'register':case 'login':s.mode=what;render();return
    case 'google':{
      const data=Object.fromEntries(new FormData(root.querySelector('form')))
      if(s.mode==='register'&&(!data.login||!data.label||!data.invite))throw Error('Enter your invitation, display name and username first.')
      return startAuth(s.mode==='register'?'google-register':'google-login',s.mode==='register'?{login:data.login,label:data.label,invite:data.invite}:{})
    }
    case 'google-link':return startAuth('google-link')
    case 'plan':return startAuth('plan',{registration:value||undefined})
    case 'disconnect':return confirm('Disconnect this plan?',what,'Projects using this registration will pause and their grants will be revoked.','Disconnect',value)
    case 'new':case 'sample':case 'task-sample':case 'seed':
      return modal(what==='seed'?'Project details':'New project',intakeForm(what==='task-sample'?taskSample:what==='sample'?pilotSample:what==='seed'?p.seed:{},what==='seed'),true)
    case 'select':s.page='flow';return refresh(value)
    case 'join':return showJoin()
    case 'invite':return modal('Invite a teammate',form('invite',`<p>Share the one-time code privately. The recipient can join from a separate browser profile on this Mac.</p>${pick('purpose','Responsibilities',[
      ['operator','Operator · all questions and first four reviews'],['member','Member · assign responsibilities later']
    ],p.approvals.some(a=>a.current)?'member':'operator')}<p>The lead keeps release approval. This code does not grant access to your other projects, plan archives or AI account.</p>`,'Create invitation','plus'))
    case 'open-list':{
      if(p?.profile!=='records'||!p.finished?.head)throw Error('A completed handoff is required.')
      const {mountList}=await import('./list.mjs')
      modal(p.name,'<div id="records"></div>',true)
      return mountList($('#records'),p.tasks.map(t=>({...t,input:t.tests[0].input})),
        op=>call('records',{id:p.id,revision:p.finished.head,op}),
        'Shared with project members. Records stay in this workspace and are excluded from GitHub and model prompts.')
    }
    case 'copy-review':await navigator.clipboard.writeText(value);return notify('Review line copied.')
    case 'copy':await navigator.clipboard.writeText($('#invite-code').value);return notify('Invitation copied.')
    case 'role':return modal('Agent rules',agentHelp(s.catalog.agents[value]))
    case 'guide':return guide(value)
    case 'pilot':{
      pilot=await call('pilot',{id:p?.owner===s.account.id?p.id:null})
      return modal('Pilot readiness',pilotPanel(pilot),true)
    }
    case 'readiness':{
      modal('Checking workspace','<p role="status">Running isolated examples and reading local settings. No AI request is sent.</p>')
      const report=await call('readiness')
      if(!dialog.open)return
      return modal('Workspace check',`<p>${report.allRuntimes?'All three language checks passed.':'Review blocked checks before using that runtime.'} ${report.ai?'Confirm a grant on each project.':'Choose an AI connection to run agents.'}</p>
        ${report.rows.map(r=>`<div class="docrow"><strong>${esc(r.name)}</strong>${badge(r.status,['Blocked','Check setup'].includes(r.status)?'red':['Passed','Available','Verified'].includes(r.status)?'green':'')}</div><p>${esc(r.detail)}</p>`).join('')}
        <small>These checks verify the current setup. They cannot grant pilot or release approval.</small>`,true)
    }
    case 'board':return modal('Implementation board',boardPanel((await call('board')).board),true)
    case 'glossary':return modal('Glossary',`<dl>${s.catalog.glossary.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>`,true)
    case 'grant':return grant()
    case 'brief':return modal('Original request',intakeDetails(p))
    case 'document':{
      const doc=value==='release'?p.packet:p[value]
      const record=p.approvals.find(a=>a.gate===value&&a.current)
      return modal(s.catalog.gates[value].name,`<div class="copy document">${esc(doc.body)}</div>
        ${record?`<p>Approved by ${esc(userLabel(s.current.members,record.actor))} · ${date(record.at)}</p><p>${esc(record.note)}</p>`:''}
        ${record&&value!=='release'&&s.account.id===p.owner?btn('reopen','Reopen for changes',{value}):''}`,true)
    }
    case 'archives':return modal('Previous cycles',p.archives.map((r,i)=>`<details><summary>Cycle ${i+1} · ${esc(r.why)}</summary><pre>${esc(JSON.stringify(r,null,2))}</pre></details>`).join(''),true)
    case 'task':{
      const t=p.tasks.find(t=>t.id===value)
      return modal('Work item',proof(t)+btn('task-code','Open code and tests',{value,ico:'code'}),true)
    }
    case 'task-code':s.task=value;s.file=null;return move('code')
    case 'review':{
      const r=s.current.reviews[Number(value)]
      if(!r)throw Error('The review changed. Refresh the project.')
      openReview={rev:p.rev,gate:r.gate,revision:r.revision,task:r.task,id:p.id}
      const file=r.task?await project('files',{task:r.task}):null
      if(file&&file.head!==r.revision)throw Error('The commit changed. Refresh the project.')
      return modal(s.catalog.gates[r.gate].name,approval(s,Number(value),file),true)
    }
    case 'start':{
      const g=s.current.grants.find(g=>g.id===p.connection)
      return confirm('Enable automation?',what,'Maya will start the brief. Jobs continue after this tab closes. Each review will wait for the assigned person. Nothing is deployed.','Start work','',
        `<p>Model · ${esc(g?.model)}<br>Calls · ${p.budget.calls}<br>Runtime · ${p.budget.seconds} seconds<br>Questions · ${esc(userLabel(s.current.members,p.routes.questions))}<br>Release · ${esc(userLabel(s.current.members,p.routes.release))}</p>${check('ready','I authorize this project to use the selected provider and its configured GitHub connection, if any.')}`)
    }
    case 'policy':return confirm('Review changed rules',what,'Activating the current policy restarts approved work at the brief and archives previous evidence.','Adopt rules')
    case 'pause-task':case 'resume-task':await act({type:what,task:value});return refresh()
    case 'pause':case 'resume':await act({type:what});return refresh()
    case 'cancel':return confirm('Cancel this run?',what,'Pending results are discarded. Prior commits and history stay available.','Cancel run')
    case 'unblock':case 'reopen':
      return confirm(what==='unblock'?'Guide the next attempt':'Reopen '+value+'?',what,what==='unblock'?'Explain how the team should proceed. The cause of the stop must be resolved.':'This starts a new cycle. Superseded approvals and evidence remain in the archive.','Continue',value,
      area('note','Direction for the team','','required rows="4" maxlength="2000"'))
    case 'remove':case 'transfer':{
      const transfer=what==='transfer'
      const people=s.current.members.filter(x=>x.id!==p.owner).map(u=>[u.id,u.label+' · '+u.login])
      return confirm(transfer?'Transfer ownership?':'Remove a member?',what,transfer?'The new lead will control invitations, automation and future handoff approvals. Active work will pause.':'This removes project access, cancels their provider grants and pauses active work. Reopen reviews they approved.',transfer?'Transfer ownership':'Remove member',value,transfer?pick('owner','New lead',people):'')
    }
    case 'withdraw':await act({type:'withdraw',id:value});return refresh()
    case 'dismiss-advice':await act({type:what});return refresh()
    case 'budget':return modal('Usage limits',form('budget',tag('calls','Maximum calls',p.budget.calls,'number','min="1" max="1000" required')+tag('tokens','Reported token threshold',p.budget.tokens,'number','min="100" max="4000000" required')+tag('seconds','Worker seconds',p.budget.seconds,'number','min="5" max="72000" required')+'<small>The coordinator checks reported usage before each dispatch. A provider can report tokens only after a call finishes.</small>','Save limits','check'))
    case 'assign':case 'revoke':return confirm(what==='assign'?'Use this connection?':'Revoke this grant?',what,'This affects future jobs on this project. Active attempts using the old grant will be stopped.',what==='assign'?'Assign':'Revoke',value)
    case 'halt':return confirm(s.stopped?'Restart all workers?':'Stop all workers?',what,s.stopped?'Authorized work across every project can continue.':'Interrupt all running workers and pause the entire queue.','Confirm')
    case 'files':return files()
    case 'test-data':{
      const t=p.tasks.find(t=>t.id===s.task)||p.tasks[0]
      root.querySelector('textarea[name=input]').value=JSON.stringify(t.tests[0].input,null,2)
      return
    }
    case 'reuse':root.querySelector('textarea[name=input]').value=$('#output pre').textContent;return
    case 'candidate':{
      if(!openReview||p.rev!==openReview.rev||p.id!==openReview.id)throw Error('Review changed. Refresh the project.')
      return saveBlob(await project('candidate',openReview),'review-candidate.bundle')
    }
    case 'bundle':return saveBlob(await project('bundle'),'teamroom-project.bundle')
    case 'import':return modal('Import browser history',form('preview-archive',tag('source','Private browser export','','file','accept=".json" required')+'<small>Each import is private to your account. First we validate its history and show a preview.</small>','Preview file','upload'))
    case 'archive':return openArchive(Number(value))
    case 'sync':await project('sync');return refresh()
    case 'bind':case 'issue':return modal(what==='issue'?'Start from an issue':'Link GitHub',form(what,`<p>${esc(s.github.slug)} · ${esc(s.github.visibility)}</p>${what==='issue'?tag('issue','Issue number','','number','min="1" required')+pick('stack','Language',stackOptions)+pick('profile','Application type',profileOptions):''}
      ${s.github.visibility==='private'?pick('purpose','How will you use this project?',[
        ['pilot','Private pilot · Hold until qualified'],['trial','Qualification trial · Disposable synthetic data only']],'pilot'):
        '<p>Public reference. Use disposable synthetic examples only.</p>'}
      ${check('allowed','I authorize this repository to receive the project plan, formal decisions, code, tests and review records after activation. Private discussions stay local.')}`,'Continue','branch'))
    default: throw Error('Action unavailable.')
  }
}

function seedFrom(v){
  const lines=value=>value.split('\n').map(t=>t.trim()).filter(Boolean)
  return {...v,must:lines(v.must),limits:lines(v.limits)}
}
async function save(el,button){
  const k=el.dataset.form
  const info=new FormData(el)
  const v=Object.fromEntries(info)
  const p=current()
  switch(k){
    case 'register':case 'login':{
      if(k==='login'&&invite)joinCode=invite
      const result=await call(k,v,true)
      s.about.setup=false
      await authorized(result)
      if(joinCode)showJoin()
      return
    }
    case 'pilot-hold':case 'pilot-approve':{
      await project('pilot-decision',{choice:k.slice(6),revision:pilot.revision,note:v.note,confirm:!!v.confirm,
        checks:pilot.checks.filter((_,i)=>v['confirmed-'+i])})
      await refresh()
      return action('pilot')
    }
    case 'join':await call('join',v);s.page='flow';return refresh(null)
    case 'new':case 'issue':{
      const fresh=await call(k==='new'?'create':'issue',k==='new'?{seed:seedFrom(v),key:el.dataset.key??=crypto.randomUUID()}:{number:Number(v.issue),stack:v.stack,profile:v.profile,confirm:true,purpose:v.purpose})
      s.page='flow';return refresh(fresh.id)
    }
    case 'seed':await act({type:'seed',seed:seedFrom(v)});break
    case 'invite':{
      const data=await project('invite',{purpose:v.purpose})
      modal('Invitation ready',`<p>Share this single-use code privately. It expires in 24 hours. No email has been sent.</p>
        <label>Invitation code<input id="invite-code" readonly value="${esc(data.code)}"></label>
        <p>The recipient can open ${esc(location.origin)} in a separate browser profile. Choose Use an invitation or sign in and choose Join with a code.</p>
        <footer>${btn('copy','Copy code',{ico:'check',style:'primary'})}</footer>`)
      return
    }
    case 'routes':await act({type:'routes',routes:v});break
    case 'budget':await act({type:'budget',budget:{calls:Number(v.calls),tokens:Number(v.tokens),seconds:Number(v.seconds)}});break
    case 'grant':{
      if(!v.model)throw Error('Choose an available model.')
      await project('grant',{type:v.registration?'personal':'ollama',registration:v.registration||null,model:v.model,
        consent:info.has('consent'),includedOnly:info.has('includedOnly')})
      break
    }
    case 'chat':{
      if(v.type==='ask'&&v.note.length>900)throw Error('Keep the question within 900 characters.')
      await act({type:v.type,note:v.note,question:v.note,agent:v.agent,task:v.task||null})
      break
    }
    case 'decide':await act({type:'decide',id:v.id,note:v.note});break
    case 'review':{
      const r=s.current.reviews[Number(v.index)]
      if(!openReview||openReview.rev!==p.rev||openReview.id!==p.id||openReview.gate!==r.gate||openReview.task!==r.task||openReview.revision!==r.revision)throw Error('Review changed. Refresh the project.')
      const checks=r.checks.filter((_,i)=>info.has('c'+i))
      const type=button?.value
      if(type!=='approve'&&type!=='return')throw Error('Choose a review action.')
      if(type==='approve'&&checks.length!==r.checks.length)throw Error('Review and confirm all required checks before approving.')
      await act({type,revision:r.revision,gate:r.gate,task:r.task,checks,note:v.note,exceptions:v.exceptions||''})
      notify(type==='approve'?'Approval recorded.':'Returned to the team.')
      break
    }
    case 'preview':{
      let input
      try{input=JSON.parse(v.input)}catch{throw Error('Enter a JSON value. Put text inside double quotes.')}
      const t=p.tasks.find(t=>t.id===s.task)||p.tasks[0]
      const box=$('#output')
      box.textContent='Running in an isolated workspace…'
      try{
        const {output,head}=await project('preview',{task:t.id,head:t.head,input})
        box.innerHTML=`<h4>Result · ${short(head)}</h4><pre>${esc(JSON.stringify(output,null,2))}</pre>${btn('reuse','Use as input',{style:'quiet'})}`
      }catch(e){box.textContent='';throw e}
      return
    }
    case 'preview-archive':{
      const file=v.source
      if(file.size>10_000_000)throw Error('Choose an export under 10 MB.')
      const source=JSON.parse(await file.text())
      const result=await call('preview-archive',{source})
      imported={source,confirmation:result.confirmation}
      modal('Check private import',form('import-archive',result.items.map(r=>`<div><h3>${esc(r.name)}</h3>
        <p>${esc(r.origin)} · ${r.count} records · ${r.exists?'Already saved':'New archive'} ${r.approvals!==undefined?'· '+r.approvals+' historical approvals':''}</p></div>`).join('')+
        '<small>No current approvals are granted. Your original browser data stays intact.</small>','Save archive','check'))
      return
    }
    case 'import-archive':await call('import-archive',imported);s.page='account';break
    case 'mark-plan':{
      const {ref,a,update}=archiveData
      const result=await call('mark-plan',{ref,version:a.version,...v})
      if(archiveData?.a===a)update(v.section,v.task,result)
      return
    }
    case 'from-archive':{
      const result=await call('use-archive',{ref:{...archiveData.ref,task:v.task},stack:v.stack})
      s.page='flow';return refresh(result.id)
    }
    case 'bind':await project(k,{confirm:info.has('allowed'),purpose:v.purpose});break
    case 'confirm':{
      switch(v.action){
        case 'halt':await call('halt',{on:!s.stopped});break
        case 'disconnect':{
          const result=await call('disconnect',{registration:v.value})
          if(!result.revoked)notify('Disconnected locally. Remote revocation was not confirmed. Check ChatGPT settings.',true)
          break
        }
        case 'remove':await project('remove',{user:v.value});break
        case 'revoke':case 'assign':await project(v.action,{grant:v.value});break
        case 'reopen':await act({type:'reopen',gate:v.value,note:v.note});break
        case 'unblock':await act({type:'unblock',task:v.value||null,note:v.note});break
        case 'transfer':await act({type:'transfer',owner:v.owner,confirm:true});break
        default:await act({type:v.action,confirm:true})
      }
      break
    }
    default:throw Error('Unknown form.')
  }
  return refresh()
}
async function run(fn,control){
  if(working)return
  working=true
  if(control)control.setAttribute('aria-busy','true')
  const prior=control?.closest('form')?.querySelector('.problem')
  if(prior)prior.hidden=true
  try{await fn()}catch(e){error(e)}
  finally{working=false;control?.removeAttribute('aria-busy')}
}
document.addEventListener('submit',event=>{
  event.preventDefault()
  run(()=>save(event.target,event.submitter),event.submitter)
})
document.addEventListener('click',event=>{
  const b=event.target.closest('[data-do]')
  if(b)run(()=>action(b.dataset.do,b.dataset.value),b)
})
document.addEventListener('change',event=>{
  const el=event.target
  if(el.id==='project')run(()=>action('select',el.value))
  if(el.id==='provider')run(()=>modelList(el.value))
  if(el.id==='task-select'){s.task=el.value;s.file=null;draft=false;render()}
  if(el.id==='file-select')run(()=>files(el.value))
  if(el.name==='type'&&el.form?.dataset.form==='chat'){
    el.form.elements.agent.disabled=el.value!=='advice'
    $('#chat-note').textContent={
      message:'Private discussion stays in this workspace and never signs off work.',
      advice:'Sends this question and scoped project context to the assigned provider. Its reply cannot approve work.',
      ask:'Pauses the affected scope until its human decision owner responds. The decision and rationale become part of the project record.'
    }[el.value]
  }
})
document.addEventListener('input',event=>{
  if(!dialog.open&&s.account)draft=true
  if(event.target.id==='search'){
    const q=event.target.value.trim().toLowerCase()
    const rows=[...document.querySelectorAll('#guides button')]
    for(const row of rows)row.hidden=!row.textContent.toLowerCase().includes(q)&&!s.catalog.coverage.some(t=>t.id.startsWith(row.dataset.value+'.')&&[t.title,t.id,t.rule].join(' ').toLowerCase().includes(q))
    $('#no-results').hidden=rows.some(x=>!x.hidden)
  }
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('drawer')})
setInterval(async()=>{
  if(!s.token||!s.account||working||polling||dialog.open||document.hidden||draft)return
  polling=true
  try{await load(current()?.id,true)}
  catch(e){
    if(e.message==='Item unavailable.'){s.current=null;s.page='flow';await refresh(null).catch(error)}
    else if($('#notice').hidden)notify(e.message,true)
  }finally{polling=false}
},2500)
window.addEventListener('hashchange',()=>{
  const code=new URLSearchParams(location.hash.slice(1)).get('invite')
  if(!code||!s.about)return
  history.replaceState(null,'','/')
  if(s.account){joinCode=code;showJoin()}
  else{
    invite=code
    const field=root.querySelector('input[name="invite"]')
    if(field)field.value=code
    else{s.mode='register';render()}
  }
})
open().catch(e=>{
  root.innerHTML=`<main class="waiting"><p>${esc(e.message)}</p><a href="/">Retry</a></main>`
})
