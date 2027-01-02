import { DatabaseSync } from 'node:sqlite'
import { join,resolve,relative,dirname } from 'node:path'
import { homedir } from 'node:os'
import { createHash } from 'node:crypto'
import { readFileSync,writeFileSync,existsSync,mkdirSync,statSync,lstatSync,realpathSync,chmodSync } from 'node:fs'
import { Ledger,privateRoot } from './ledger.mjs'
import { Repository } from './repository.mjs'
import { requireThat,blocked } from './errors.mjs'

export const dataHome=()=>process.env.TEAMROOM_HOME||join(homedir(),process.platform==='darwin'?'Library/Application Support/Teamroom':'.local/share/teamroom','workspace')
const sha=data=>createHash('sha256').update(data).digest('hex')
const name=/^([0-9a-f-]{36})\.bundle$/
function empty(target){
  const dir=resolve(target)
  let path=dir
  while(path!==dirname(path)){
    requireThat(!existsSync(join(path,'.git')),'Keep recovery data outside source control.')
    path=dirname(path)
  }
  if(existsSync(dir))throw blocked('Choose a new recovery directory. Existing files will never be replaced.')
  mkdirSync(dir,{recursive:true,mode:0o700})
  return privateRoot(dir)
}
function verified(base,file,hash){
  const path=join(base,file)
  requireThat(lstatSync(path).isFile() && realpathSync(path)===path && !(statSync(path).mode&0o077),'Unexpected recovery file.')
  const bytes=readFileSync(path)
  if(hash)requireThat(sha(bytes)===hash,'Backup integrity check failed.')
  return bytes
}
// The runner must be stopped before making a consistent Git and database copy.
export function backup(store,target){
  requireThat(store.stopped(),'Use the workspace stop control before making a backup.')
  store.settle()
  requireThat(relative(store.root,resolve(target)).startsWith('..'),'Keep the backup outside the data directory.')
  const out=empty(target)
  const ledger='ledger.sqlite'
  const path=join(out,ledger)
  store.run('VACUUM INTO ?',path)
  chmodSync(path,0o600)
  const db=new DatabaseSync(path)
  const receipt={format:1,created:Date.now(),files:{},revisions:{}}
  try{
    db.exec("PRAGMA secure_delete=ON; PRAGMA journal_mode=DELETE; BEGIN IMMEDIATE; DELETE FROM sessions; DELETE FROM invites; UPDATE grants SET revoked=1; DELETE FROM config WHERE key LIKE 'plans:%' OR key LIKE 'account:%' OR key IN ('agent-host','launch-host'); UPDATE jobs SET token=NULL,lease=NULL; UPDATE outbound SET token=NULL,lease=NULL; COMMIT; VACUUM;")
    const runs=new Set()
    for(const row of db.prepare('SELECT id,rev,doc FROM projects').all()){
      const p=JSON.parse(row.doc)
      receipt.revisions[row.id]=row.rev
      if(p.base)runs.add(p.run)
      for(const a of p.archives)if(a.tasks?.some(t=>t.head)||a.packet||a.base)runs.add(a.run)
    }
    for(const run of runs){
      requireThat(existsSync(join(store.root,'repositories',run+'.git','HEAD')),'Required Git history is missing.')
      const repo=new Repository(store.root,run)
      requireThat(repo.verify().main,'No main branch.')
      const bundle=repo.bundle()
      const file=run+'.bundle'
      writeFileSync(join(out,file),bundle,{mode:0o600,flag:'wx'})
      receipt.files[file]=sha(bundle)
    }
  }finally{db.close()}
  receipt.files[ledger]=sha(verified(out,ledger))
  for(const row of store.all('SELECT id,rev FROM projects'))requireThat(receipt.revisions[row.id]===row.rev,'Workspace changed. Repeat the backup to a new directory.')
  requireThat(store.stopped(),'The worker restarted. Repeat the backup.')
  const manifest=Buffer.from(JSON.stringify(receipt,null,2)+'\n')
  writeFileSync(join(out,'manifest.json'),manifest,{mode:0o600,flag:'wx'})
  return {directory:out,checksum:sha(manifest),projects:Object.keys(receipt.revisions).length,repositories:Object.keys(receipt.files).length-1}
}
export function restore(source,target,checksum){
  requireThat(existsSync(source),'Choose an existing backup.')
  const base=privateRoot(source)
  requireThat(/^[a-f0-9]{64}$/.test(checksum),'Provide the trusted manifest checksum.')
  const manifest=JSON.parse(verified(base,'manifest.json',checksum))
  requireThat(manifest.format===1 && Object.hasOwn(manifest.files,'ledger.sqlite'),'Unsupported backup format.')
  const files=Object.keys(manifest.files)
  for(const file of files){
    requireThat((file==='ledger.sqlite'||name.test(file))&&/^[a-f0-9]{64}$/.test(manifest.files[file]),'Unexpected artifact.')
    verified(base,file,manifest.files[file])
  }
  const out=empty(target)
  writeFileSync(join(out,'ledger.sqlite'),verified(base,'ledger.sqlite',manifest.files['ledger.sqlite']),{mode:0o600,flag:'wx'})
  const store=new Ledger(out)
  try{
    store.halt(true)
    requireThat(store.get('PRAGMA integrity_check').integrity_check==='ok'&&!store.all('PRAGMA foreign_key_check').length,'Damaged ledger.')
    for(const file of files.filter(f=>name.test(f))){
      const repo=new Repository(out,file.slice(0,-7))
      const path=join(base,file)
      repo.git(['bundle','verify',path])
      repo.git(['fetch','--no-tags',path,'refs/heads/*:refs/heads/*'])
      repo.verify()
    }
    store.transaction(()=>{
      for(const row of store.all('SELECT id FROM projects')){
        const p=store.load(row.id)
        requireThat(p.rev===manifest.revisions[row.id],'Revision mismatch.')
        if(p.base){
          const repo=new Repository(out,p.run)
          requireThat(repo.head('main')===p.main&&repo.head('develop')===p.base,'Unexpected restored branch state.')
          for(const t of p.tasks)if(t.head)requireThat(repo.head(t.branch)===t.head,'Unexpected restored task branch.')
        }
        p.connection=null
        p.paused=p.active
        p.epoch++
        if(p.repository)p.repository.reconcile=true
        store.save(p,'system','restore',{archivedRevision:p.rev})
      }
      store.run("UPDATE outbound SET status='held',error='Inspect remote state after restoring a backup.' WHERE status<>'sent'")
    })
    return {directory:out,projects:Object.keys(manifest.revisions).length,stopped:true}
  }finally{store.close()}
}
