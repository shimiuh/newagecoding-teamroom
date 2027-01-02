import { randomUUID } from 'node:crypto'

// A list belongs to an application. Changes compare the saved revision again
// after execution so two tabs cannot silently overwrite one another's work.
export class RecordError extends Error{
  constructor(message,status=400){super(message);this.status=status}
}
const check=(test,message)=>{if(!test)throw new RecordError(message)}
const conflict=()=>{throw new RecordError('Another person changed this list. Refresh and check the latest values before saving.',409)}
export function emptyList(){return {version:0,items:[]}}
export function checkRecord(list,operation,tasks){
  const {action,key,version,input,due,note,priority,task}=operation
  if(version!==list.version)conflict()
  const item=list.items.find(x=>x.key===key)
  check(['save','toggle','archive','restore','delete'].includes(action),'Choose an available list action.')
  if(key!==undefined&&!item)conflict()
  if(action==='save'){
    check(!item?.archived&&tasks.some(t=>t.id===task),'Select a current feature.')
    check(item||list.items.length<500,'This list holds up to 500 items. Delete an archived item to make room.')
    const data=JSON.stringify(input)
    check(data&&input!==null&&data.length<=5000&&(typeof input!=='string'||input.trim()),'Enter an input of up to 5,000 characters.')
    check(typeof note==='string'&&note.length<=1200,'Use up to 1,200 characters in notes.')
    check(typeof due==='string'&&(due===''||(/^\d{4}-\d{2}-\d{2}$/.test(due)&&
      Number.isFinite(Date.parse(due))&&new Date(due).toISOString().slice(0,10)===due)),'Choose a valid calendar date.')
    check(['normal','high'].includes(priority),'Choose a priority.')
  }else{
    check(item&&Boolean(item.archived)===['restore','delete'].includes(action),'Refresh to see the current item.')
  }
}
export function updateList(list,op,tasks,output,revision,now=Date.now()){
  checkRecord(list,op,tasks)
  const {action,key,task,input,due,note,priority}=op
  const items=list.items.slice()
  const pos=items.findIndex(x=>x.key===key)
  const item=items[pos]
  if(action==='save'){
    const data=JSON.stringify(output)
    check(data&&data.length<=5000,'The result exceeds 5,000 characters.')
    const fresh={...(item||{key:randomUUID(),created:now,done:false,archived:false}),
      input,task,due,note:note.trim(),priority,output,revision,updated:now}
    if(item)items[pos]=fresh
    else items.unshift(fresh)
  }else if(action==='delete')items.splice(pos,1)
  else if(action==='toggle')items[pos]={...item,updated:now,done:!item.done}
  else items[pos]={...item,updated:now,archived:action==='archive'}
  const next={version:list.version+1,items}
  check(Buffer.byteLength(JSON.stringify(next))<=4000000,'The list exceeds 4 MB. Export the data and remove unused records.')
  return next
}
