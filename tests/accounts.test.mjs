import {test} from 'node:test'
import assert from 'node:assert/strict'
import {bench,sample} from './fixtures/bench.mjs'
import {randomBytes} from 'node:crypto'
import {id} from '../lib/errors.mjs'

test('project membership and AI grants are scoped, reversible and never implied by an admin flag',async t=>{
  const b=bench(t)
  const {identity:auth,ledger:db,lead}=b
  const privateProject=db.create(sample,lead)
  const other=db.create({...sample,name:'Different organization'},b.partner)
  const pass=randomBytes(24).toString('hex')
  const invite=auth.invite(lead,privateProject.id,'operator')
  const {account,token}=await auth.register({login:'pilot-user',label:'Pilot user',password:pass,invite})
  assert.equal(auth.authenticate(token).id,account.id)
  assert.equal(auth.bootstrap(),null)
  await assert.rejects(()=>auth.register({login:'bad-copy',label:'other',password:pass,invite}))
  await assert.rejects(()=>auth.signIn({login:account.login,password:pass+'bad'}))
  const btoken=(await auth.signIn({login:account.login,password:pass})).token
  auth.signOut(token)
  assert.throws(()=>auth.authenticate(token))
  assert.equal(auth.authenticate(btoken).id,account.id)
  assert.equal(db.projects(account.id).length,1)
  assert.throws(()=>db.load(other.id,lead))
  assert.throws(()=>db.load(other.id,account.id))
  assert.equal(db.load(privateProject.id,lead).routes.release,lead)
  assert.equal(db.load(privateProject.id,lead).routes.questions,account.id)
  const rev=db.load(privateProject.id,account.id).rev
  const grant=db.grant(privateProject.id,account.id,rev,'ollama','test')
  assert.throws(()=>db.useGrant(other.id,b.partner,other.rev,grant.key))
  db.useGrant(privateProject.id,lead,grant.p.rev,grant.key)
  auth.revoke(lead,privateProject.id,account.id,db.load(privateProject.id).rev)
  assert.throws(()=>db.load(privateProject.id,account.id))
  assert.equal(db.connection(grant.key),undefined)
  assert.equal(db.projects(account.id).length,0)
  assert.ok(!JSON.stringify(db.history(privateProject.id)).includes(pass))
})
test('session expiry and disabled identities prevent access, including after linking Google',t=>{
  let clock=1
  const b=bench(t,{clock:()=>clock})
  const user=b.partner
  const auth=b.identity
  const sub=id()
  auth.linkGoogle(user,sub)
  const {token}=auth.signInGoogle(sub)
  assert.throws(()=>auth.linkGoogle(b.lead,sub))
  assert.throws(()=>auth.signInGoogle(id()))
  assert.equal(auth.authenticate(token).google,1)
  clock+=86400_000
  assert.throws(()=>auth.authenticate(token))
  b.ledger.run('UPDATE users SET disabled=1 WHERE id=?',user)
  assert.throws(()=>auth.signInGoogle(sub))
})
