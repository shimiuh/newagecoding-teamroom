import test from 'node:test'
import assert from 'node:assert/strict'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { mkdtempSync,rmSync } from 'node:fs'
import { request } from 'node:http'
import { randomBytes } from 'node:crypto'
import { startWorkspace } from '../service.mjs'
import { fixtureProvider,sample } from './fixtures/bench.mjs'
import { id } from '../lib/errors.mjs'

async function room(t){
  const storage=mkdtempSync(join(tmpdir(),'room-api-'))
  const provider={...fixtureProvider(),localModels:async()=>['demo']}
  const r=await startWorkspace({storage,provider,issueSetup:true,auto:false})
  t.after(async()=>{await r.stop();rmSync(storage,{recursive:true,force:true})})
  const send=async(name,data,token,extra={})=>{
    const res=await fetch(r.url+'/api/'+name,{method:'POST',headers:{Origin:r.url,'Content-Type':'application/json','X-Teamroom':'workspace',
      ...(token?{Authorization:'Bearer '+token}:{}),...extra},body:JSON.stringify(data)})
    return {status:res.status,...await res.json()}
  }
  const create=(invite,login)=>send('register',{login,label:login,invite,password:randomBytes(18).toString('hex')})
  return {...r,send,create}
}
test('coordinator rejects anonymous and cross-origin methods, unsafe Host headers and legacy state paths',async t=>{
  const {url,send}=await room(t)
  const res=await fetch(url)
  assert.equal(res.status,200)
  assert.match(res.headers.get('Content-Security-Policy'),/frame-ancestors 'none'/)
  assert.equal((await send('state',{})).status,403)
  assert.equal((await send('about',{},null,{Origin:'http://localhost:3001'})).status,403)
  assert.equal((await send('about',{},null,{'X-Teamroom':'wrong'})).status,403)
  assert.equal((await send('about',{},null,{'Content-Type':'text/plain'})).status,415)
  for(const file of ['/.state/plan.json','/api/plan','/service.mjs','/workspace.html?token=bad','/app.js','/store.js','/plan.html','/.env']){
    assert.equal((await fetch(url+file)).status,404)
  }
  const status=await new Promise((resolve,reject)=>{
    const req=request(url,{headers:{Host:'unrelated.invalid'}},r=>{r.resume();resolve(r.statusCode)})
    req.on('error',reject)
    req.end()
  })
  assert.equal(status,403)
  assert.equal((await send('register',{body:'X'.repeat(97000)})).status,413)
})

test('membership gates every record, command and export. Revocation applies immediately even to an open tab',async t=>{
  const {setup,send,create,store}=await room(t)
  const lead=await create(setup,'owner')
  const key=id()
  const add=seed=>send('create',{seed,key},lead.token)
  const {id:shared}=await add(sample)
  assert.equal((await add(sample)).id,shared)
  assert.equal((await add({...sample,name:'other'})).status,409)
  const {id:distinct}=await send('create',{seed:{...sample,name:'private fixture'}},lead.token)
  const invite=await send('invite',{id:shared,rev:1,purpose:'operator'},lead.token)
  const operator=await create(invite.code,'partner')
  const state=(await send('state',{id:shared},operator.token))
  assert.equal(state.projects.length,1)
  assert.doesNotMatch(JSON.stringify(state),/private fixture/)
  assert.equal((await send('board',{},operator.token)).status,403)
  assert.equal((await send('board',{},lead.token)).board,null)
  assert.equal((await send('halt',{on:true},operator.token)).status,403)
  assert.equal(store.stopped(),false)
  for(const path of ['state','files','bundle','preview','invite','remove','command','assign','grant','sync','bind']){
    const response=await send(path,{id:distinct,rev:1,action:{type:'message',note:'wrong scope'}},operator.token)
    assert.equal(response.status,404,path)
    assert.doesNotMatch(JSON.stringify(response),/private fixture/)
  }
  assert.equal((await send('grant',{id:shared,rev:2,type:'ollama',model:'demo',consent:false},operator.token)).status,400)
  assert.equal((await send('grant',{id:shared,rev:2,type:'ollama',model:'missing',consent:true},operator.token)).status,409)
  assert.equal((await send('grant',{id:shared,rev:2,type:'ollama',model:'demo',consent:true},operator.token)).status,200)
  assert.equal(store.load(shared).connection,null)
  const p=store.load(shared)
  const grant=store.grants(shared)[0].id
  assert.equal((await send('assign',{id:shared,rev:p.rev,grant},operator.token)).status,403)
  assert.equal((await send('assign',{id:shared,rev:p.rev,grant},lead.token)).status,200)
  const removed=await send('remove',{id:shared,rev:store.load(shared).rev,user:operator.account.id},lead.token)
  assert.equal(removed.status,200)
  assert.equal(store.load(shared).connection,null)
  assert.equal((await send('state',{id:shared},operator.token)).status,404)
  await send('logout',{},operator.token)
  assert.equal((await send('state',{},operator.token)).status,401)
})

test('a direct request cannot invent GitHub approval or promote a protected project',async t=>{
  const {send,create,setup,store,supervisor}=await room(t)
  const user=await create(setup,'lead')
  const p=store.create(sample,user.account.id)
  store.grant(p.id,p.owner,p.rev,'ollama','demo')
  store.edit(p.id,p.owner,2,id(),{type:'start',confirm:true})
  await supervisor.one()
  const approved=store.load(p.id)
  approved.repository={slug:'demo/fixture',id:313}
  store.transaction(()=>store.save(approved,p.owner,'sync',{}))
  const action={type:'approve',gate:'brief',revision:approved.brief.revision,remoteReview:'forged'}
  const res=await send('command',{id:p.id,rev:approved.rev,key:id(),action},user.token)
  assert.equal(res.status,409)
  assert.equal(store.load(p.id).approvals.length,0)
  assert.equal(store.claim(),null)
})
