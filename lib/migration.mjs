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
// Optional supporting notes belong to one user and one exact source revision.
// They do not become part of a task brief, agent context or shared repository.
const findingsKey=(uid,name,revision)=>'private-findings:'+digest([uid,name,revision])
function sourceFindings(snapshot,notes){
  if(notes===undefined)return
  requireThat(notes?.revision===snapshot.revision&&Array.isArray(notes.items)&&notes.items.length<=5000,
    'Choose supporting notes for this exact plan revision.')
  const ids=new Set(snapshot.tasks.map(t=>t.id))
  let links=0
  const cleaned=notes.items.map(row=>{
    requireThat(Array.isArray(row?.ids)&&row.ids.length>0&&row.ids.every(key=>typeof key==='string'&&ids.has(key))&&
      new Set(row.ids).size===row.ids.length,'Each supporting note must name known tasks once.')
    links+=row.ids.length
    requireThat(links<=25000,'Too many links in the notes file.')
    return {ids:row.ids,text:text(row.text,'a supporting note',4000),source:text(row.source,'a source reference',600)}
  })
  const value=JSON.stringify(cleaned)
  requireThat(Buffer.byteLength(value)<=2_000_000,'Choose a notes file under 2 MB.')
  return value
}
function attachFindings(db,key,items){
  if(items===undefined)return
  const prior=db.setting(key)
  if(prior===undefined)db.set(key,items)
  else requireThat(prior===items,'Different notes already exist for this revision. Preserve the original evidence.')
}
export function storePlan(db,uid,snapshot,notes){
  return db.transaction(()=>savePlan(db,uid,snapshot,sourceFindings(snapshot,notes)))
}
function savePlan(db,uid,snapshot,items){
  requireThat(db.get('SELECT 1 FROM users WHERE id=? AND disabled=0',uid),'Choose a registered user.')
  const {name,revision}=snapshot
  requireThat(/^[0-9a-f]{40}$/.test(revision)&&typeof name==='string','Choose a pinned offline snapshot.')
  const {records}=indexPlan(snapshot)
  const value=JSON.stringify({name,kind:'plan',snapshot})
  const prior=db.get("SELECT data FROM imported WHERE uid=? AND origin='offline' AND original=? AND revision=?",uid,name,revision)
  if(prior)requireThat(prior.data===value,'This revision was previously imported with different data.')
  else db.run("INSERT INTO imported VALUES (?,'offline',?,?,?,?)",uid,name,revision,value,db.clock())
  attachFindings(db,findingsKey(uid,name,revision),items)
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

// An OS owner may prepare local archives before account creation. Only the
// one-time setup invitation may claim them. They have no GitHub destination.
const prepared='private-onboarding:'
const pendingFindings=key=>'notes:'+key
export function preparePlan(db,snapshot,notes){
  const {name,revision}=snapshot
  requireThat(/^[0-9a-f]{40}$/.test(revision)&&typeof name==='string'&&name.trim().length,'Choose a pinned offline snapshot.')
  const {records}=indexPlan(snapshot)
  const items=sourceFindings(snapshot,notes)
  const key=prepared+digest([name,revision])
  const data=JSON.stringify(snapshot)
  requireThat(Buffer.byteLength(data)<=10_000_000,'Choose an archive under 10 MB.')
  return db.transaction(()=>{
    requireThat(!db.get('SELECT 1 FROM users'),'Use the plan command for a registered user.')
    const old=db.setting(key)
    if(old&&old!==data)throw blocked('Different data was prepared under the same source revision.')
    attachFindings(db,pendingFindings(key),items)
    if(!old)db.set(key,data)
    return {tasks:snapshot.tasks.length,count:records.size,exists:!!old}
  })
}
export function claimPlans(db,uid){
  requireThat(db.get('SELECT 1 FROM users WHERE id=? AND admin=1 AND disabled=0',uid),'Owner required.')
  for(const record of db.all('SELECT key,value FROM config WHERE key LIKE ?',prepared+'%')){
    const notes=pendingFindings(record.key)
    savePlan(db,uid,JSON.parse(record.value),db.setting(notes))
    db.run('DELETE FROM config WHERE key IN (?,?)',record.key,notes)
  }
}
const labelKey=(uid,ref)=>'private-labels:'+digest([uid,ref.origin,ref.original,ref.revision])
export function archiveView(db,uid,ref){
  const archive=readArchive(db,uid,ref)
  if(archive.kind!=='plan')return archive
  const raw=db.setting(labelKey(uid,ref))||'[]'
  const marks=new Map(JSON.parse(raw))
  // Exact-revision historical marks provide an initial view. A saved null
  // explicitly clears a previous mark without modifying its source export.
  for(const row of db.all("SELECT data FROM imported WHERE uid=? AND json_extract(data,'$.kind')='marks' AND json_extract(data,'$.name')=? ORDER BY created DESC",uid,archive.name)){
    for(const [key,mark] of JSON.parse(row.data).marks){
      if(mark.revision===ref.revision&&!marks.has(key))marks.set(key,mark)
    }
  }
  const items=[...marks].filter(([,m])=>m)
  const findings=JSON.parse(db.setting(findingsKey(uid,archive.name,archive.snapshot.revision))||'[]')
  return {...archive,findings,marks:items,version:digest([raw,items,findings])}
}

export function markPlan(db,uid,{ref,version,task,section='tasks',status,note}){
  return db.transaction(()=>{
    const archive=archiveView(db,uid,ref)
    const row=archive.kind==='plan'&&typeof section==='string'&&typeof task==='string'&&indexPlan(archive.snapshot).get(section,task)
    requireThat(row&&row.id===task&&row.section===section,'Choose a record in this plan.')
    requireThat(archive.version===version,'The private review changed. Reopen the plan before saving.',409,'stale')
    requireThat(['done','missing','partial','review',''].includes(status)&&typeof note==='string'&&
      note.length<=800&&!note.includes('\0'),'Choose a mark and a short note.')
    requireThat(status||!note.trim(),'Choose a mark to save a note, or clear both fields.')
    const key=labelKey(uid,ref)
    const entries=new Map(JSON.parse(db.setting(key)||'[]'))
    const mark=status?{status,note:note.trim(),revision:ref.revision,at:new Date(db.clock()).toISOString()}:null
    entries.set(row.key,mark)
    db.set(key,JSON.stringify([...entries]))
    const current=archiveView(db,uid,ref)
    return {version:current.version,marks:current.marks}
  })
}
