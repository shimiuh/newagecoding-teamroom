// Only this reviewed interface runs in the page. Feature results and notes are
// always rendered as plain text, including values that look like HTML.
const format=v=>typeof v==='string'?v:JSON.stringify(v)
const el=(tag,text,cls)=>{
  const node=document.createElement(tag)
  if(text!==undefined)node.textContent=text
  if(cls)node.className=cls
  return node
}
const button=(label,name)=>{
  const b=el('button',label)
  b.type='button'
  b.dataset.action=name
  return b
}
const day=value=>new Date(value+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})
const compare=(a,b)=>Number(a.done)-Number(b.done)||Number(b.priority==='high')-Number(a.priority==='high')||
  (a.due||'9999-99-99').localeCompare(b.due||'9999-99-99')||b.created-a.created
function fields(value){
  if(value&&typeof value==='object'&&!Array.isArray(value)){
    const pairs=Object.entries(value)
    if(pairs.length>0&&pairs.length<=8&&pairs.every(([k,v])=>/^[a-zA-Z][a-zA-Z0-9_ ]{0,60}$/.test(k)&&
      ['string','number','boolean'].includes(typeof v)))return pairs
  }
  return null
}
function inputFor(name,value){
  const type=typeof value
  const json=value===null||type==='object'
  const label=el('label',name.replace(/_/g,' ')+(json?' (JSON)':''))
  const control=el(json?'textarea':'input')
  if(json){control.rows=3;control.spellcheck=false}
  else if(type==='number'){control.type='number';control.step='any'}
  else control.type=type==='boolean'?'checkbox':'text'
  control.required=type!=='boolean'
  control.dataset.field=name
  if(control.type!=='checkbox'){
    control.placeholder='Example · '+format(value).slice(0,90)
    control.maxLength=5000
  }
  label.append(control)
  return {label,control,get(){
    if(json){
      try{return JSON.parse(control.value)}catch{throw Error('Enter valid JSON for '+name+'.')}
    }
    return type==='boolean'?control.checked:type==='number'?control.valueAsNumber:control.value
  },set(v){
    if(type==='boolean')control.checked=Boolean(v)
    else control.value=v===undefined?'':format(v)
  }}
}

