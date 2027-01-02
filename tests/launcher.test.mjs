import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync,readFileSync,rmSync,lstatSync,existsSync,writeFileSync,symlinkSync,chmodSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { randomBytes } from 'node:crypto'
import { startWorkspace } from '../service.mjs'
import { privateSource,reopen } from '../scripts/launch.mjs'

async function open(t){
  const storage=mkdtempSync(join(tmpdir(),'room-launch-'))
  const r=await startWorkspace({storage,issueSetup:true,auto:false})
  t.after(async()=>{await r.stop();rmSync(storage,{force:true,recursive:true})})
  return {...r,storage,port:r.server.address().port}
}
test('private launcher renews expired setup only on the matching live workspace',async t=>{
  const a=await open(t),b=await open(t)
  await assert.rejects(reopen(a.storage,b.port),/different workspace/)
  assert.equal(existsSync(join(a.storage,'Open Teamroom.html')),false)
  const path=await reopen(a.storage,a.port)
  assert.equal(lstatSync(path).mode&0o777,0o600)
  const code=()=>readFileSync(path,'utf8').match(/#invite=([-\w]+)/)?.[1]
  const initial=code()
  assert.ok(initial&&a.identity.lookup(initial).purpose==='setup')
  await reopen(a.storage,a.port)
  assert.ok(code()===initial)
  a.store.run("UPDATE invites SET expires=0 WHERE purpose='setup'")
  await reopen(a.storage,a.port)
  assert.ok(code()&&code()!==initial)
  assert.throws(()=>a.identity.lookup(initial))
  const invite=code()
  const health=await fetch(a.url+'/health').then(r=>r.json())
  assert.deepEqual(health,{service:'Teamroom',version:1})
  await a.identity.register({invite,login:'first',label:'First',password:randomBytes(16).toString('hex')})
  await reopen(a.storage,a.port)
  assert.equal(code(),undefined)
  assert.equal(a.identity.bootstrap(),null)
  assert.ok(b.identity.lookup(b.setup))
})

test('the operator loader refuses public permissions, links, oversize files and malformed private JSON',t=>{
  const folder=mkdtempSync(join(tmpdir(),'archive-source-'))
  t.after(()=>rmSync(folder,{recursive:true,force:true}))
  const file=join(folder,'fixture.json')
  writeFileSync(file,'{"items":[]}',{mode:0o600})
  assert.deepEqual(privateSource(file),{items:[]})
  assert.throws(()=>privateSource(file,2))
  const other=join(folder,'link.json')
  symlinkSync(file,other)
  assert.throws(()=>privateSource(other))
  chmodSync(file,0o644)
  assert.throws(()=>privateSource(file))
  chmodSync(file,0o600)
  writeFileSync(file,'do not print this input')
  assert.throws(()=>privateSource(file),e=>!e.message.includes('do not print'))
})
