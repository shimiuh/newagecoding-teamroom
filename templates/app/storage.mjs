import { DatabaseSync } from 'node:sqlite'
import { mkdirSync,realpathSync,lstatSync,chmodSync,existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join,resolve } from 'node:path'
import { emptyList,updateList,RecordError } from './records.mjs'

// Standalone builds use a private, per-application file outside the code tree.
// Reviews and Git bundles contain no personal application data.
export function openList(app){
  if(!/^[a-f0-9]{24}$/.test(app.key))throw Error('Invalid application storage key.')
  const root=resolve(process.env.TEAMROOM_APP_HOME||join(homedir(),'.local','share','teamroom','applications'))
  process.umask(0o077)
  mkdirSync(root,{recursive:true,mode:0o700})
  const stat=lstatSync(root)
  const privateFile=stats=>!stats.isSymbolicLink()&&(!process.getuid||stats.uid===process.getuid()&&!(stats.mode&0o077))
  if(!privateFile(stat)||!stat.isDirectory())throw Error('Use a protected folder owned by this account.')
  const file=join(realpathSync(root),app.key+'.sqlite')
  if(existsSync(file)){
    const old=lstatSync(file)
    if(!privateFile(old)||!old.isFile()||old.nlink!==1)throw Error('Invalid storage file.')
  }
  const db=new DatabaseSync(file)
  chmodSync(file,0o600)
  db.exec('PRAGMA busy_timeout=3000; CREATE TABLE IF NOT EXISTS records(id INTEGER PRIMARY KEY, data TEXT NOT NULL) STRICT;')
  const get=()=>JSON.parse(db.prepare('SELECT data FROM records WHERE id=1').get()?.data||'null')||emptyList()
  function change(op,value,revision){
    db.exec('BEGIN IMMEDIATE')
    try{
      const result=updateList(get(),op,app.tasks,value,revision)
      db.prepare('INSERT OR REPLACE INTO records VALUES (1,?)').run(JSON.stringify(result))
      db.exec('COMMIT')
      return result
    }catch(err){
      db.exec('ROLLBACK')
      if(err instanceof RecordError)throw err
      throw new RecordError('Could not save this item. Refresh the list and check the data folder.',503)
    }
  }
  return {get,change,close:()=>db.close()}
}
