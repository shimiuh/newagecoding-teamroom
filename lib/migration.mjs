import { createProject,replayEvent } from '../web/workflow.js'
import { briefFor,indexPlan } from '../web/plan-model.js'
import { requireThat,missing,text,blocked } from './errors.mjs'
import { digest } from './contracts.mjs'

function archiveRecord(origin,kind,original,value){
  const data=JSON.stringify({kind,...value})
  return {origin,original,revision:digest(data),data}
}
export function previewLegacy(db,uid,source,save=false){
  const {origin,records}=source
  requireThat(source.version===1&&/^http:\/\/(?:127\.0\.0\.1|localhost):[1-9]\d{0,4}$/.test(origin),'Select a Teamroom browser export.')
  requireThat(Array.isArray(records)&&records.length>0&&records.length<=100,'Choose 1–100 records.')
  const imports=records.map(record=>{
    if(record.kind==='marks'){
      requireThat(Array.isArray(record.marks)&&record.marks.length<=10000,'Unexpected review entries.')
      const name=text(record.name,'plan name',200)
      const marks=record.marks.map(([key,mark])=>{
        requireThat(['done','missing','partial','review'].includes(mark.status)&&typeof mark.note==='string'&&
          mark.note.length<=800&&typeof mark.revision==='string'&&Number.isFinite(Date.parse(mark.at)),'Invalid review mark.')
        return [text(key,'mark ID',250),{note:mark.note,status:mark.status,revision:mark.revision,at:mark.at}]
      })
      return archiveRecord(origin,'marks','marks/'+name,{name,marks})
    }
    const {id,name,brief,sample,events}=record
    requireThat(record.kind==='browser'&&typeof id==='string'&&/^[a-zA-Z0-9_-]{1,80}$/.test(id),'Invalid legacy project.')
    requireThat(Array.isArray(events)&&events.length>0&&events[0].type==='start'&&events.length<5000&&
      events.every(e=>Number.isSafeInteger(e.at)&&e.at>0),'Invalid legacy event history.')
    let state
    try{
      state=createProject({name,brief,sample:Boolean(sample)},events[0].at)
      state.id=id
      for(const event of events.slice(1))state=replayEvent(state,structuredClone(event))
    }catch{throw blocked('History could not be replayed. The browser copy remains unchanged.')}
    return archiveRecord(origin,'browser','project/'+id,{name,brief,events,step:state.step,
      approvals:state.approved.length,created:events[0].at,updated:events.at(-1).at})
  })
  return db.transaction(()=>imports.map(r=>{
    const value=JSON.parse(r.data)
    const exists=!!db.get('SELECT 1 FROM imported WHERE uid=? AND origin=? AND original=? AND revision=?',uid,r.origin,r.original,r.revision)
    if(save&&!exists)db.run('INSERT INTO imported VALUES (?,?,?,?,?,?)',uid,r.origin,r.original,r.revision,r.data,db.clock())
    return {name:value.name,origin,kind:value.kind,revision:r.revision,exists,count:value.events?.length??value.marks.length,approvals:value.approvals}
  }))
}
export function storePlan(db,uid,snapshot){
  requireThat(db.get('SELECT 1 FROM users WHERE id=? AND disabled=0',uid),'Choose a registered user.')
  const {name,revision}=snapshot
  requireThat(/^[0-9a-f]{40}$/.test(revision)&&typeof name==='string','Choose a pinned offline snapshot.')
  const {records}=indexPlan(snapshot)
  const value=JSON.stringify({name,kind:'plan',snapshot})
  const prior=db.get("SELECT data FROM imported WHERE uid=? AND origin='offline' AND original=? AND revision=?",uid,name,revision)
  if(prior)requireThat(prior.data===value,'This revision was previously imported with different data.')
  else db.run("INSERT INTO imported VALUES (?,'offline',?,?,?,?)",uid,name,revision,value,db.clock())
  return {count:records.size,revision,exists:Boolean(prior)}
}
export function archives(db,user){
  return db.all("SELECT origin,original,revision,created,json_extract(data,'$.kind') kind,json_extract(data,'$.name') name FROM imported WHERE uid=? ORDER BY created DESC",user)
}
export function readArchive(db,user,{origin,original,revision}){
  const row=db.get('SELECT data FROM imported WHERE uid=? AND origin=? AND original=? AND revision=?',user,origin,original,revision)
  if(!row)throw missing()
  return JSON.parse(row.data)
}
export function fromArchive(db,user,ref,stack){
  const archive=readArchive(db,user,ref)
  const {origin,original,revision}=ref
  let seed,link={origin,original,revision,kind:archive.kind}
  if(archive.kind==='plan'){
    const task=archive.snapshot.tasks.find(t=>t.id===ref.task)
    if(!task)throw missing()
    seed=briefFor(task,revision)
    link={...link,task:task.id,pre:task.pre,finish:task.finish??[],status:task.status}
  }else{
    requireThat(archive.kind==='browser','Only a project or task can become an intake.')
    seed=archive
  }
  return db.create({name:seed.name,idea:seed.brief,stack},user,{origin:link})
}
