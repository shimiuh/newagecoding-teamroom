import test from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { appendFileSync,mkdtempSync,rmSync,readFileSync,realpathSync } from 'node:fs'
import { backup,restore } from '../lib/recovery.mjs'
import { Ledger } from '../lib/ledger.mjs'
import { bench } from './fixtures/bench.mjs'
import { example } from '../web/workflow.js'
import { previewLegacy,archives,readArchive,fromArchive,storePlan,archiveView,markPlan } from '../lib/migration.mjs'
import { Repository } from '../lib/repository.mjs'
import { id } from '../lib/errors.mjs'

test('back up a handoff and a leased step, restore to a stopped instance with no reusable sessions or grants',async t=>{
  const root=realpathSync(mkdtempSync(join(tmpdir(),'recovery-test-')))
  t.after(()=>rmSync(root,{recursive:true,force:true}))
  const b=bench(t)
  b.newProject()
  const finished=await b.drive()
  assert.equal(finished.phase,'done')
  const second=b.newProject()
  b.edit({type:'message',note:'Preserve this local discussion.'})
  b.identity.issue(b.lead)
  b.identity.invite(b.lead,second.id,'member')
  const lease=b.ledger.claim()
  const target=join(root,'original')
  assert.throws(()=>backup(b.ledger,target),/stop/)
  b.ledger.halt(true)
  assert.equal(b.ledger.valid(lease),false)
  const result=backup(b.ledger,target)
  assert.equal(result.repositories,1)
  assert.throws(()=>restore(target,join(root,'restored'),'0'.repeat(64)),/integrity/)
  const copy=restore(target,join(root,'restored'),result.checksum)
  const db=new Ledger(copy.directory)
  try{
    assert.equal(db.stopped(),true)
    assert.ok(db.load(second.id).paused)
    assert.equal(db.load(second.id).connection,null)
    assert.equal(db.load(second.id).chat[0].note,'Preserve this local discussion.')
    assert.equal(db.load(finished.id).finished.head,finished.finished.head)
    assert.equal(new Repository(copy.directory,finished.run).verify().main,finished.finished.head)
    assert.equal(db.get('SELECT 1 FROM sessions'),undefined)
    assert.equal(db.get('SELECT 1 FROM invites'),undefined)
    db.halt(false)
    assert.equal(db.claim(),null)
    assert.deepEqual(db.load(finished.id).approvals,finished.approvals)
    assert.throws(()=>restore(target,copy.directory,result.checksum),/new recovery directory/)
    const key=db.grant(second.id,b.lead,db.load(second.id).rev,'ollama','local').key
    assert.equal(db.load(second.id).connection,key)
    db.edit(second.id,b.lead,db.load(second.id).rev,id(),{type:'resume'})
    const resumed=db.claim()
    assert.notEqual(resumed.token,lease.token)
    assert.notEqual(resumed.job.key,lease.job.key)
    assert.equal(resumed.job.kind,'brief')
  }finally{db.close()}
  appendFileSync(join(target,'ledger.sqlite'),'corrupt')
  assert.throws(()=>restore(target,join(root,'corrupt'),result.checksum),/integrity/)
})

test('legacy preview preserves every source event without importing an approval or exposing another profile',t=>{
  const {ledger,lead,partner}=bench(t)
  const p=example()
  const source={version:1,origin:'http://127.0.0.1:4387',records:[{kind:'browser',...p}]}
  const preview=previewLegacy(ledger,lead,source)
  assert.equal(preview[0].count,p.events.length)
  assert.equal(archives(ledger,lead).length,0)
  assert.equal(previewLegacy(ledger,lead,source,true)[0].exists,false)
  assert.equal(previewLegacy(ledger,lead,source,true)[0].exists,true)
  const ref=archives(ledger,lead)[0]
  assert.equal(readArchive(ledger,lead,ref).events.length,p.events.length)
  assert.deepEqual(archives(ledger,partner),[])
  assert.throws(()=>readArchive(ledger,partner,ref))
  const draft=fromArchive(ledger,lead,ref,'javascript')
  assert.deepEqual(draft.approvals,[])
  assert.equal(draft.phase,'intake')
  assert.equal(draft.original.idea,p.brief)
  source.origin='http://127.0.0.1:4388'
  assert.equal(previewLegacy(ledger,lead,source,true)[0].exists,false)
  source.records[0].events[0].type='approve'
  assert.throws(()=>previewLegacy(ledger,lead,source,true))
  assert.equal(archives(ledger,lead).length,2)
})

