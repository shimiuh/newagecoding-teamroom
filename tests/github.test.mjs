import test from 'node:test'
import { approval,syncPanel } from '../web/panels.js'
import assert from 'node:assert/strict'
import { generateKeyPairSync } from 'node:crypto'
import { jwtVerify } from 'jose'
import { connected } from './fixtures/journey.mjs'
import { githubFixture } from './fixtures/github.mjs'
import { GitHubAPI,Installation,githubFailure } from '../lib/github-api.mjs'
import { selectReview,actionsEvidence,currentPull } from '../lib/github-gates.mjs'
import { safeShared,spaceFor,pushSnapshot } from '../lib/github-records.mjs'
import { availableReviews } from '../lib/state.mjs'

test('full installation journey confirms five human approvals, repair in the same PR, CI and exact merge receipts',async t=>{
  const b=await connected(t,{reject:true})
  const {g,ledger,link}=b
  await b.until(p=>p.phase==='release-review')
  assert.equal(await link.one(),false)
  const m=link.view(b.current())
  const handoff=m.reviews['project-handoff']
  assert.ok(handoff)
  const ui={account:{id:b.lead},current:{p:b.current(),remote:m,queue:[{status:'waiting'}]}}
  assert.ok(syncPanel(ui).includes(handoff.phrase))
  ui.account.id=b.partner
  assert.ok(!syncPanel(ui).includes(handoff.phrase))
  g.sign(handoff.number,g.config.reviewers.tester,handoff.phrase)
  b.tick()
  await b.until(p=>p.phase==='confirm-handoff')
  assert.equal(b.current().finished,undefined)
  for(const op of [{type:'ask',question:'Change scope now?'},{type:'reopen',gate:'brief',note:'Change the plan.'}]){
    assert.throws(()=>b.edit(op),/GitHub confirmation/)
  }
  b.edit({type:'message',note:'Still awaiting confirmation.'})
  assert.equal(b.current().phase,'confirm-handoff')
  g.interrupt='/pulls/'+link.view(b.current()).reviews['project-release'].number+'/merge'
  assert.equal(await link.one(),false)
  b.tick()
  await b.send()
  const end=b.current()
  assert.equal(end.phase,'done')
  assert.equal(end.finished.remote.merge,g.branches.get('main'))
  assert.equal(g.issues.length,2)
  assert.equal(g.issues[1].state,'closed')
  assert.equal(g.milestones.length,1)
  assert.equal(g.milestones[0].state,'closed')
  assert.equal(g.issues[1].milestone.id,g.milestones[0].id)
  assert.match(g.issues[1].body,/Accepted requirements #\d+ · Approved design #\d+/)
  assert.ok(g.comments.some(row=>row.body.includes('Integrated branch checks')))
  assert.ok(g.comments.some(row=>row.body.includes('Main branch checks')))
  assert.equal(g.pulls.length,5)
  assert.equal(g.reviews.length,6)
  assert.equal(g.checks.filter(c=>c.conclusion==='failure').length,1)
  assert.equal(g.lines.length,1)
  assert.equal(g.checks.filter(c=>c.conclusion==='success').length,2)
  assert.equal(g.pulls.filter(r=>r.title.startsWith('T1')).length,1)
  assert.equal(ledger.waiting(end.id),false)
  assert.equal(end.approvals.filter(a=>a.current&&a.remoteReview?.id).length,5)
  assert.doesNotMatch(JSON.stringify(g.calls),/PRIVATE_SENTINEL|test:local|demo-private/)
  assert.ok(g.calls.every(x=>x.method!=='PATCH'||!x.path.startsWith('/git/')||x.body.force===false))
})
test('recover lost GitHub receipts for an issue, branch, PR and merge with no duplicates',async t=>{
  const b=await connected(t)
  const {g,link}=b
  g.interrupt='/issues'
  assert.equal(await link.one(),false)
  assert.equal(b.ledger.claim(),null)
  b.tick()
  await b.send()
  assert.equal(g.issues.length,1)
  await b.runner.one()
  g.interrupt='/git/refs'
  assert.equal(await link.one(),false)
  b.tick()
  g.interrupt='/pulls'
  assert.equal(await link.one(),false)
  b.tick()
  await b.send()
  assert.equal(g.pulls.length,1)
  assert.equal(g.branches.size,3)
  assert.equal(await b.review(),true)
  g.interrupt='/pulls/'+g.pulls[0].number+'/merge'
  assert.equal(await link.one(),false)
  b.tick()
  await b.send()
  assert.equal(g.calls.filter(c=>c.path.endsWith('/merge')).length,1)
  assert.equal(b.ledger.waiting(b.id),false)
})
test('foreign installations, forged actions, dismissed, stale, bot and self reviews cannot unlock a gate',async t=>{
  const b=await connected(t)
  await b.send()
  await b.runner.one()
  await b.send()
  const p=b.current()
  const {link,g}=b
  const a=availableReviews(p)[0]
  const m=link.saved(p)
  const gate=m.reviews['project-brief']
  const pr=m.pulls[gate.number]
  const get=()=>link.review(p,a,b.partner)
  const reviewer=g.config.reviewers.helper
  await assert.rejects(get(),/assigned human/)
  g.sign(gate.number,reviewer,gate.phrase,{commit_id:'a'.repeat(40)})
  await assert.rejects(get(),/current commit/)
  g.sign(gate.number,reviewer,gate.phrase,{user:{...reviewer,type:'Bot'}})
  await assert.rejects(get(),/current commit/)
  g.sign(gate.number,reviewer,'Looks good')
  await assert.rejects(get(),/confirmation line/)
  const signed=g.sign(gate.number,reviewer,gate.phrase)
  const receipt=await get()
  assert.equal(receipt.id,signed.id)
  assert.equal(receipt.checks.proof[0].ms,65000)
  assert.throws(()=>selectReview(g.reviews,reviewer,{...g.pulls[0],user:reviewer},a.gate,a.revision))
  g.sign(gate.number,reviewer,'',{state:'DISMISSED'})
  await assert.rejects(get())
  g.sign(gate.number,reviewer,gate.phrase)
  for(const prop of ['imposterApp','changedBlob','deletedJob','noLink']){
    g[prop]=true
    await assert.rejects(get())
    g[prop]=false
  }
  for(const status of ['failure','cancelled','skipped','pending']){
    g.actions=status
    await assert.rejects(actionsEvidence(g.api.client(),g.config,pr))
  }
  g.actions='success'
  g.repo.owner.type='Organization'
  await assert.rejects(get(),/owner/)
  g.repo.owner.type='User'
  g.branches.set(pr.branch,g.branches.get('main'))
  await assert.rejects(currentPull(g.api.client(),g.config,pr),/changed/)
  assert.equal(b.current().approvals.length,0)
})
test('an external review returns a current task automatically and remote metadata cannot grant approval',async t=>{
  const b=await connected(t)
  const {link,g}=b
  const p=await b.until(p=>p.tasks[0]?.status==='engineering'&&!b.ledger.waiting(p.id))
  const m=link.view(p)
  g.sign(m.tasks.T1.pr,g.config.reviewers.helper,'Keep leading punctuation.',{state:'CHANGES_REQUESTED'})
  g.issues[0].title='Owner update'
  await link.poll(p,g.api.client())
  assert.equal(b.current().tasks[0].status,'repair')
  assert.match(b.current().tasks[0].direction,/punctuation/)
  assert.equal(link.view(b.current()).root.title,'Owner update')
  assert.equal(b.current().approvals.length,2)
})
test('outages hold the queue and stale leases cannot perform GitHub writes',async t=>{
  const b=await connected(t)
  b.g.down=true
  for(let i=0;i<5;i++){assert.equal(await b.link.one(),false);b.tick(600000)}
  const row=b.ledger.get('SELECT * FROM outbound')
  assert.equal(row.status,'held')
  assert.equal(b.ledger.claim(),null)
  b.g.down=false
  await b.link.control('sync',b.current(),{},b.lead)
  const old=b.link.claim()
  b.edit({type:'pause'})
  assert.equal(await b.link.deliver(old,new AbortController().signal),false)
  assert.equal(b.g.issues.length,0)
  b.edit({type:'resume'})
  await b.send()
  assert.equal(b.g.issues.length,1)
})
test('the GitHub client cannot change an unexpected file, relay a credential or reach a different repository',async t=>{
  const b=await connected(t)
  const {g}=b
  const api=g.api.client(undefined,()=>true)
  for(const path of ['https://unrelated.invalid','/../admin','//other'])await assert.rejects(api.get(path))
  await assert.rejects(g.api.client().write('POST','/issues',{}))
  assert.throws(()=>safeShared('Authorization: Bearer private-data'))
  const p=b.current()
  g.extraFile=true
  await assert.rejects(pushSnapshot(api,g.config,p,{name:spaceFor(p).branch+'test',base:g.branches.get('main'),prior:null,
    files:{'src/task-1.mjs':'content'},key:'fixture',title:'Check'}),/beyond/)
  assert.equal(g.branches.size,2)
  assert.equal(githubFailure(429,120).retry,120)
})
test('App access tokens are scoped to one selected personal installation and kept out of project data',async()=>{
  const g=githubFixture()
  const {publicKey,privateKey}=generateKeyPairSync('rsa',{modulusLength:2048})
  const config={...g.config,clientId:'fixture-client',installationId:91}
  let grants=0,malformed={}
  const fetcher=async(url,options)=>{
    if(url.endsWith('/installation')){
      const {payload}=await jwtVerify(options.headers.Authorization.slice(7),publicKey,{issuer:config.clientId})
      assert.ok(payload.exp-payload.iat<=600)
      return Response.json({id:91,account:g.repo.owner,repository_selection:'selected'})
    }
    if(url.endsWith('/access_tokens')){
      const body=JSON.parse(options.body)
      assert.deepEqual(body.repository_ids,[77])
      assert.equal(body.permissions.actions,'read')
      assert.equal(body.permissions.administration,undefined)
      grants++
      return Response.json({repositories:[{id:77}],token:'fixture',expires_at:new Date(Date.now()+900000).toISOString(),permissions:body.permissions,...malformed})
    }
    assert.equal(options.headers.Authorization,'Bearer fixture')
    if(url.includes('/rules/branches/'))return Response.json(g.rules[url.split('/').at(-1)])
    return Response.json(g.repo)
  }
  const install=()=>new Installation(config,{fetcher,load:()=>privateKey.export({type:'pkcs8',format:'pem'})})
  const api=new GitHubAPI(config,install()).client()
  await Promise.all([api.verify(),api.verify()])
  assert.equal(grants,1)
  for(malformed of [{expires_at:new Date().toISOString()},{repositories:[{id:77},{id:78}]},
    {permissions:{contents:'write',issues:'write',pull_requests:'write',checks:'write',actions:'read',metadata:'read',administration:'read'}}]){
    await assert.rejects(new GitHubAPI(config,install()).client().verify(),{code:'forbidden'})
  }
  g.repo.owner.type='Organization'
  await assert.rejects(new GitHubAPI(config,install()).client().verify())
  assert.equal(grants,4)
})

test('the assigned reviewer sees the exact GitHub revision and the owner cannot sign for them',async t=>{
  const b=await connected(t)
  const p=await b.until(p=>p.phase==='brief-review'&&!b.ledger.waiting(p.id))
  const remote=b.link.view(p)
  const record=remote.reviews['project-brief']
  const s={account:{id:b.partner},current:{p,remote,queue:[],members:b.ledger.members(p.id),reviews:availableReviews(p)}}
  const body=approval(s,0)
  for(const value of [record.phrase,record.sha,record.baseSha,remote.mapped[b.partner]])assert.ok(body.includes(value))
  s.account.id=b.lead
  assert.ok(!approval(s,0).includes(record.phrase))
  s.account.id=b.partner
  record.revision='outdated'
  assert.ok(!approval(s,0).includes(record.phrase))
  assert.match(approval(s,0),/value="approve".*disabled/)
  remote.root.title='<script>trial</script>'
  assert.ok(syncPanel(s).includes('&lt;script&gt;trial&lt;/script&gt;'))
})
test('an open task decision cancels an in-flight write and prevents a superseded commit reaching GitHub',async t=>{
  const b=await connected(t)
  const p=await b.until(p=>p.tasks[0]?.status==='review')
  const item=b.link.claim()
  assert.equal(item.event.kind,'code')
  const task=p.tasks[0].id
  assert.equal(b.link.valid(item),true)
  const q=b.edit({type:'ask',task,question:'What should change?'})
  assert.equal(q.epoch,p.epoch)
  assert.equal(b.link.valid(item),false)
  assert.equal(await b.link.deliver(item,new AbortController().signal),false)
  assert.equal(b.link.claim(),null)
  b.edit({type:'decide',id:q.questions[0].id,note:'Check the revised example.'},b.partner)
  assert.equal(b.current().tasks[0].status,'repair')
  assert.equal(b.link.claim(),null)
  assert.equal(b.ledger.get('SELECT receipt FROM outbound WHERE id=?',item.row.id).receipt,'superseded')
  const decision=b.link.claim()
  assert.equal(decision.event.task,task)
  assert.equal(await b.link.deliver(decision,new AbortController().signal),true)
  assert.ok(!b.g.pulls.some(x=>x.title.startsWith(task)))
})

test('default manual merges retain the handoff approval before GitHub drops its open PR link',async t=>{
  const b=await connected(t)
  const {g,link}=b
  g.config.allowMerge=false
  const merged=[]
  for(let step=0;step<80&&b.current().phase!=='done';step++){
    const p=b.current()
    if(b.ledger.waiting(p.id)){
      if(await link.one())continue
      const m=link.view(p)
      const gate=m.reviews['project-handoff']
      const open=g.pulls.find(x=>x.state==='open')
      if(gate&&open?.number===gate.number&&!g.reviews.some(r=>r.pr===gate.number)){
        g.sign(gate.number,g.config.reviewers.tester,gate.phrase)
      }else{
        assert.match(m.message,/manual GitHub merge/)
        assert.ok(open)
        assert.ok(g.reviews.some(r=>r.pr===open.number))
        if(open.number===gate?.number)assert.ok(m.pulls.find(r=>r.number===gate.number).handoffReceipt)
        // Synthetic GitHub owner acts outside the connector.
        assert.equal(g.calls.filter(x=>x.path.endsWith('/merge')).length,merged.length)
        await g.api.client(undefined,()=>true).write('PUT','/pulls/'+open.number+'/merge',{sha:open.head.sha,merge_method:'merge'})
        merged.push(open.number)
      }
      b.tick()
    }else if(!await b.review())assert.ok(await b.runner.one())
  }
  assert.equal(b.current().phase,'done')
  assert.equal(new Set(merged).size,5)
  assert.equal(g.calls.filter(x=>x.path.endsWith('/merge')).length,merged.length)
})

test('missing, stale, pending or red branch checks after a merge keep the next role locked without merging twice',async t=>{
  const b=await connected(t)
  const {g,link,ledger}=b
  await b.until(p=>p.phase==='design')
  const state=()=>ledger.get("SELECT status,error FROM outbound WHERE project=? AND status<>'sent'",b.id)
  g.noPush=true
  assert.equal(await link.one(),false)
  assert.equal(g.pulls[0].merged,true)
  assert.equal(state().status,'waiting')
  assert.match(state().error,/integration checks/)
  assert.equal(ledger.claim(),null)
  g.noPush=false
  g.pushBranch='unrelated'
  b.tick()
  assert.equal(await link.one(),false)
  assert.equal(state().status,'waiting')
  g.pushBranch='develop'
  g.pushResult='pending'
  b.tick()
  assert.equal(await link.one(),false)
  assert.equal(ledger.claim(),null)
  g.pushResult='failure'
  b.tick()
  assert.equal(await link.one(),false)
  assert.equal(state().status,'held')
  assert.equal(ledger.claim(),null)
  await link.control('sync',b.current(),{},b.lead)
  g.pushResult='success'
  await b.send()
  const pr=link.view(b.current()).pulls[0]
  assert.equal(pr.integration.sha,g.branches.get('develop'))
  assert.equal(pr.integration.branch,'develop')
  assert.notEqual(pr.integration.run,pr.checks.run)
  assert.equal(g.calls.filter(x=>x.path.endsWith('/merge')).length,1)
  assert.equal((await b.runner.one()),true)
})

test('a lost milestone acknowledgment and a reopened design preserve the parent and retire only owned work',async t=>{
  const b=await connected(t)
  const {g,link}=b
  await b.until(p=>p.phase==='initialize')
  g.interrupt='/milestones'
  assert.equal(await link.one(),false)
  assert.equal(g.milestones.length,1)
  assert.equal(g.issues.length,1)
  b.tick()
  await b.send()
  assert.equal(g.milestones.length,1)
  assert.equal(g.issues.length,2)
  const task=g.issues[1]
  const initial=task.body
  task.body+=' Another person revised this issue.'
  b.edit({type:'reopen',gate:'design',note:'Check the handling of punctuation before proceeding.'})
  assert.equal(await link.one(),false)
  assert.equal(task.state,'open')
  assert.equal(g.milestones[0].state,'open')
  assert.equal(b.ledger.claim(),null)
  task.body=initial
  await link.control('sync',b.current(),{},b.lead)
  await b.send()
  assert.equal(task.state_reason,'not_planned')
  assert.equal(g.issues[0].state,'open')
  assert.equal(g.milestones[0].state,'closed')
  await b.until(p=>p.phase==='initialize')
  await b.send()
  assert.equal(g.issues.length,3)
  assert.equal(g.milestones.length,2)
  assert.equal(g.issues[2].milestone.id,g.milestones[1].id)
  assert.notEqual(g.issues[2].number,task.number)
})

test('duplicate and out-of-order GitHub refreshes cannot overwrite a newer source or authorize stale work',async t=>{
  const b=await connected(t)
  const {g,link}=b
  await b.send()
  const p=b.current(),api=g.api.client()
  const source=structuredClone(g.issues[0])
  const barrier=Promise.withResolvers(),release=Promise.withResolvers()
  const slow={get:async path=>{
    const original=await api.get(path)
    barrier.resolve()
    await release.promise
    return original
  }}
  const earlier=link.poll(p,slow)
  await barrier.promise
  g.issues[0].title='Updated requirements'
  await link.poll(p,api)
  await link.poll(p,api)
  release.resolve()
  await earlier
  assert.equal(link.view(p).root.title,g.issues[0].title)
  assert.equal(link.view(p).root.changed,true)
  assert.equal(await b.runner.one(),true)
  assert.equal(await link.one(),false)
  assert.equal(g.pulls.length,0)
  assert.equal(g.branches.size,2)
  assert.equal(b.ledger.claim(),null)
  Object.assign(g.issues[0],source)
  await link.control('sync',b.current(),{},b.lead)
  assert.equal(link.view(p).root.changed,false)
  await b.send()
  assert.equal(g.pulls.length,1)
})
test('an edited task cannot accept a fresh GitHub approval or race the integration merge',async t=>{
  const b=await connected(t)
  const {g,link}=b
  await b.until(p=>p.tasks[0]?.status==='engineering'&&!b.ledger.waiting(p.id))
  const task=g.issues[1],original=task.body
  task.body+=' Changed outside the reviewed contract.'
  await assert.rejects(b.review(),/changed or moved/)
  task.body=original
  await b.until(p=>p.tasks[0]?.status==='done')
  const prior=g.branches.get('develop')
  task.state='closed'
  assert.equal(await link.one(),false)
  assert.equal(g.branches.get('develop'),prior)
  assert.equal(b.ledger.claim(),null)
  task.state='open'
  await link.control('sync',b.current(),{},b.lead)
  await b.send()
  assert.equal(task.state_reason,'completed')
  assert.notEqual(g.branches.get('develop'),prior)
})
