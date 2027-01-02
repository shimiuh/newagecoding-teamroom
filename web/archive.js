import { esc,short,tag,pick,options,badge,area,form,stackOptions,human,date } from './forms.js'
import { indexPlan,sections,labels } from './plan-model.js'

const states=[['','No mark'],['missing','Missing'],['partial','Partial'],['review','Needs review'],['done','Done']]
const choices=values=>Array.from(new Set(values),value=>[value,labels[value]||human(value)])
const link=(title,v)=>Array.isArray(v)&&v.length?`<p><b>${title}</b> · ${esc(v.join(' · '))}</p>`:''
const sourceName=status=>Object.hasOwn(labels,status)?labels[status]:human(status)
const pill=row=>badge(sourceName(row.status),row.status==='done'?'green':row.status==='missing'?'red':'')

export function planView(a){
  const {tasks,revision}=a.snapshot
  const stages=choices(tasks.map(t=>t.stage))
  const done=tasks.filter(t=>t.status==='done').length
  const unknown=tasks.filter(t=>t.status==='unverified').length
  return `<div class="private-plan">
    <div class="eyeline">${badge(tasks.length+' tasks','blue')} ${badge(done+' done','green')} ${badge(unknown+' unverified')} ${badge('Source '+short(revision))}</div>
    <p id="plan-summary"></p>
    <div class="board-filters">
      ${pick('plan-register','Register',[])}
      ${tag('plan-query','Search','','search','placeholder="Record ID, keyword or evidence"')}
      ${pick('plan-stage','Stage',[['','All stages'],...stages.map(([id])=>[id,id+' · '+tasks.filter(t=>t.stage===id).length])])}
      ${pick('plan-source','Source status',[])}
      ${pick('plan-focus','Evidence',[])}
      ${pick('plan-mine','My mark',[['','All records'],['unmarked','Unmarked'],...states.slice(1)])}
    </div>
    <div class="line"><small id="plan-count" aria-live="polite"></small><small id="plan-feedback" role="status"></small></div>
    <div id="plan-picker">${pick('plan-task','Record',[])}</div><article id="plan-detail"></article>
    <details id="plan-snapshot"><summary>Read source and evidence registers</summary><pre></pre></details>
  </div>`
}