test('plan tasks retain the original revision, status and prerequisites, with personal findings kept separately',t=>{
  const {ledger,lead,partner}=bench(t)
  const revision='a'.repeat(40)
  const snapshot={revision,name:'Fictional plan',tasks:[{id:'A20',title:'Review input',stage:'A1',status:'open',pre:['A10'],parents:[],
    ref:'plan.md',work:'Check a string',test:'Empty input'}],parents:[],inputs:[],gates:[],cases:[],sync:[],render:[],google:[],
    evidence:{internal:{rows:[]},routes:{rows:[]},capabilities:{rows:[]}}}
  assert.equal(storePlan(ledger,lead,snapshot).exists,false)
  assert.equal(storePlan(ledger,lead,snapshot).exists,true)
  const ref={...archives(ledger,lead)[0],task:'A20'}
  assert.throws(()=>fromArchive(ledger,partner,ref,'python'))
  const p=fromArchive(ledger,lead,ref,'python')
  assert.equal(p.origin.status,'open')
  assert.deepEqual(p.origin.pre,['A10'])
  assert.equal(p.origin.revision,revision)
  const marks={version:1,origin:'http://127.0.0.1:4387',records:[{kind:'marks',name:'Fictional plan',
    marks:[['tasks/A20',{note:'Needs evidence',status:'missing',revision,at:new Date().toISOString()}]]}]}
  previewLegacy(ledger,lead,marks,true)
  const original=archiveView(ledger,lead,ref)
  assert.equal(original.marks[0][1].status,'missing')
  const change={ref,version:original.version,task:ref.task,status:'partial',note:'Local checks only.'}
  assert.throws(()=>markPlan(ledger,partner,change))
  const result=markPlan(ledger,lead,change)
  assert.equal(result.marks[0][1].status,'partial')
  assert.throws(()=>markPlan(ledger,lead,change),{code:'stale'})
  const cleared=markPlan(ledger,lead,{...change,version:result.version,status:'',note:''})
  assert.deepEqual(cleared.marks,[])
  assert.equal(readArchive(ledger,lead,ref).snapshot.tasks[0].status,'open')
  assert.equal(archives(ledger,partner).length,0)
})

test('supporting notes are pinned to the original task set, kept private and excluded from a new intake',t=>{
  const {ledger,lead,partner}=bench(t)
  const revision='d'.repeat(40)
  const snapshot={revision,name:'Training set',tasks:[{id:'R1',title:'Check the input',stage:'A1',status:'done',pre:[],parents:[],
    ref:'plan.md',work:'Save a short label',test:'Return the new value'}],parents:[],inputs:[{id:'R1',title:'Sample input'}],gates:[],
    cases:[{id:'C1',a1:['R1'],a2:[],local:'missing',title:'Empty string'}],sync:[],render:[],google:[],
    evidence:{internal:{rows:[]},routes:{rows:[]},capabilities:{rows:[]}}}
  const item={ids:['R1'],text:'Owner-only supporting note',source:'internal notes'}
  const notes={revision,items:[item]}
  for(const invalid of [null,{...notes,revision:'f'.repeat(40)},{revision,items:[{...item,ids:['R2']}]},
    {revision,items:[{...item,ids:['R1','R1']}]},{revision,items:[{...item,source:''}]}]){
    assert.throws(()=>storePlan(ledger,lead,snapshot,invalid))
  }
  assert.deepEqual(archives(ledger,lead),[])
  storePlan(ledger,lead,snapshot)
  const ref=archives(ledger,lead)[0]
  const before=archiveView(ledger,lead,ref)
  assert.equal(storePlan(ledger,lead,snapshot,notes).exists,true)
  assert.equal(storePlan(ledger,lead,snapshot,notes).exists,true)
  assert.throws(()=>storePlan(ledger,lead,snapshot,{revision,items:[]}),/Different notes/)
  assert.deepEqual(archiveView(ledger,lead,ref).findings,[item])
  assert.throws(()=>archiveView(ledger,partner,ref))
  storePlan(ledger,partner,snapshot)
  assert.deepEqual(archiveView(ledger,partner,ref).findings,[])
  const project=fromArchive(ledger,lead,{...ref,task:'R1'},'python')
  assert.ok(!JSON.stringify(project).includes(item.text))
  const edit={ref,task:'R1',section:'inputs',status:'partial',note:'Verify the example.'}
  assert.throws(()=>markPlan(ledger,lead,{...edit,version:before.version}),{code:'stale'})
  const version=archiveView(ledger,lead,ref).version
  for(const section of ['bad','inputs/','cases','__proto__'])assert.throws(()=>markPlan(ledger,lead,{...edit,section,version}),/Choose a record/)
  const result=markPlan(ledger,lead,{...edit,version})
  assert.deepEqual(result.marks.map(([key])=>key),['inputs/R1'])
  const stored=markPlan(ledger,lead,{...edit,section:'cases',task:'C1',version:result.version})
  assert.equal(stored.marks.length,2)
  assert.deepEqual(readArchive(ledger,lead,ref).snapshot,snapshot)
  assert.deepEqual(archiveView(ledger,partner,ref).marks,[])
})
