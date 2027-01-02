const shapes={
  home:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  chat:'M4 4h16v13H9l-5 4zM8 9h8M8 13h5',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  team:'M2 21v-2c0-3 3-5 7-5s7 2 7 5v2M9 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8M16 3q6 4 0 8m2 4q4 1 4 6',
  book:'M3 5q4-3 9 0 5-3 9 0v15q-4-3-9 0-5-3-9 0ZM12 5v15',
  queue:'M2 12h4l4-9 4 18 4-9h4',
  plus:'M5 12h14M12 5v14',right:'m9 5 7 7-7 7',down:'m5 9 7 7 7-7',
  check:'m4 12 5 5 11-11',close:'M6 6l12 12M18 6 6 18',refresh:'M20 4v6h-6M4 20v-6h6M4 10A8 8 0 0 1 19 7l1 3M4 14l2 4a8 8 0 0 0 14-4',
  play:'m7 4 13 8-13 8z',pause:'M8 4v16M16 4v16',
  menu:'M3 6h18M3 12h18M3 18h18',arrow:'M4 12h15M13 5l7 7-7 7',
  hand:'M8 4h8l5 5v7l-5 5H8l-5-5V9zM12 8v5m0 3v.5',
  upload:'M12 16V3M6 9l6-6 6 6M4 15v6h16v-6',
  download:'M12 3v13m-6-6 6 6 6-6M4 15v6h16v-6',
  settings:'M3 7h9m5 0h4M3 17h3m5 0h10M12 4h5v6h-5zM6 14h5v6H6z',
  fold:'M3 5h7l2 3h9v12H3z',
  history:'M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v6l4 2',
  lock:'M5 11h14v10H5zM8 11V7a4 4 0 1 1 8 0v4M12 15v2',
  branch:'M6 8v8M8 16c6 0 10-3 10-8M6 2a3 3 0 1 0 0 6 3 3 0 1 0 0-6M6 16a3 3 0 1 0 0 6 3 3 0 1 0 0-6M18 2a3 3 0 1 0 0 6 3 3 0 1 0 0-6',
  dot:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 12h.1',
  send:'M3 3l19 9-19 9 4-9zM7 12h14',
  account:'M4 21v-2a8 5 0 0 1 16 0v2M12 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8'
}
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
export const icon=k=>`<svg class="icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="${shapes[k]||shapes.dot}"/></svg>`
export const avatar=(agent,cl='')=>`<img class="face ${cl}" alt="" src="/portraits/${esc(agent)}.svg">`
export const mark=`<div class="brand"><img src="/mark.svg" alt="">Teamroom</div>`
export const date=stamp=>stamp?new Date(stamp).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'—'
export const short=s=>s?.slice(0,9)||'—'
export const human=s=>String(s||'').replaceAll('-',' ').replace(/^\w/,c=>c.toUpperCase())
export const badge=(s,tone='')=>`<span class="pill ${tone}">${esc(s)}</span>`
export const btn=(doWhat,label,{style='',ico='',value='',disabled=false,title=''}={})=>`<button type="button" class="${style}" data-do="${doWhat}" data-value="${esc(value)}" ${disabled?'disabled':''} ${title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':''}>${ico?icon(ico):''}${esc(label)}</button>`
export const nav=(key,label,ico='',style='quiet',value='')=>btn('go',label,{style,ico,value:key})
export const tag=(id,label,value='',type='text',attr='')=>`<label>${esc(label)}<input type="${type}" name="${id}" value="${esc(value)}" ${attr}></label>`
export const area=(id,label,value='',attr='')=>`<label>${esc(label)}<textarea name="${id}" ${attr}>${esc(value)}</textarea></label>`
export const options=(list,value='')=>list.map(([i,n])=>`<option value="${esc(i)}" ${i===value?'selected':''}>${esc(n)}</option>`).join('')
export const pick=(id,label,list,value='',attrs='')=>`<label>${esc(label)}<select name="${id}" ${attrs}>${options(list,value)}</select></label>`
export const check=(key,label,attrs='required')=>`<label class="tick"><input type="checkbox" name="${esc(key)}" ${attrs}><span>${esc(label)}</span></label>`
export const submit=(label,ico='',theme='primary')=>`<button class="${theme}" type="submit">${ico?icon(ico):''}${esc(label)}</button>`
export const feedback='<p class="problem" role="alert" hidden></p>'
export const form=(key,body,action,ico='',extra='')=>`<form data-form="${key}">${body}${feedback}<footer>${extra}${action?submit(action,ico):''}</footer></form>`
export const stackOptions=[['javascript','JavaScript'],['typescript','TypeScript'],['python','Python']]
export const usageLink='<a href="https://chatgpt.com/settings/usage" target="_blank" rel="noopener noreferrer">Manage usage</a>'
export const pilotSample={name:'Reading list',stack:'javascript',
  idea:'A small tool that puts an array of book titles in reading order.',
  user:'A reader with a list of titles',goal:'A reader sees a sorted list with no empty entries or duplicates.',
  must:['Remove blank titles','Remove exact duplicates','Sort the remaining titles alphabetically'],
  limits:['Use plain English text','No network access','Do not store personal data'],
  example:'Input ["Zoo","Amber","","Zoo"] returns ["Amber","Zoo"].'}
