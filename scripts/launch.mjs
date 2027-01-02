import { createHmac } from 'node:crypto'
import { DatabaseSync } from 'node:sqlite'
import { writeFileSync,renameSync,existsSync,unlinkSync,lstatSync,readFileSync,openSync,fstatSync,closeSync,constants } from 'node:fs'
import { join } from 'node:path'
import { execFile } from 'node:child_process'
import { dataHome,backup,restore } from '../lib/recovery.mjs'
import { Ledger,privateRoot } from '../lib/ledger.mjs'
import { Identity } from '../lib/identity.mjs'
import { preparePlan,storePlan } from '../lib/migration.mjs'
import { id } from '../lib/errors.mjs'
import { pathToFileURL } from 'node:url'

function entryFile(root,url,code){
  const path=join(root,'Open Teamroom.html')
  const temp=join(root,id()+'.html')
  const link=url+'/'+(code?'#invite='+code:'')
  const contents='<!doctype html><meta charset="utf-8"><meta name="referrer" content="no-referrer"><meta http-equiv="refresh" content="0;url='+link+'"><title>Teamroom</title><a href="'+link+'">Open Teamroom</a>'
  writeFileSync(temp,contents,{mode:0o600,flag:'wx'})
  renameSync(temp,path)
  return path
}
// Reopening the launcher is an OS-user action. A listening HTTP service
// alone is never sufficient to receive a fresh owner invitation.
export async function reopen(root,port){
  if(!Number.isInteger(port)||port<1||port>65535)throw Error('Choose a local port.')
  const url='http://127.0.0.1:'+port
  const challenge=id()
  let response
  try{
    response=await fetch(url+'/health',{headers:{'X-Teamroom-Launch':challenge},redirect:'error',signal:AbortSignal.timeout(1800)})
  }catch(e){
    if(e.cause?.code==='ECONNREFUSED')return null
    throw Error('Local port did not respond. Check the running workspace.')
  }
  const existing=await response.json().catch(()=>null)
  const busy='Port busy or a different workspace is running. Check TEAMROOM_PORT and TEAMROOM_HOME.'
  if(existing?.service!=='Teamroom'||!existing.proof||!existsSync(join(root,'ledger.sqlite')))throw Error(busy)
  const check=new DatabaseSync(join(privateRoot(root),'ledger.sqlite'),{readOnly:true})
  let key
  try{
    key=check.prepare("SELECT value FROM config WHERE key='launch-host'").get()?.value
    if(!key||createHmac('sha256',key).update(url+'/'+challenge).digest('hex')!==existing.proof)throw Error(busy)
  }finally{check.close()}
  const db=new Ledger(root)
  try{
    if(db.setting('launch-host')!==key)throw Error(busy)
    const path=join(db.root,'Open Teamroom.html')
    if(db.get('SELECT 1 FROM users'))return entryFile(db.root,url)
    const identity=new Identity(db)
    const file=lstatSync(path,{throwIfNoEntry:false})
    if(file&&(!file.isFile()||file.uid!==process.getuid()||file.size>4000||file.mode&0o077))throw Error('Inspect the private launcher file.')
    const existingCode=file&&readFileSync(path,'utf8').match(/#invite=([-_a-zA-Z0-9]{43})/)?.[1]
    if(existingCode){
      let valid
      try{valid=identity.lookup(existingCode)}catch{}
      if(valid?.purpose==='setup'&&valid.expires>db.clock()+60000)return entryFile(db.root,url,existingCode)
    }
    return entryFile(db.root,url,identity.bootstrap())
  }finally{db.close()}
}

export async function launch(startWorkspace){
  process.umask(0o077)
  const port=Number(process.env.TEAMROOM_PORT||4390)
  const open=process.argv.includes('--open')
  const root=dataHome()
  const config={googleId:process.env.TEAMROOM_GOOGLE_CLIENT_ID,googleSecret:process.env.TEAMROOM_GOOGLE_CLIENT_SECRET}
  const existing=await reopen(root,port)
  if(existing){
    const page=existing
    if(open&&process.platform==='darwin')execFile('/usr/bin/open',[page])
    console.log('Teamroom is already running. Open '+page)
    return
  }
  const connectorFactory=process.env.TEAMROOM_GITHUB_CONFIG?
    (await import('../lib/github.mjs')).fromConfig(process.env.TEAMROOM_GITHUB_CONFIG):null
  const room=await startWorkspace({storage:root,port,config,connectorFactory,issueSetup:true})
  const page=entryFile(room.store.root,room.url,room.setup)
  console.log('Teamroom is running at '+room.url)
  if(room.setup)console.log('Create the first account within an hour by opening the private file '+page)
  if(open&&process.platform==='darwin')execFile('/usr/bin/open',[page])
  let hadSetup=Boolean(room.setup)
  const cleanup=setInterval(()=>{
    room.store.run('DELETE FROM invites WHERE expires<=?',Date.now())
    const pending=Boolean(room.store.get("SELECT 1 FROM invites WHERE purpose='setup'"))
    if(hadSetup&&!pending)entryFile(room.store.root,room.url)
    hadSetup=pending
    if(!pending&&room.store.get('SELECT 1 FROM users'))clearInterval(cleanup)
  },15000)
  const shutdown=async()=>{
    clearInterval(cleanup)
    await room.stop()
    if(existsSync(page))unlinkSync(page)
  }
  process.once('SIGINT',shutdown)
  process.once('SIGTERM',shutdown)
}

export function privateSource(file,limit=10_000_000){
  const fd=openSync(file,constants.O_RDONLY|constants.O_NOFOLLOW|constants.O_NONBLOCK)
  try{
    const stat=fstatSync(fd)
    if(!stat.isFile()||stat.uid!==process.getuid()||stat.mode&0o077||stat.size>limit)throw Error('Choose a small owner-only regular file.')
    const bytes=readFileSync(fd)
    if(bytes.length>limit)throw Error('Source is too large.')
    return JSON.parse(bytes.toString('utf8'))
  }catch{
    throw Error('Choose an owner-only regular JSON file within the size limit.')
  }finally{closeSync(fd)}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  process.umask(0o077)
  const [action,file,value,checksum]=process.argv.slice(2)
  if(action==='restore')console.log(restore(file,value,checksum))
  else if(action==='owner'){
    const page=await reopen(dataHome(),Number(process.env.TEAMROOM_PORT||4390))
    if(!page)throw Error('Start the workspace first.')
    console.log('Open '+page)
  }else{
    const db=new Ledger(dataHome())
    try{
      if(action==='backup')console.log(backup(db,file))
      else if(action==='prepare-plan'){
        console.log(preparePlan(db,privateSource(file),value?privateSource(value,2_000_000):undefined))
      }else if(action==='plan'){
        const user=db.get('SELECT id FROM users WHERE login=? AND disabled=0',value)
        if(!user)throw Error('Select an active local user.')
        console.log(storePlan(db,user.id,privateSource(file),checksum?privateSource(checksum,2_000_000):undefined))
      }else throw Error('Choose owner, prepare-plan, plan, backup or restore.')
    }finally{db.close()}
  }
}
