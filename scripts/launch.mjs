import { writeFileSync,renameSync,existsSync,unlinkSync } from 'node:fs'
import { join } from 'node:path'
import { execFile } from 'node:child_process'
import { dataHome,backup,restore } from '../lib/recovery.mjs'
import { Ledger } from '../lib/ledger.mjs'
import { Identity } from '../lib/identity.mjs'
import { storePlan } from '../lib/migration.mjs'
import { readFileSync } from 'node:fs'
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
export async function launch(startWorkspace){
  process.umask(0o077)
  const port=Number(process.env.TEAMROOM_PORT||4390)
  const open=process.argv.includes('--open')
  const root=dataHome()
  const config={googleId:process.env.TEAMROOM_GOOGLE_CLIENT_ID,googleSecret:process.env.TEAMROOM_GOOGLE_CLIENT_SECRET}
  const existing=await fetch('http://127.0.0.1:'+port+'/health',{redirect:'error',signal:AbortSignal.timeout(1500)}).then(r=>r.json()).catch(()=>null)
  if(existing){
    const page=join(root,'Open Teamroom.html')
    if(existing.service!=='Teamroom'||!existsSync(page))throw Error('Port busy. Choose a separate TEAMROOM_PORT and TEAMROOM_HOME.')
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
  const cleanup=setInterval(()=>{
    room.store.run('DELETE FROM invites WHERE expires<=?',Date.now())
    if(!room.store.get("SELECT 1 FROM invites WHERE purpose='setup'")){
      entryFile(room.store.root,room.url)
      clearInterval(cleanup)
    }
  },15000)
  const shutdown=async()=>{
    clearInterval(cleanup)
    await room.stop()
    if(existsSync(page))unlinkSync(page)
  }
  process.once('SIGINT',shutdown)
  process.once('SIGTERM',shutdown)
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  process.umask(0o077)
  const [action,file,value,checksum]=process.argv.slice(2)
  if(action==='restore')console.log(restore(file,value,checksum))
  else{
    const db=new Ledger(dataHome())
    try{
      if(action==='backup')console.log(backup(db,file))
      else if(action==='owner'){
        const code=new Identity(db).bootstrap()
        if(!code)throw Error('An account already exists. Sign in instead.')
        const port=Number(process.env.TEAMROOM_PORT||4390)
        console.log('Open '+entryFile(db.root,'http://127.0.0.1:'+port,code))
      }else if(action==='plan'){
        const user=db.get('SELECT id FROM users WHERE login=? AND disabled=0',value)
        if(!user)throw Error('Select an active local user.')
        console.log(storePlan(db,user.id,JSON.parse(readFileSync(file,'utf8'))))
      }else throw Error('Choose owner, plan, backup or restore.')
    }finally{db.close()}
  }
}