export const taskSample={name:'Day list',stack:'python',profile:'records',
  idea:'A saved task list with one Python feature that cleans up a single task title. The existing list interface handles due dates, priorities, notes and completion.',
  user:'A student planning the week',goal:'A pasted task title is easy to read without changing any words.',
  must:['Trim spaces at both ends of one task title','Replace every group of internal spaces with one space','Keep capitalization, numbers and punctuation exactly as typed'],
  limits:['Input and output are each a single plain string','Do not add dates or tags to the text','Use no packages or network calls'],
  example:'Input "  Read   chapter  7!  " returns "Read chapter 7!" after cleaning the spacing.'}
export const profileOptions=[['utility','Feature utility · input and result'],['records','Saved list · items, due dates and notes']]
export function intakeForm(seed={},update=false){
  return form(update?'seed':'new',
    (update?`<p class="callout">${esc(seed.idea)}</p>`:
      `<div class="pair">${tag('name','Project name',seed.name,'text','required maxlength="75" placeholder="My project"')}${pick('stack','Language',stackOptions,seed.stack)}</div>
      ${pick('profile','Application type',profileOptions,seed.profile)}
      ${area('idea','What should the team build?',seed.idea,'required rows="3" maxlength="3000" placeholder="Describe the problem and who it affects."')}
      <small>Your original request is preserved. You can fill in the rest later.</small>`)+
      tag('user','Who will use it?',seed.user,'text','maxlength="300"')+
      tag('goal','What will count as success?',seed.goal,'text','maxlength="500"')+
      area('must','Essentials · 3 to 10, one per line',seed.must?.join('\n'),'rows="3" placeholder="Describe each behavior."')+
      area('limits','Constraints or exclusions · at least 3, one per line',seed.limits?.join('\n'),'rows="3"')+
      area('example','Example input, action and result',seed.example,'rows="2" maxlength="1200"'),
      update?'Save details':'Create project','arrow',!update?btn('sample','Sorting example',{style:'quiet'})+btn('task-sample','Task list example',{style:'quiet'}):'')
}

export function entry({setup,google},invite,mode){
  const create=mode==='register'
  const roles=[['maya','Product'],['theo','Design'],['jules','Engineering'],['iris','Review'],['nina','QA'],['leo','Release']]
  const switchMode=btn(create?'login':'register',create?'Sign in instead':'Use an invitation',{style:'quiet'})
  return `<div class="entry"><section class="welcome">${mark}<div class="welcome-text"><span class="kicker">NEWAGECODING</span>
    <h1>Build together,<br>one decision<br>at a time.</h1>
    <p>Six agents plan, write and test your software. You choose who answers questions and who approves each step.</p>
    <div class="lineup">${roles.map(([id,title])=>`<div>${avatar(id)}<small>${title}</small></div>`).join('')}</div>
    </div><div class="local">${icon('lock')} Local workspace on this computer</div></section>
    <main id="content" class="sign"><div class="signin">${mark}<h2>${create?setup?'Set up your workspace':'Join the team':'Welcome back'}</h2>
    <p>${create?setup?'Create the first lead account.':'Use your personal invitation to get started.':'Sign in to your team workspace.'}</p>
    ${setup&&!invite?'<aside class="callout">Double-click Start Workspace.command on this Mac to open the private setup link. If the link expired, the launcher renews it.</aside>':''}
    <form data-form="${create?'register':'login'}">
    ${create?tag('invite',setup?'Setup code':'Invitation code',invite,'password','required autocomplete="off"')+tag('label','Display name','','text','required maxlength="70" autocomplete="name"'):''}
    ${tag('login','Username','','text','required minlength="2" maxlength="40" autocomplete="username" autocapitalize="none"')}
    ${tag('password',create?'Passphrase · at least 12 characters':'Passphrase','','password','required minlength="12" maxlength="200" autocomplete="'+(create?'new-password':'current-password')+'"')}
    ${feedback}${submit(create?'Create account':'Sign in','arrow')}
    ${google?btn('google',create?'Register with Google':'Sign in with Google',{style:'google'}):'<small>Google sign-in is available after local configuration.</small>'}
    </form><div class="entry-links">${switchMode}</div>
    </div></main></div>`
}
