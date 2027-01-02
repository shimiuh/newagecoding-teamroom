const $=id=>document.getElementById(id)
const data=await fetch('/settings').then(r=>r.json())
document.title=$('name').textContent=data.name
$('language').textContent=data.stack.toUpperCase()
if(data.profile==='records'){
  const {mountList}=await import('./list.mjs')
  $('utility').hidden=true
  $('records').hidden=false
  await mountList($('records'),data.tasks,async op=>{
    const response=await fetch('/records',{method:'POST',headers:{'Content-Type':'application/json','X-Application':data.nonce},
      body:JSON.stringify(op||{action:'list'})})
    const result=await response.json()
    if(!response.ok)throw Error(result.error||'This list is unavailable. Refresh to continue.')
    return result
  },'Stored on this computer. Export a copy before removing records.')
}else{
for(const t of data.tasks)$('module').append(new Option(t.title,t.id))
let asText=false,last
const format=v=>typeof v==='string'?v:JSON.stringify(v,null,2)
function sample(){
  const t=data.tasks.find(x=>x.id===$('module').value)
  asText=typeof t.input==='string'
  $('help').textContent=t.contract+(asText?'':' Enter a JSON value.')
  $('input').value=format(t.input)
  $('reuse').hidden=true
  $('result').textContent='Ready for input.'
}
$('sample').onclick=$('module').onchange=sample
$('reuse').onclick=()=>{$('input').value=format(last);asText=typeof last==='string';$('input').focus()}
sample()
document.querySelector('form').onsubmit=async event=>{
  event.preventDefault()
  const raw=$('input').value
  const send=event.target.querySelector('button')
  send.disabled=$('module').disabled=true
  $('reuse').hidden=true
  try{
    const res=await fetch('/run',{method:'POST',headers:{'Content-Type':'application/json','X-Application':data.nonce},
      body:JSON.stringify({id:$('module').value,input:asText?raw:JSON.parse(raw)})})
    const body=await res.json()
    if(!res.ok)throw Error(body.error||'Unable to run the feature.')
    last=body.output
    $('result').textContent=format(last)||'Empty string'
    $('reuse').hidden=false
  }catch(e){$('result').textContent=e.message}
  finally{send.disabled=$('module').disabled=false}
}
}