export async function mountList(root,tasks,invoke,disclosure){
  root.className='tr-list'
  root.innerHTML=`<p class="tr-disclosure"></p>
    <div class="tr-tools"><strong class="tr-stats" role="status"></strong>
    <div><button type="button" data-action="load">Refresh</button><button type="button" data-action="export">Export</button></div></div>
    <details class="tr-create" open><summary>Add an item</summary>
    <form class="tr-editor">
      <label>Feature<select name="feature"></select></label>
      <p class="tr-contract"></p>
      <div class="tr-fields"></div>
      <div class="tr-meta"><label>Due date<input name="due" type="date"></label>
        <label>Priority<select name="priority"><option value="normal">Normal</option><option value="high">High</option></select></label></div>
      <label>Notes<input name="note" maxlength="1200" placeholder="Optional details"></label>
      <div class="tr-actions"><button type="submit">Add item</button><button type="button" hidden data-action="cancel">Cancel edit</button></div>
    </form></details>
    <p class="tr-alert" role="alert" hidden></p>
    <div class="tr-filter"><input type="search" aria-label="Search items" placeholder="Search items">
      <select aria-label="Show items"><option value="active">All items</option><option value="open">Open</option><option value="done">Done</option><option value="archived">Archived</option></select></div>
    <div class="tr-rows"></div>`
  const $=selector=>root.querySelector(selector)
  const editor=$('.tr-create')
  const form=$('form'),feature=$('[name=feature]'),alert=$('.tr-alert')
  const filter=$('.tr-filter select'),query=$('[type=search]')
  $('.tr-disclosure').textContent=disclosure
  for(const task of tasks)feature.append(new Option(task.title,task.id))
  feature.closest('label').hidden=tasks.length===1
  let stored,editing,read,busy=false
  const fill=value=>{
    const task=tasks.find(t=>t.id===feature.value)
    $('.tr-contract').textContent=task.contract
    const shape=fields(task.input)
    const inputs=(shape||[['Item',task.input]]).map(([k,v])=>{
      const field=inputFor(k,v)
      field.set(shape?value?.[k]:value)
      return [k,field]
    })
    $('.tr-fields').replaceChildren(...inputs.map(([,f])=>f.label))
    read=()=>shape?Object.fromEntries(inputs.map(([k,f])=>[k,f.get()])):inputs[0][1].get()
  }
  const reset=()=>{
    editing=null
    editor.querySelector('summary').textContent='Add an item'
    form.reset()
    fill()
    $('[type=submit]').textContent='Add item'
    $('[data-action=cancel]').hidden=true
  }
  const error=e=>{
    alert.textContent=e.message||'The change could not be saved.'
    alert.hidden=false
    alert.scrollIntoView({block:'nearest'})
  }
  const render=()=>{
    const items=stored.items
    const active=items.filter(i=>!i.archived)
    $('.tr-stats').textContent=active.filter(i=>!i.done).length+' open · '+active.filter(i=>i.done).length+' done'
    const term=query.value.toLowerCase().trim()
    const rows=items.filter(i=>{
      if((filter.value==='archived')!==i.archived)return false
      if(filter.value==='done'&&!i.done||filter.value==='open'&&i.done)return false
      return [format(i.output),format(i.input),i.note,i.due].some(s=>s.toLowerCase().includes(term))
    }).sort(compare)
    const view=$('.tr-rows')
    view.replaceChildren()
    if(!rows.length)view.append(el('p',items.length?'No matching items.':'Add your first item above.','tr-empty'))
    for(const i of rows){
      const row=el('div',undefined,'tr-item'+(i.done?' is-done':''))
      row.dataset.key=i.key
      const output=format(i.output)
      const label=output||format(i.input)||'Untitled item'
      if(!i.archived){
        const toggle=button(i.done?'✓':'','toggle')
        toggle.setAttribute('role','checkbox')
        toggle.setAttribute('aria-checked',String(i.done))
        toggle.setAttribute('aria-label','Complete '+label.slice(0,70))
        row.append(toggle)
      }
      const content=el('div',undefined,'tr-copy')
      content.append(el('strong',label))
      const meta=[i.priority==='high'?'High priority':'',i.due?'Due '+day(i.due):'',
        tasks.length>1?tasks.find(t=>t.id===i.task)?.title||'Previous feature':''].filter(Boolean)
      if(meta.length)content.append(el('small',meta.join(' · ')))
      if(i.note)content.append(el('p',i.note))
      if(format(i.input)!==output){
        const detail=el('details')
        detail.append(el('summary','Input and result'),el('p','Input · '+format(i.input)),el('p','Result · '+(output||'Empty string')))
        content.append(detail)
      }
      const actions=el('div',undefined,'tr-actions')
      if(i.archived)actions.append(button('Restore','restore'),button('Delete','delete'))
      else actions.append(button('Edit','edit'),button('Archive','archive'))
      row.append(content,actions)
      view.append(row)
    }
  }
  const process=async op=>{
    if(busy)return
    alert.hidden=true
    busy=true
    root.setAttribute('aria-busy','true')
    for(const x of form.elements)x.disabled=true
    try{
      const result=await invoke(op)
      if(!root.isConnected)return
      if(!stored||op?.action==='save')editor.open=result.items.length===0
      stored=result
      if(op?.action==='save'){
        reset()
        filter.value='active';query.value=''
      }
      if(!op&&editing){
        const current=stored.items.find(x=>x.key===editing.key)
        if(!current||current.archived||current.updated!==editing.updated){
          reset()
          error(Error('This item changed. Open the latest version to edit it again.'))
        }
      }
      render()
    }catch(e){error(e)}
    finally{
      busy=false
      root.removeAttribute('aria-busy')
      for(const x of form.elements)x.disabled=!stored
    }
  }
  feature.onchange=()=>fill()
  query.oninput=filter.onchange=()=>stored&&render()
  form.onsubmit=event=>{
    event.preventDefault();event.stopPropagation()
    if(!stored||busy)return
    try{
      const input=read()
      process({action:'save',key:editing?.key,task:feature.value,input,version:stored.version,
        due:form.elements.due.value,note:form.elements.note.value,priority:form.elements.priority.value})
    }catch(e){error(e)}
  }
  root.onclick=event=>{
    const b=event.target.closest('button[data-action]')
    if(!b||busy)return
    const {action}=b.dataset
    if(action==='load')return process()
    if(!stored)return
    if(action==='export'){
      const link=el('a')
      link.href=URL.createObjectURL(new Blob([JSON.stringify(stored,null,2)],{type:'application/json'}))
      link.download='saved-items.json';link.click()
      setTimeout(()=>URL.revokeObjectURL(link.href),1000)
      return
    }
    if(action==='cancel'){reset();editor.open=!stored.items.length;alert.hidden=true;return}
    const key=b.closest('[data-key]')?.dataset.key
    const item=stored.items.find(x=>x.key===key)
    if(!item)return
    if(editing)return error(Error('Finish or cancel your edit before changing another item.'))
    if(action==='edit'){
      editing=item
      editor.open=true
      editor.querySelector('summary').textContent='Edit an item'
      feature.value=tasks.some(t=>t.id===item.task)?item.task:tasks[0].id
      fill(item.input)
      for(const k of ['note','priority','due'])form.elements[k].value=item[k]
      $('[type=submit]').textContent='Save changes'
      $('[data-action=cancel]').hidden=false
      $('[data-field]').focus()
      alert.hidden=true
      return
    }
    if(action==='delete'&&!window.confirm('Permanently delete this archived item? This cannot be undone.'))return
    process({action,key,version:stored.version})
  }
  reset()
  await process()
}
