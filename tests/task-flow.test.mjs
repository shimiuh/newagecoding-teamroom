import test from 'node:test'
import assert from 'node:assert/strict'
import {project,command,upcoming,availableReviews,acceptResult} from '../lib/state.mjs'
import {routes,coverage,agents,actorFor} from '../lib/contracts.mjs'

const sample={name:'Review practice',stack:'javascript',idea:'Format a label.',user:'Librarians',
  goal:'Make the value searchable.',must:['trim','lowercase','reject blanks'],limits:['offline','one line','no accounts'],example:' Hello  → hello'}
const task=(a=[1,2,3])=>({title:'Normalize',contract:'lowercase',depends:[],acceptance:a,tests:[{input:'HELLO',expected:'hello'}],qa:[{input:'',expected:null}]})
function start(){
  const p=project(sample,'owner')
  command(p,{type:'routes',routes:routes('owner','partner')},'owner',{members:['owner','partner']})
  p.connection='fake'
  command(p,{type:'start',confirm:true},'owner')
  return p
}
const submit=(p,result,scope)=>acceptResult(p,upcoming(p).find(j=>scope?j.task===scope:true),result)
function sign(p,gate,actor='partner'){
  const a=availableReviews(p).find(r=>r.gate===gate)
  assert.ok(a)
  command(p,{...a,type:'approve',note:'Verified the exact revision.'},actor)
}
function engineering(tasks=[task()]){
  const p=start()
  submit(p,{body:'Product brief'})
  sign(p,'brief')
  submit(p,{body:'Design',tasks})
  sign(p,'design')
  submit(p,{head:'base'})
  return p
}
const proof=(sha,id,passed=true)=>({head:sha,evidence:{sha,environment:{id},passed,report:'failure'}})

test('protocol map and roles cover every source instruction, no repository work without activation',()=>{
  assert.equal(coverage.length,400)
  assert.equal(new Set(coverage.map(c=>c.id)).size,400)
  assert.equal(Object.keys(agents).length,6)
  const p=project({name:'draft',idea:'thin',stack:'python'},'lead')
  assert.deepEqual(upcoming(p),[])
  assert.throws(()=>command(p,{type:'start',confirm:true},'lead'),/use this/)
  command(p,{type:'seed',seed:sample},'lead')
  assert.equal(p.seed.idea,'thin')
  assert.deepEqual(upcoming(p),[])
})
test('operator handles the team and four gates, distinct release owner alone can release',()=>{
  const p=engineering()
  assert.equal(upcoming(p)[0].driver.designApproved,true)
  submit(p,{head:'tests',branch:'issue/1'})
  submit(p,proof('a','writer'))
  submit(p,proof('a','review'))
  submit(p,proof('a','integration-test'))
  assert.throws(()=>sign(p,'engineering','owner'),/permission/)
  sign(p,'engineering')
  submit(p,proof('a','qa'))
  sign(p,'qa')
  submit(p,{head:'merged',verified:true})
  submit(p,{head:'release',tree:'tree',verified:true})
  assert.throws(()=>sign(p,'release'),/permission/)
  sign(p,'release','owner')
  assert.throws(()=>submit(p,{verified:true,tree:'another'}))
  submit(p,{head:'final',verified:true,tree:'tree'})
  assert.equal(p.phase,'done')
  assert.deepEqual(upcoming(p),[])
  assert.equal(p.approvals.length,5)
})
test('a human discussion is not an approval, decisions invalidate stale work and reopening withdraws receipts',()=>{
  const p=start()
  const original=upcoming(p)[0]
  submit(p,{question:'Where is the result shown?',options:['device','server']})
  assert.equal(upcoming(p).length,0)
  command(p,{type:'message',note:'More details please'},'owner')
  const q=p.questions[0].id
  assert.throws(()=>command(p,{type:'withdraw',id:q},'partner'))
  assert.throws(()=>command(p,{type:'decide',id:q,note:'device'},'owner'))
  command(p,{type:'decide',id:q,note:'device'},'partner')
  assert.throws(()=>acceptResult(p,original,{body:'stale'}))
  submit(p,{body:'Brief'})
  const review=availableReviews(p)[0]
  assert.throws(()=>command(p,{...review,type:'approve',checks:[],note:'go'},'partner'))
  sign(p,'brief')
  assert.equal(upcoming(p)[0].kind,'design')
  command(p,{type:'reopen',gate:'brief',note:'Adjust scope'},'owner')
  assert.equal(p.approvals[0].current,false)
  assert.equal(upcoming(p)[0].kind,'brief')
})
test('a question on one task lets another proceed but dependent tasks wait',()=>{
  const p=engineering([task([1]),task([2]),{...task([3]),depends:[1,2]}])
  const old=upcoming(p)
  assert.equal(old.length,2)
  command(p,{type:'ask',task:'T1',question:'What about spaces?'},'owner')
  assert.deepEqual(upcoming(p).map(j=>j.task),['T2'])
  assert.throws(()=>acceptResult(p,old[0],{head:'stale'}))
  submit(p,{head:'tests'},'T2')
  command(p,{type:'withdraw',id:p.questions[0].id},'owner')
  assert.equal(upcoming(p).length,2)
})
test('three failed verifications for one step pause it independently of human returns',()=>{
  const p=engineering()
  submit(p,{head:'test'})
  for(let n=1;n<=3;n++)submit(p,proof('c'+n,'job'+n,false))
  const t=p.tasks[0]
  assert.equal(t.failures,3)
  assert.equal(t.stop.code,'failures')
  assert.deepEqual(upcoming(p),[])
  assert.deepEqual(t.history.map(h=>h.head),['c1','c2','c3'])
  command(p,{type:'unblock',task:t.id,note:'Apply the documented lower case rule'},'partner')
  assert.equal(upcoming(p)[0].kind,'repair')
  assert.equal(t.failures,0)
  assert.equal(actorFor('repair'),'jules')
})

