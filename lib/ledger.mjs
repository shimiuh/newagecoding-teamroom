import { markTime } from './activity.mjs'
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync, chmodSync, realpathSync, statSync, lstatSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { id, requireThat, missing, invalidated, blocked } from './errors.mjs'
import { digest } from './contracts.mjs'
import { upcoming, blockJob, command, project, acceptResult, limitsExceeded } from './state.mjs'
import { applyMove, invokesModel } from './execute.mjs'

const schema=String.raw`
CREATE TABLE users(
 id TEXT PRIMARY KEY, login TEXT NOT NULL UNIQUE COLLATE NOCASE, label TEXT NOT NULL, verifier TEXT,
 subject TEXT UNIQUE, admin INTEGER NOT NULL DEFAULT 0, disabled INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL
) STRICT;
CREATE TABLE sessions(
 hash TEXT PRIMARY KEY, uid TEXT NOT NULL REFERENCES users(id), expires INTEGER NOT NULL
) STRICT;
CREATE TABLE invites(
 hash TEXT PRIMARY KEY, issuer TEXT, project TEXT, purpose TEXT NOT NULL, expires INTEGER NOT NULL
) STRICT;
CREATE TABLE projects(
 id TEXT PRIMARY KEY, rev INTEGER NOT NULL, doc TEXT NOT NULL, updated INTEGER NOT NULL
) STRICT;
CREATE TABLE members(
 project TEXT NOT NULL REFERENCES projects(id), uid TEXT NOT NULL REFERENCES users(id), PRIMARY KEY(project,uid)
) STRICT;
CREATE TABLE grants(
 id TEXT PRIMARY KEY, project TEXT NOT NULL REFERENCES projects(id), uid TEXT NOT NULL REFERENCES users(id),
 type TEXT NOT NULL, model TEXT NOT NULL, revoked INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL
) STRICT;
CREATE TABLE history(
 project TEXT NOT NULL REFERENCES projects(id), rev INTEGER NOT NULL, actor TEXT NOT NULL, at INTEGER NOT NULL,
 kind TEXT NOT NULL, payload TEXT NOT NULL, request TEXT, fingerprint TEXT,
 PRIMARY KEY(project,rev), UNIQUE(project,request)
) STRICT;
CREATE TABLE jobs(
 key TEXT PRIMARY KEY, project TEXT NOT NULL REFERENCES projects(id), specification TEXT NOT NULL, status TEXT NOT NULL,
 created INTEGER NOT NULL, available INTEGER NOT NULL, started INTEGER, token TEXT, lease INTEGER,
 attempts INTEGER NOT NULL DEFAULT 0, finished INTEGER, error TEXT, charge INTEGER NOT NULL DEFAULT 0, result TEXT
) STRICT;
CREATE INDEX jobQueue ON jobs(status,available);
CREATE INDEX byProject ON jobs(project,status);
CREATE TABLE changes(
 id TEXT PRIMARY KEY, project TEXT NOT NULL REFERENCES projects(id), job TEXT NOT NULL, run TEXT NOT NULL,
 change TEXT NOT NULL, settled INTEGER NOT NULL DEFAULT 0
) STRICT;
CREATE TABLE outbound(
 id TEXT PRIMARY KEY, project TEXT NOT NULL REFERENCES projects(id), revision INTEGER NOT NULL, event TEXT NOT NULL,
 status TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 0, next INTEGER NOT NULL, lease INTEGER, token TEXT, error TEXT, receipt TEXT
) STRICT;
CREATE TABLE imported(
 uid TEXT NOT NULL REFERENCES users(id), origin TEXT NOT NULL, original TEXT NOT NULL, revision TEXT NOT NULL,
 data TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(uid,origin,original,revision)
) STRICT;
CREATE TABLE config(key TEXT PRIMARY KEY, value TEXT NOT NULL) STRICT;
INSERT INTO config VALUES ('stop','0');
PRAGMA user_version=1;
`

