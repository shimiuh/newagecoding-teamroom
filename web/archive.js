import { esc,short,tag,pick,options,badge,area,form,stackOptions,human,date } from './forms.js'

const states=[['','No mark'],['missing','Missing'],['partial','Partial'],['review','Needs review'],['done','Done']]
const choices=values=>Array.from(new Set(values),value=>[value,human(value)])
const marked=(a,id)=>a.marks.find(([key])=>key==='tasks/'+id)?.[1]
const group=(t,mark)=>[t.id,t.stage,t.title,t.work,t.test,t.status,t.ref,t.lane,t.pre,t.evidence,mark?.note].join(' ').toLowerCase()
const link=(title,v)=>v?.length?`<p><b>${title}</b> · ${esc(v.join(' · '))}</p>`:''

export function planView(a){
  const {tasks,revision}=a.snapshot
  const stages=choices(tasks.map(t=>t.stage))
  const done=tasks.filter(t=>t.status==='done').length
  const unknown=tasks.filter(t=>t.status==='unverified').length
  return `<div class="private-plan">
    <div class="eyeline">${badge(tasks.length+' tasks','blue')} ${badge(done+' done','green')} ${badge(unknown+' unverified')} ${badge('Source '+short(revision))}</div>
    <p>Inspect the source evidence and record your own findings. Your marks stay private and never change the original status.</p>
    <div class="board-filters">
      ${tag('plan-query','Find a task','','search','placeholder="Task ID, keyword or evidence"')}
      ${pick('plan-stage','Stage',[['','All stages'],...stages.map(([id])=>[id,id+' · '+tasks.filter(t=>t.stage===id).length])])}
      ${pick('plan-source','Source status',[['','All statuses'],...choices(tasks.map(t=>t.status))])}
      ${pick('plan-mine','My mark',[['','All tasks'],['unmarked','Unmarked'],...states.slice(1)])}
    </div>
    <div class="line"><small id="plan-count" aria-live="polite"></small><small id="plan-feedback" role="status"></small></div>
    <div id="plan-picker">${pick('plan-task','Task',[])}</div><article id="plan-detail"></article>
    <details id="plan-snapshot"><summary>Read source and evidence registers</summary><pre></pre></details>
  </div>`
}

export function mountPlan(dialog,a){
  const $=key=>dialog.querySelector('[name="'+key+'"]')
  const picker=$('plan-task')
  const detail=dialog.querySelector('#plan-detail')
  const snapshot=dialog.querySelector('#plan-snapshot')
  snapshot.addEventListener('toggle',()=>{
    if(snapshot.open&&!snapshot.querySelector('pre').textContent)
      snapshot.querySelector('pre').textContent=JSON.stringify(a.snapshot,null,2)
  })
  const unsaved=new Map()
  function display(t){
    if(!t){detail.innerHTML='<p>Try a different stage or status.</p>';return}
    const m=marked(a,t.id)
    const draft=unsaved.get(t.id)||m
    const input=`<input type="hidden" name="task" value="${esc(t.id)}">`
    detail.innerHTML=`<div class="line"><h3>${esc(t.id+' · '+t.title)}</h3>${badge(human(t.status),t.status==='done'?'green':'')}</div>
      <p>${esc(t.work)}</p><small>Verification</small><p>${esc(t.test)}</p>
      ${link('Prerequisites',t.pre)}${link('Finish after',t.finish)}
      <details><summary>Source evidence · ${esc(t.ref)}</summary><pre>${esc(JSON.stringify(t,null,2))}</pre></details>
      ${form('mark-plan',input+pick('status','My private mark',states,draft?.status)+area('note','What is missing or verified?',draft?.note||'','rows="2" maxlength="800"')+
        (m?'<small>Saved '+date(m.at)+'</small>':''),'Save private mark','check')}
      <details><summary>Start a separate intake</summary>${form('from-archive',input+pick('stack','Language',stackOptions)+
        '<small>Uses the source task and prerequisites. No marks, approvals or AI grants carry over. The new project remains unlinked from GitHub.</small>','Create intake')}</details>`
    const editor=detail.querySelector('[data-form="mark-plan"]')
    editor.oninput=()=>unsaved.set(t.id,Object.fromEntries(new FormData(editor)))
  }
  function filter(){
    const query=$('plan-query').value.trim().toLowerCase(),stage=$('plan-stage').value,status=$('plan-source').value,mine=$('plan-mine').value
    const batch=a.snapshot.tasks.filter(t=>{
      const mark=marked(a,t.id)
      return (!stage||t.stage===stage)&&(!status||t.status===status)&&(!mine||(mark?.status||'unmarked')===mine)&&(!query||group(t,mark).includes(query))
    })
    const current=batch.find(t=>t.id===picker.value)||batch[0]
    picker.innerHTML=options(batch.map(t=>[t.id,t.stage+' · '+t.id+' · '+t.title]),current?.id)
    dialog.querySelector('#plan-picker').hidden=!batch.length
    dialog.querySelector('#plan-count').textContent=batch.length+' matching · '+a.marks.filter(([key])=>key.startsWith('tasks/')).length+' marked'
    display(current)
  }
  for(const field of ['plan-stage','plan-source','plan-mine','plan-task'])$(field).onchange=filter
  $('plan-query').oninput=filter
  filter()
  return (task,response)=>{
    Object.assign(a,response)
    unsaved.delete(task)
    filter()
    dialog.querySelector('#plan-feedback').textContent='Saved '+task
  }
}
