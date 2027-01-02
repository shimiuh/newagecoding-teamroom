import test from 'node:test'
import assert from 'node:assert/strict'
import { connected } from './fixtures/journey.mjs'
import { board } from './fixtures/projects.mjs'
import { githubFixture } from './fixtures/github.mjs'
import { deliveryBoard } from '../lib/delivery-board.mjs'
import { projectAccess } from '../lib/github-api.mjs'

const wrap=nodes=>({pageInfo:{hasNextPage:false},nodes})
const field=(f,n,name)=>{
  const key=f.project.fields.nodes.find(x=>x.name==='Teamroom '+name).id
  return f.project.items.nodes[n].fieldValues.nodes.find(v=>v.field.id===key)
}
test('linked cards retain manual edits and an interrupted delivery never repeats the confirmed repository operation',async t=>{
  let f
  const b=await connected(t,{prepareGitHub:g=>{f=board(g)}})
  const {g,link}=b
  f.fault='TeamroomCard('
  assert.equal(await link.one(),false)
  assert.equal(g.issues.length,1)
  assert.equal(f.project.items.nodes.length,1)
  assert.equal(b.ledger.waiting(b.id),true)
  const before=g.calls.filter(r=>r.method!=='GET').length
  b.tick()
  await b.send()
  assert.equal(before,g.calls.filter(r=>r.method!=='GET').length)
  assert.equal(f.project.items.nodes.length,1)
  assert.equal(field(f,0,'Phase').text,'brief')
  field(f,0,'Owner').text='Assigned by owner'
  await b.until(p=>p.phase==='release-review')
  assert.equal(await link.one(),false)
  const h=link.view(b.current()).reviews['project-handoff']
  g.sign(h.number,g.config.reviewers.tester,h.phrase)
  b.tick()
  const p=await b.until(p=>p.phase==='done')
  assert.equal(f.project.items.nodes.length,2)
  assert.equal(field(f,0,'Owner').text,'Assigned by owner')
  assert.equal(field(f,1,'Phase').text,'Complete')
  assert.equal(field(f,0,'Verification').text,'Integrated')
  assert.equal(field(f,0,'PR').text,'#'+p.finished.remote.pr)
  assert.deepEqual(link.view(p).board.differences,[{id:'project',field:'Owner'}])
  assert.doesNotMatch(JSON.stringify(f.project),/PRIVATE_SENTINEL|test:local|fixture-only/)
  assert.equal(g.pulls.length,5)
  assert.equal(b.ledger.waiting(b.id),false)
})
test('a wrong viewer, repository, linked project number, public board or mixed issue list stops before a write',async()=>{
  for(const change of [
    (g,f)=>f.project.public=true,(g,f)=>f.project.number++,(g,f)=>f.project.owner.id='other',
    (g,f)=>f.project.repositories.nodes.push({id:'unrelated'}),(g,f)=>f.project.items.nodes.push({content:{__typename:'Issue',id:'f',repository:{id:'other'}}}),
    g=>g.repo.id++,(g,f)=>g.api.project=async()=>({who:{...g.repo.owner,login:'other'},graph:f.graph})
  ]){
    const g=githubFixture(),f=board(g)
    change(g,f)
    await assert.rejects(deliveryBoard(g.api.client(),g.config,g.repo,[],{},true))
    assert.equal(f.writes.length,0)
  }
})
test('the separate personal transport pins the token owner, graph documents, destination and live lease',async()=>{
  const g=githubFixture(),f=board(g)
  let allowed=true
  const calls=[]
  const fake='gh'+'p_'+'synthetic-project-fixture-test'
  const fetcher=async(url,request)=>{
    assert.equal(request.headers.Authorization,'Bearer '+fake)
    assert.equal(request.redirect,'error')
    calls.push(url)
    if(url.endsWith('/user'))return Response.json(g.repo.owner)
    assert.equal(url,'https://api.github.com/graphql')
    const {query,variables}=JSON.parse(request.body)
    return Response.json({data:await f.graph(query,variables)})
  }
  const load=path=>{assert.equal(path,g.config.project.tokenPath);return fake}
  const connect=()=>projectAccess(g.config,undefined,()=>allowed,{fetcher,load,spacing:0})
  const session=await connect()
  await assert.rejects(session.graph('mutation TeamroomCard($input:ID!){fake}',{input:{projectId:'project'}}))
  assert.equal(calls.length,1)
  const api={board:connect}
  await deliveryBoard(api,g.config,g.repo)
  assert.equal(f.writes.length,0)
  allowed=false
  await assert.rejects(deliveryBoard(api,g.config,g.repo,[],{},true))
  assert.equal(f.writes.length,0)
  g.repo.owner.type='Organization'
  await assert.rejects(connect())
})