export function privateRoot(path) {
  const base=resolve(path)
  mkdirSync(base,{recursive:true,mode:0o700})
  const dir=realpathSync(base)
  const info=statSync(dir)
  requireThat(!lstatSync(base).isSymbolicLink() && info.uid===process.getuid() && !(info.mode & 0o077),
    'Use a private data directory owned by this OS user with mode 700.')
  return dir
}

const retryable=err=>['offline','model-output'].includes(err.code)
const parse=row=>row && ({...JSON.parse(row.doc),rev:row.rev})
export class Ledger {
  constructor(path,{clock=Date.now}={}){
    this.root=privateRoot(path)
    this.clock=clock
    const dbfile=join(this.root,'ledger.sqlite')
    this.db=new DatabaseSync(dbfile)
    chmodSync(dbfile,0o600)
    this.db.exec('PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=4000;')
    const v=this.get('PRAGMA user_version').user_version
    if(v===0)this.transaction(()=>this.db.exec(schema))
    else if(v>2)throw blocked('Unsupported database version. Restore a compatible backup.')
    if(v<2)this.transaction(()=>this.db.exec('ALTER TABLE grants ADD COLUMN registration TEXT; PRAGMA user_version=2;'))
    this.settle()
  }
  close(){this.db.close()}
  run(sql,...args){return this.db.prepare(sql).run(...args)}
  get(sql,...args){return this.db.prepare(sql).get(...args)}
  all(sql,...args){return this.db.prepare(sql).all(...args)}
  transaction(fn){
    this.db.exec('BEGIN IMMEDIATE')
    try{
      const result=fn()
      if(result?.then)throw Error('Do not wait inside a transaction.')
      this.db.exec('COMMIT')
      return result
    }catch(err){this.db.exec('ROLLBACK');throw err}
  }
  setting(name){return this.get('SELECT value FROM config WHERE key=?',name)?.value}
  set(name,value){this.run('INSERT INTO config(key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value',name,String(value))}
  stopped(){return this.setting('stop')==='1'}
  halt(on){
    this.transaction(()=>{
      this.set('stop',on?'1':'0')
      const at=this.clock()
      if(on){
        this.run("UPDATE jobs SET status='queued',token=NULL,lease=NULL,available=? WHERE status='running'",at)
        this.run("UPDATE outbound SET status='pending',token=NULL,lease=NULL,next=? WHERE status='sending'",at)
      }
    })
  }
  load(project,actor){
    const p=this.get('SELECT * FROM projects WHERE id=?',project)
    if(!p || actor!==undefined && !this.member(project,actor))throw missing()
    return parse(p)
  }
  member(project,actor){
    return Boolean(this.get('SELECT 1 FROM members m JOIN users u ON m.uid=u.id WHERE project=? AND uid=? AND disabled=0',project,actor))
  }
  members(project){
    return this.all('SELECT u.id,u.login,u.label FROM members m JOIN users u ON m.uid=u.id WHERE m.project=? AND u.disabled=0',project)
  }
  projects(actor){
    return this.all('SELECT p.* FROM projects p JOIN members m ON p.id=m.project JOIN users u ON u.id=m.uid WHERE m.uid=? AND u.disabled=0 ORDER BY p.updated DESC',actor).map(parse)
  }
  create(input,actor,opts={}){
    return this.transaction(()=>{
      let creation
      if(opts.request){
        requireThat(typeof opts.request==='string'&&/^[a-zA-Z0-9_-]{10,96}$/.test(opts.request),'Provide a request key.')
        creation='created:'+actor+':'+opts.request
        const existing=this.setting(creation)
        if(existing){
          const saved=JSON.parse(existing)
          if(saved.hash!==digest(input))throw invalidated()
          return this.load(saved.id,actor)
        }
      }
      const p=project(input,actor)
      this.run('INSERT INTO projects VALUES (?,0,?,?)',p.id,'{}',this.clock())
      this.run('INSERT INTO members VALUES (?,?)',p.id,actor)
      p.rev=0
      if(opts.repository)p.repository=opts.repository
      if(opts.origin)p.origin=opts.origin
      this.save(p,actor,'create',{name:p.name})
      if(creation)this.set(creation,JSON.stringify({id:p.id,hash:digest(input)}))
      return p
    })
  }
  save(p,actor,kind,data,request=null,fingerprint=null){
    const time=this.clock()
    markTime(p,time)
    const {rev,...doc}=p
    const next=rev+1
    const changed=this.run('UPDATE projects SET rev=?,doc=?,updated=? WHERE id=? AND rev=?',next,JSON.stringify(doc),time,p.id,rev)
    if(!changed.changes)throw invalidated()
    const body=JSON.stringify(data)
    this.run('INSERT INTO history VALUES (?,?,?,?,?,?,?,?)',p.id,next,actor,time,kind,body,request,fingerprint)
    p.rev=next
    this.schedule(p)
    if(p.repository&&p.active&&!data.asked&&['start','brief','design','initialize','tests','code','repair','review','ci','qa','integrate','release','promote','decide','approve','return','reopen'].includes(kind)){
      // Only allowlisted fields may leave the machine. A private chat message or
      // login credential cannot be copied into a GitHub comment by this queue.
      const task=kind==='decide'?p.decisions.find(d=>d.id===data.id)?.task??null:data.task??null
      const payload={kind,revision:next,phase:p.phase,run:p.run,task,head:p.tasks.find(t=>t.id===task)?.head||null,
        gate:data.gate??null,decision:kind==='decide'?data.id:null,packet:p.packet?.head??null}
      this.run("INSERT INTO outbound(id,project,revision,event,status,next) VALUES (?,?,?,?,'pending',?)",
        digest([p.id,next]),p.id,next,JSON.stringify(payload),time)
    }
  }
  schedule(p){
    const next=upcoming(p)
    const time=this.clock()
    for(const item of this.all("SELECT key FROM jobs WHERE project=? AND status IN ('queued','running')",p.id)){
      if(!next.some(n=>n.key===item.key))this.run("UPDATE jobs SET status='superseded',token=NULL,finished=? WHERE key=?",time,item.key)
    }
    for(const item of next){
      this.run("INSERT OR IGNORE INTO jobs(key,project,specification,status,created,available) VALUES (?,?,?,'queued',?,?)",item.key,p.id,JSON.stringify(item),time,time)
    }
  }
  edit(projectId,user,revision,request,operation,options={}){
    requireThat(typeof request==='string' && /^[a-zA-Z0-9_-]{10,96}$/.test(request),'Provide a request key.')
    return this.transaction(()=>{
      const p=this.load(projectId,user)
      const fingerprint=digest([operation,user])
      const prior=this.get('SELECT fingerprint FROM history WHERE project=? AND request=?',p.id,request)
      if(prior){
        if(prior.fingerprint!==fingerprint)throw invalidated()
        return p
      }
      if(revision!==p.rev)throw invalidated()
      if(operation.type==='approve'&&p.repository && this.waiting(p.id))throw blocked('Wait for GitHub confirmation before approval.')
      command(p,operation,user,{members:this.members(p.id).map(u=>u.id),at:this.clock(),remoteReview:options.remoteReview,pilot:options.pilot})
      if(operation.type==='transfer')this.run('DELETE FROM invites WHERE project=?',p.id)
      const entry=Object.fromEntries(['type','note','gate','task','id','revision','question','checks'].filter(k=>Object.hasOwn(operation,k)).map(k=>[k,operation[k]]))
      this.save(p,user,operation.type,entry,request,fingerprint)
      return p
    })
  }
  waiting(project){
    return !!this.get("SELECT 1 FROM outbound WHERE project=? AND status<>'sent' LIMIT 1",project)
  }
  connection(id){
    return id?this.get("SELECT g.* FROM grants g JOIN users u ON g.uid=u.id JOIN members m ON m.uid=g.uid AND m.project=g.project WHERE g.id=? AND g.revoked=0 AND u.disabled=0",id):null
  }
  grant(project,user,revision,type,model,registration=null){
    return this.transaction(()=>{
      const p=this.load(project,user)
      if(revision!==p.rev)throw invalidated()
      requireThat(['ollama','personal'].includes(type) && typeof model==='string' && /^[a-zA-Z0-9:._/-]{1,110}$/.test(model),'Invalid provider.')
      const key=id()
      requireThat(type==='personal'?typeof registration==='string'&&registration.length===36:registration===null,'Select the registered account for this project.')
      this.run('INSERT INTO grants(id,project,uid,type,model,created,registration) VALUES (?,?,?,?,?,?,?)',key,project,user,type,model,this.clock(),registration)
      if(user===p.owner&&!p.connection){
        p.connection=key
        p.epoch++
      }
      this.save(p,user,'connection',{type,model})
      return {key,p}
    })
  }
  useGrant(project,user,revision,key,revoke=false){
    return this.transaction(()=>{
      const p=this.load(project,user)
      if(revision!==p.rev)throw invalidated()
      const grant=this.connection(key)
      if(!grant||grant.project!==project)throw missing()
      requireThat(revoke?grant.uid===user||p.owner===user:p.owner===user,'This connection belongs to a different user.',403)
      if(revoke){
        this.run('UPDATE grants SET revoked=1 WHERE id=?',key)
        if(p.connection===key){p.connection=null;p.paused=p.active}
      }else p.connection=key
      p.epoch++
      this.save(p,user,revoke?'revoke':'connection',{model:grant.model})
      return p
    })
  }
  grants(project){return this.all('SELECT id,uid,type,model,created FROM grants WHERE project=? AND revoked=0 ORDER BY created',project)}
  disconnect(actor,registration){
    this.transaction(()=>{
      for(const grant of this.all('SELECT * FROM grants WHERE uid=? AND registration=? AND revoked=0',actor,registration)){
        const p=this.load(grant.project)
        this.run('UPDATE grants SET revoked=1 WHERE id=?',grant.id)
        if(p.connection===grant.id){p.connection=null;p.paused=p.active;p.epoch++}
        this.save(p,actor,'revoke',{model:grant.model})
      }
    })
  }
  valid(lease){
    return !this.stopped()&&!!this.get("SELECT 1 FROM jobs WHERE key=? AND status='running' AND token=? AND lease>?",lease.job.key,lease.token,this.clock())
  }
  heartbeat(lease){
    if(!this.valid(lease))return false
    return this.run('UPDATE jobs SET lease=? WHERE key=? AND token=?',this.clock()+lease.ttl,lease.job.key,lease.token).changes===1
  }
  claim(ttl=90000){
    if(this.stopped())return null
    this.settle()
    return this.transaction(()=>{
      const time=this.clock()
      if(this.stopped())return null
      this.run("UPDATE jobs SET status='queued',token=NULL,lease=NULL WHERE status='running' AND lease<=?",time)
      // One mutating worker per project. Other projects and unrelated tasks
      // continue even if a human answer is pending on this task.
      const jobs=this.all("SELECT * FROM jobs j WHERE status='queued' AND available<=? AND NOT EXISTS (SELECT 1 FROM jobs x WHERE x.project=j.project AND x.status='running') AND NOT EXISTS (SELECT 1 FROM outbound o WHERE o.project=j.project AND o.status<>'sent') AND NOT EXISTS (SELECT 1 FROM changes c WHERE c.project=j.project AND c.settled=0) ORDER BY available,created LIMIT 50",time)
      for(const row of jobs){
        const p=this.load(row.project)
        const job=upcoming(p).find(j=>j.key===row.key)
        if(!job){
          this.run("UPDATE jobs SET status='superseded',finished=? WHERE key=?",time,row.key)
          continue
        }
        const grant=this.connection(p.connection)
        const issue=!grant || grant.project!==p.id?'The assigned provider is no longer authorized.':limitsExceeded(p)
        if(issue || row.attempts>=4){
          const reason=issue||'Worker restart limit reached. Check the environment.'
          blockJob(p,job,blocked(reason))
          this.run("UPDATE jobs SET status='blocked',error=?,finished=? WHERE key=?",reason,time,row.key)
          this.save(p,'system','blocked',{task:job.task,reason})
          continue
        }
        const token=id()
        const charge=invokesModel(job.kind)?1:0
        this.run("UPDATE jobs SET status='running',started=?,attempts=attempts+1,token=?,lease=?,charge=charge+?,specification=json_set(specification,'$.grant',?) WHERE key=?",time,token,time+ttl,charge,grant.id,row.key)
        if(charge){
          p.usage.calls++
          this.run("UPDATE projects SET doc=json_set(doc,'$.usage.calls',?) WHERE id=?",p.usage.calls,p.id)
        }
        const correction=row.error?.startsWith('Draft correction required. ')?row.error.slice(27):undefined
        return {job,p,connection:grant,token,ttl,started:time,attempt:{at:row.created,number:row.attempts+1,correction}}
      }
      return null
    })
  }
  settle(){
    for(const row of this.all('SELECT * FROM changes WHERE settled=0 ORDER BY rowid')){
      this.transaction(()=>{
        if(this.get('SELECT settled FROM changes WHERE id=?',row.id)?.settled)return
        applyMove(this.root,row.run,JSON.parse(row.change))
        this.run('UPDATE changes SET settled=1 WHERE id=?',row.id)
      })
    }
  }
  finish(lease,{result,error,tokens}){
    const accepted=this.transaction(()=>{
      if(!this.valid(lease))return false
      const {job,attempt}=lease
      const time=this.clock()
      const p=this.load(job.project)
      if(!upcoming(p).some(j=>j.key===job.key))return false
      const elapsed=Math.max(0,time-lease.started)
      p.usage.ms+=elapsed
      if(invokesModel(job.kind)){
        if(Number.isFinite(tokens)&&tokens>=0)p.usage.tokens+=tokens
        else p.usage.unreported++
      }
      if(error&&retryable(error)&&attempt.number<3){
        const reason=(error.code==='model-output'?'Draft correction required. ':'')+error.message
        this.run("UPDATE jobs SET status='queued',available=?,token=NULL,lease=NULL,error=? WHERE key=?",time+1000*2**attempt.number,reason,job.key)
        this.save(p,'system','usage',{task:job.task,retry:attempt.number})
        return true
      }
      const failed=!!error
      if(failed)blockJob(p,job,error)
      else{
        acceptResult(p,job,result,time)
        if(result.move)this.run('INSERT INTO changes(id,project,job,run,change) VALUES (?,?,?,?,?)',id(),p.id,job.key,p.run,JSON.stringify(result.move))
      }
      this.run('UPDATE jobs SET status=?,finished=?,token=NULL,lease=NULL,error=?,result=? WHERE key=?',
        failed?'blocked':result.evidence?.passed===false?'returned':'complete',time,error?.message??null,
        failed?null:JSON.stringify(result),job.key)
      this.save(p,job.agent,failed?'blocked':job.kind,
        {task:job.task,job:job.key,attempt:attempt.number,ms:elapsed,tokens:tokens??null,head:result?.head,reason:error?.message,asked:Boolean(result?.question)})
      return true
    })
    if(accepted)this.settle()
    return accepted
  }
  jobs(project,limit=60){
    return this.all('SELECT key,specification,status,created,started,finished,attempts,error,charge FROM jobs WHERE project=? ORDER BY rowid DESC LIMIT ?',project,limit)
      .map(({specification,...row})=>({...row,...JSON.parse(specification)}))
  }
  history(project,limit=100){
    return this.all('SELECT rev,at,actor,kind,payload FROM history WHERE project=? ORDER BY rev DESC LIMIT ?',project,limit)
      .map(({payload,...row})=>({...row,data:JSON.parse(payload)}))
  }
}
