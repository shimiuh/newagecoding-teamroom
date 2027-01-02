import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync,spawn } from 'node:child_process'
import { once } from 'node:events'
import { join } from 'node:path'
import { writeFileSync } from 'node:fs'
import { bench } from './fixtures/bench.mjs'
import { Repository } from '../lib/repository.mjs'
import { application } from '../lib/application.mjs'
import { qualifyApplication } from '../lib/qualify.mjs'
import { emptyList,updateList } from '../templates/app/records.mjs'

const entry={action:'save',version:0,task:'T1',input:'  Trial Record ',priority:'normal',due:'2028-02-29',note:'Fixture only'}
test('records enforce changes, calendar validity, stale revisions and explicit archive before deletion',()=>{
  const tasks=[{id:'T1'}],save=(q,op)=>updateList(q,op,tasks,'trial record','r1')
  const start=emptyList()
  for(const change of [{due:'2027-02-29'},{input:' '},{task:'other'},{priority:'urgent'},{action:'execute'},{note:'x'.repeat(1201)}]){
    assert.throws(()=>save(start,{...entry,...change}))
  }
  let q=save(start,entry)
  const key=q.items[0].key
  assert.throws(()=>save(q,{...entry,key}),/Another person/)
  assert.throws(()=>save(q,{action:'delete',key,version:1}))
  q=save(q,{action:'archive',key,version:1})
  assert.throws(()=>save(q,{action:'toggle',key,version:2}))
  q=save(q,{action:'delete',key,version:2})
  assert.equal(q.items.length,0)
  assert.deepEqual(start,emptyList())
})
test('workspace list storage persists outside Git, denies outsiders, rejects a made-up result and survives offline restart',async t=>{
  const b=bench(t)
  b.newProject({profile:'records'})
  const run=(token,op)=>application({identity:b.identity,store:b.ledger})('records',
    {id:b.id,revision:b.current().finished?.head,op},token,AbortSignal.timeout(15000))
  const lead=b.identity.issue(b.lead).token
  const member=b.identity.issue(b.partner).token
  const guest=b.identity.issue(b.add('guest')).token
  await assert.rejects(run(lead,entry))
  const p=await b.drive()
  assert.equal(p.phase,'done')
  await assert.rejects(run(guest),e=>e.status===404)
  const first=await run(member,{...entry,output:'Forged'})
  assert.equal(first.items[0].output,'trial record')
  assert.deepEqual(await run(lead),first)
  assert.doesNotMatch(JSON.stringify(b.current()),/Trial Record/)
  const repo=new Repository(b.dir,p.run)
  const files=repo.snapshot(p.finished.head,repo.files(p.finished.head))
  assert.doesNotMatch(JSON.stringify(files),/Trial Record/)
  assert.equal((await qualifyApplication(files,{complete:true})).phase,'handoff')
  b.ledger.halt(true)
  await assert.rejects(run(lead,{action:'toggle',key:first.items[0].key,version:first.version}))
  await b.runner.stop()
  b.ledger.close()
  b.open()
  assert.deepEqual(await run(member),first)
  b.identity.revoke(b.lead,b.id,b.partner,b.current().rev)
  await assert.rejects(run(member),e=>e.status===404)
})
test('a Python list cloned from Git maintains a separate database across changes of process and port',async t=>{
  const b=bench(t)
  b.newProject({stack:'python',profile:'records'})
  const p=await b.drive()
  const repo=new Repository(b.dir,p.run)
  const bundle=join(b.dir,'application.bundle')
  const target=join(b.dir,'application')
  writeFileSync(bundle,repo.bundle())
  execFileSync('git',['-c','core.hooksPath=/dev/null','clone','-q',bundle,target])
  async function visit(callback){
    const child=spawn(process.execPath,['start.mjs'],{cwd:target,env:{PATH:process.env.PATH,PORT:'0',
      TEAMROOM_RUNTIME_IMAGE:process.env.TEAMROOM_RUNTIME_IMAGE,TEAMROOM_PYTHON_IMAGE:process.env.TEAMROOM_PYTHON_IMAGE,TEAMROOM_APP_HOME:join(b.dir,'outputs')}})
    try{
      const [data]=await once(child.stdout,'data',{signal:AbortSignal.timeout(10000)})
      const address=data.toString().trim().split(' ')[1]
      const settings=await fetch(address+'/settings').then(r=>r.json())
      assert.equal(settings.profile,'records')
      for(const path of ['list.mjs','list.css'])assert.equal((await fetch(address+'/'+path)).status,200)
      assert.equal((await fetch(address+'/storage.mjs')).status,403)
      const call=async(op,nonce=settings.nonce)=>{
        const res=await fetch(address+'/records',{method:'POST',headers:{Origin:address,'X-Application':nonce,'Content-Type':'application/json'},body:JSON.stringify(op)})
        return {status:res.status,...await res.json()}
      }
      await callback(call)
    }finally{
      if(child.exitCode===null){const exit=once(child,'exit');child.kill();await exit}
    }
  }
  await visit(async call=>{
    assert.equal((await call(entry,'other')).status,403)
    const r=await call(entry)
    assert.equal(r.items[0].output,'trial record')
    assert.equal((await call(entry)).status,409)
  })
  await visit(async call=>{
    const saved=await call({action:'list'})
    assert.equal(saved.items[0].output,'trial record')
    assert.equal(saved.version,1)
  })
  assert.equal(execFileSync('git',['status','--porcelain'],{cwd:target,encoding:'utf8'}),'')
})