test('the current gate records scoped topic exceptions and cannot waive automated or unrelated controls',async()=>{
  const {validateControls}=await import('../scripts/verify-controls.mjs')
  validateControls()
  const p=start()
  submit(p,{body:'Test brief'})
  const r=availableReviews(p)[0]
  const action={...r,type:'approve',note:'Scoped review.'}
  for(const exceptions of ['1.1.1 cannot waive automatic','4.1.1 unrelated','1.3.1','1.3.2 reason\n1.3.2 duplicate',{}]){
    assert.throws(()=>command(p,{...action,exceptions},'partner'))
    assert.equal(p.approvals.length,0)
  }
  command(p,{...action,exceptions:'1.2.17 Single locale agreed for this release.'},'partner')
  const receipt=p.approvals[0]
  assert.equal(receipt.topics.length,79)
  assert.ok(!receipt.topics.includes('1.2.17'))
  assert.equal(receipt.disposition.exceptions[0].id,'1.2.17')
  assert.ok(receipt.disposition.automatic.includes('1.1.1'))
  assert.equal(receipt.policy,p.policy)
})
test('job drivers include the actual verification command, approved requirements, dependencies and file limits',()=>{
  const p=engineering()
  const j=upcoming(p)[0]
  assert.ok(j.driver.context.length<=3)
  assert.deepEqual(j.driver.acceptance,[1,2,3])
  assert.equal(j.driver.verify,'node verify.mjs src/task-1.mjs tests/task-1.json')
  assert.equal(j.driver.allowed,'tests/task-1.json')
  assert.equal(j.driver.maxLines,50)
  assert.equal(j.driver.spec,p.design.revision)
  assert.ok(j.driver.controls.includes('3.2.1'))
  assert.ok(j.driver.stopAfter)
})

test('pausing a single task retires its worker and leaves a sibling eligible for work',()=>{
  const p=engineering([task([1]),task([2]),{...task([3]),depends:[1,2]}])
  const [a,b]=upcoming(p)
  const action={type:'pause-task',task:'T1'}
  assert.throws(()=>command(p,action,'partner'))
  command(p,action,'owner')
  assert.throws(()=>command(p,action,'owner'))
  assert.deepEqual(upcoming(p).map(x=>x.key),[b.key])
  assert.throws(()=>acceptResult(p,a,{head:'stale'}))
  submit(p,{head:'sibling-tests'},'T2')
  command(p,{type:'resume-task',task:'T1'},'owner')
  assert.deepEqual(upcoming(p).map(x=>x.task),['T1','T2'])
  assert.notEqual(upcoming(p)[0].key,a.key)
})
