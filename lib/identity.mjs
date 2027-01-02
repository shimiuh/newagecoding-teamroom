import { claimPlans } from './migration.mjs'
import { randomBytes, timingSafeEqual, scrypt } from 'node:crypto'
import { promisify } from 'node:util'
import { id, text, requireThat, unauthorized, denied, missing, invalidated, blocked } from './errors.mjs'
import { digest, routes, actions } from './contracts.mjs'

const derive=promisify(scrypt)
const random=()=>randomBytes(32).toString('base64url')
const salt=()=>randomBytes(16).toString('hex')
const sessionDuration=12*3600_000
async function verifier(password,seed=salt()){
  requireThat(typeof password==='string' && password.length>=12 && password.length<=200,'Use a passphrase of 12 to 200 characters.')
  const derived=await derive(password,seed,64,{N:32768,r:8,p:3,maxmem:64*1024*1024})
  return seed+'.'+derived.toString('hex')
}
function loginOf(name){
  const login=text(name,'a login',40).toLowerCase()
  requireThat(/^[a-z0-9][a-z0-9._-]{1,39}$/.test(login),'Use 2–40 letters, numbers, dots, dashes or underscores.')
  return login
}
export class Identity {
  constructor(ledger){this.store=ledger; this.attempts=new Map()}
  bootstrap(){
    const s=this.store
    return s.transaction(()=>{
      if(s.get('SELECT 1 FROM users LIMIT 1'))return null
      s.run("DELETE FROM invites WHERE purpose='setup'")
      const token=random()
      s.run('INSERT INTO invites VALUES (?,NULL,NULL,?,?)',digest(token),'setup',s.clock()+60*60_000)
      return token
    })
  }
  invite(actor,project,purpose='member'){
    const s=this.store
    const p=s.load(project,actor)
    if(actor!==p.owner)throw denied()
    requireThat(['member','operator'].includes(purpose),'Select member or operator.')
    if(purpose==='operator' && p.approvals.some(a=>a.current && a.gate!=='release'))throw blocked('Reopen approved work before changing its owner.')
    const token=random()
    s.run('INSERT INTO invites VALUES (?,?,?,?,?)',digest(token),actor,project,purpose,s.clock()+24*3600_000)
    return token
  }
  lookup(token){
    if(typeof token!=='string')throw missing()
    const s=this.store
    const ticket=s.get('SELECT * FROM invites WHERE hash=? AND expires>?',digest(token),s.clock())
    if(!ticket)throw blocked('The invitation is invalid, already used or expired.')
    if(ticket.purpose==='setup' && s.get('SELECT 1 FROM users'))throw denied()
    if(ticket.project && s.load(ticket.project).owner!==ticket.issuer)throw denied()
    return ticket
  }
  redeem(ticket,uid){
    const s=this.store
    requireThat(s.run('DELETE FROM invites WHERE hash=?',ticket.hash).changes===1,'Already used.',409)
    if(!ticket.project)return
    const p=s.load(ticket.project)
    if(s.member(p.id,uid))throw blocked('This person is already a member.')
    s.run('INSERT INTO members VALUES (?,?)',p.id,uid)
    if(ticket.purpose==='operator'){
      if(p.approvals.some(a=>a.current))throw blocked('The project has advanced. Ask the owner for a new membership link.')
      p.routes=routes(p.owner,uid)
      p.epoch++
      s.run("DELETE FROM invites WHERE project=? AND purpose='operator'",p.id)
    }
    s.save(p,uid,'join',{purpose:ticket.purpose})
  }
  async register({login,label,password,invite},googleSubject=null){
    const s=this.store
    login=loginOf(login)
    label=text(label,'a display name',70)
    this.lookup(invite)
    const pass=googleSubject?null:await verifier(password)
    return s.transaction(()=>{
      const ticket=this.lookup(invite)
      if(s.get('SELECT 1 FROM users WHERE login=? OR subject=?',login,googleSubject))throw blocked('This account is already registered. Sign in to join.')
      const uid=id()
      s.run('INSERT INTO users(id,login,label,verifier,subject,admin,created) VALUES (?,?,?,?,?,?,?)',
        uid,login,label,pass,googleSubject,Number(ticket.purpose==='setup'),s.clock())
      this.redeem(ticket,uid)
      if(ticket.purpose==='setup')claimPlans(s,uid)
      return this.issue(uid)
    })
  }
  join(actor,invite){
    return this.store.transaction(()=>this.redeem(this.lookup(invite),actor))
  }
  revoke(actor,project,uid,rev){
    const s=this.store
    return s.transaction(()=>{
      const p=s.load(project,actor)
      if(p.rev!==rev)throw invalidated()
      if(actor!==p.owner||uid===actor)throw denied()
      if(!s.member(project,uid))throw missing()
      s.run('DELETE FROM members WHERE project=? AND uid=?',project,uid)
      s.run('UPDATE grants SET revoked=1 WHERE project=? AND uid=?',project,uid)
      if(!s.connection(p.connection))p.connection=null
      for(const key of actions)if(p.routes[key]===uid)p.routes[key]=p.owner
      if(p.approvals.some(a=>a.current&&a.actor===uid)){
        for(const a of p.approvals)if(a.actor===uid && a.current)a.withdrawnMember=true
        p.stop={code:'membership',reason:'Reopen the product brief and reapprove after the change of responsibilities.'}
      }
      p.paused=p.active
      p.epoch++
      s.save(p,actor,'revoke',{uid})
      return p
    })
  }
  issue(uid){
    const s=this.store
    const token=random()
    const expiry=s.clock()+sessionDuration
    const account=s.get('SELECT id,login,label,admin FROM users WHERE id=? AND disabled=0',uid)
    if(!account)throw unauthorized()
    s.run('DELETE FROM sessions WHERE expires<=?',s.clock())
    s.run('INSERT INTO sessions VALUES (?,?,?)',digest(token),uid,expiry)
    return {token,account,expiry}
  }
  authenticate(token){
    if(typeof token!=='string'||token.length!==43)throw unauthorized()
    const s=this.store
    const user=s.get('SELECT u.id,u.login,u.label,u.admin,u.subject IS NOT NULL AS google FROM users u JOIN sessions s ON s.uid=u.id WHERE s.hash=? AND s.expires>? AND u.disabled=0',digest(token),s.clock())
    if(!user)throw unauthorized()
    return user
  }
  async signIn({login,password}){
    const s=this.store
    const key=loginOf(login)
    const f=this.attempts
    for(const [user,v] of f)if(v.until<=s.clock())f.delete(user)
    const rate=f.get(key)||{count:0,until:s.clock()+60_000}
    requireThat(rate.count<8 && f.size<100,'Wait before trying to sign in again.',429)
    rate.count++
    f.set(key,rate)
    const user=s.get('SELECT * FROM users WHERE login=? AND disabled=0',key)
    const target=user?.verifier
    const candidate=await verifier(password,target?.split('.')[0])
    if(!target||candidate.length!==target.length||!timingSafeEqual(Buffer.from(candidate),Buffer.from(target)))throw unauthorized()
    f.delete(key)
    return this.issue(user.id)
  }
  signInGoogle(subject){
    const user=this.store.get('SELECT id FROM users WHERE subject=? AND disabled=0',text(subject,'a subject',255))
    if(!user)throw blocked('Connect Google from your account or start with a valid invitation.')
    return this.issue(user.id)
  }
  linkGoogle(uid,subject){
    const s=this.store
    text(subject,'a subject',255)
    if(s.get('SELECT 1 FROM users WHERE subject=? OR (id=? AND subject IS NOT NULL)',subject,uid))throw blocked('That account has already been linked.')
    s.run('UPDATE users SET subject=? WHERE id=?',subject,uid)
  }
  signOut(token){this.store.run('DELETE FROM sessions WHERE hash=?',digest(token))}
  revokeSessions(uid){this.store.run('DELETE FROM sessions WHERE uid=?',uid)}
}