// Only the source record is selected for a new intake. A linked check, note or
// private annotation can never grant completion or change the source status.
export function mountPlan(dialog,a){
  const {records,groups,get}=indexPlan(a.snapshot,a.findings)
  const select=key=>dialog.querySelector('[name="'+key+'"]')
  const picker=select('plan-task'),register=select('plan-register')
  const detail=dialog.querySelector('#plan-detail')
  const snapshot=dialog.querySelector('#plan-snapshot')
  const focus=select('plan-focus'),stage=select('plan-stage'),source=select('plan-source')
  const mine=select('plan-mine'),query=select('plan-query')
  const totalMissing=groups.tasks.filter(r=>r.missing.length).length
  const withNotes=groups.tasks.filter(r=>r.findings.length).length
  dialog.querySelector('#plan-summary').textContent=records.size+' records · '+totalMissing+' tasks with missing checks · '+withNotes+' tasks with supporting notes. Marks are private and leave the source unchanged.'
  register.innerHTML=options(Object.entries(groups).filter(([,rows])=>rows.length).map(([key,rows])=>[key,sections[key]+' · '+rows.length]))
  snapshot.addEventListener('toggle',()=>{
    if(snapshot.open&&!snapshot.querySelector('pre').textContent)
      snapshot.querySelector('pre').textContent=JSON.stringify({snapshot:a.snapshot,findings:a.findings},null,2)
  })
  const unsaved=new Map()
  let marks=new Map(a.marks)
  function related(row){
    const targets=new Map()
    const add=record=>{if(record&&record.key!==row.key)targets.set(record.key,record)}
    for(const item of row.linked)add(item)
    if(row.section==='tasks'){
      for(const id of [...row.pre,...(row.finish||[])])add(get('tasks',id))
      for(const id of row.parents)add(get('parents',id))
    }else if(row.section==='cases'){
      for(const id of [...row.a1,...row.a2])add(get('tasks',id))
    }
    const links=[...targets.values()].sort((x,y)=>Number(y.status==='missing')-Number(x.status==='missing'))
    if(!links.length)return ''
    return `<details class="plan-links" ${row.missing.length||links.length<=3?'open':''}><summary>Linked records · ${links.length}${row.missing.length?' · '+row.missing.length+' missing':''}</summary>
      ${links.map(child=>`<button type="button" data-record="${esc(child.key)}"><span>${esc(child.id+' · '+child.title)}</span>${pill(child)}</button>`).join('')}</details>`
  }
  function display(t){
    if(!t){detail.innerHTML='<p>Try another register or clear a filter.</p>';return}
    const m=marks.get(t.key)
    const draft=unsaved.get(t.key)||m
    const input=`<input type="hidden" name="task" value="${esc(t.id)}">`
    const {linked,missing,search,findings,...raw}=t
    const summary=[t.work,t.now,t.next].filter(Boolean).map(s=>`<p>${esc(s)}</p>`).join('')
    const check=t.test||t.proof||t.evidence
    detail.innerHTML=`<div class="line"><h3 tabindex="-1">${esc(t.id+' · '+t.title)}</h3>${pill(t)}</div>
      ${summary}${check?`<small>Verification</small><p>${esc(typeof check==='string'?check:JSON.stringify(check))}</p>`:''}
      ${link('Prerequisites',t.pre)}${link('Finish after',t.finish)}
      ${findings.map(note=>`<aside class="plan-note"><strong>Supporting note</strong><p>${esc(note.text)}</p><small>${esc(note.source)}</small></aside>`).join('')}
      ${related(t)}
      <details><summary>Source evidence${t.ref?' · '+esc(t.ref):''}</summary><pre>${esc(JSON.stringify(raw,null,2))}</pre></details>
      ${form('mark-plan',input+'<input type="hidden" name="section" value="'+esc(t.section)+'">'+pick('status','My private mark',states,draft?.status)+area('note','What is missing or verified?',draft?.note||'','rows="2" maxlength="800"')+
        (m?'<small>Saved '+date(m.at)+'</small>':''),'Save private mark','check')}
      ${t.section==='tasks'?`<details><summary>Start a separate intake</summary>${form('from-archive',input+pick('stack','Language',stackOptions)+
        '<small>Uses the task and prerequisites. No supporting notes, marks, approvals or AI grants carry over. The new project remains unlinked from GitHub.</small>','Create intake')}</details>`:''}`
    const editor=detail.querySelector('[data-form="mark-plan"]')
    editor.oninput=()=>unsaved.set(t.key,Object.fromEntries(new FormData(editor)))
  }
  function filter(requested=picker.value){
    const term=query.value.trim().toLowerCase()
    const rows=groups[register.value]||[]
    const batch=rows.filter(t=>{
      const mark=marks.get(t.key)
      if(stage.value&&t.stage!==stage.value||source.value&&t.status!==source.value)return false
      if(mine.value&&(mark?.status||'unmarked')!==mine.value)return false
      if(focus.value==='gaps'&&!t.missing.length||focus.value==='notes'&&!t.findings.length||focus.value==='ready'&&!t.ready)return false
      return !term||[t.search,t.pre,t.finish,mark?.note,...t.linked.map(c=>c.id)].join(' ').toLowerCase().includes(term)
    })
    const current=batch.find(t=>t.id===requested)||batch[0]
    picker.innerHTML=options(batch.map(t=>[t.id,[t.stage,t.id,t.title].filter(Boolean).join(' · ')]),current?.id)
    dialog.querySelector('#plan-picker').hidden=!batch.length
    const count=rows.filter(row=>marks.has(row.key)).length
    dialog.querySelector('#plan-count').textContent=batch.length+' matching · '+count+' marked'
    display(current)
  }
  function switchGroup(section,id){
    register.value=section
    const rows=groups[section]||[]
    const tasks=section==='tasks'
    stage.closest('label').hidden=!tasks
    focus.closest('label').hidden=!tasks
    stage.value='';mine.value='';query.value=''
    focus.innerHTML=options([['','All tasks'],['gaps','Missing linked checks · '+totalMissing],['notes','Supporting notes · '+withNotes],['ready','Ready to start']])
    source.innerHTML=options([['','All statuses'],...choices(rows.map(t=>t.status))])
    filter(id||'')
  }
  register.onchange=()=>switchGroup(register.value)
  detail.onclick=event=>{
    const button=event.target.closest('[data-record]')
    if(!button)return
    const target=records.get(button.dataset.record)
    if(!target)return
    switchGroup(target.section,target.id)
    detail.querySelector('h3')?.focus()
  }
  for(const field of [stage,source,mine,focus,picker])field.onchange=()=>filter()
  query.oninput=()=>filter()
  switchGroup(register.value)
  return (section,task,response)=>{
    Object.assign(a,response)
    marks=new Map(a.marks)
    unsaved.delete(section+'/'+task)
    filter()
    dialog.querySelector('#plan-feedback').textContent='Saved '+task
  }
}
