import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { issueBoard,syncBoard } from '../lib/project-board.mjs'
import { evidence } from '../lib/implementation-evidence.mjs'
import { syntheticBoard,syntheticProject } from './fixtures/projects.mjs'
import { boardPanel } from '../web/panels.js'
test('the issue snapshot keeps all 48 stable IDs, 75 links and maps every package to a test file',async()=>{
  const f=syntheticBoard()
  f.issues[0].title='<img onerror=fail>'
  const b=await f.preview()
  assert.equal(b.work.length,48)
  assert.equal(b.work.reduce((n,w)=>n+w.depends.length,0),75)
  assert.deepEqual(Object.keys(evidence).sort(),b.work.map(x=>x.id).sort())
  for(const {evidence:[,summary,file],pending} of b.work){
    assert.ok(summary&&existsSync(new URL('./'+file+'.test.mjs',import.meta.url)),file)
    assert.ok(!pending.includes('M0.1'))
  }
  assert.ok(boardPanel(b).includes('&lt;img onerror=fail&gt;'))
  assert.ok(!JSON.stringify(b).includes('node_id'))
  f.issues.at(-1).body=f.issues[0].body
  await assert.rejects(f.preview(),/duplicate/)
})
test('Projects preview, partial replies, first import and refresh preserve manual edits and create no duplicate',async()=>{
  const scope=await issueBoard(syntheticBoard().input)
  const f=syntheticProject()
  const run=(apply=true)=>syncBoard({graph:f.graph,scope,apply})
  const preview=await run(false)
  assert.equal(preview.changes.length,1+7+48*(1+7))
  assert.equal(f.writes.length,0)
  for(const kind of ['Create','Field','Card','Value']){
    f.fault='Teamroom'+kind+'('
    await assert.rejects(run(),/Lost receipt/)
  }
  await run()
  assert.equal(f.writes.length,preview.changes.length)
  const initial=f.project.items.nodes[0].fieldValues.nodes[0]
  initial.text='Selected by owner'
  const next=await run()
  assert.deepEqual(next.changes,[])
  assert.deepEqual(next.differences,[{id:'M0.1',field:'Phase'}])
  assert.equal(initial.text,'Selected by owner')
  assert.equal(f.project.items.nodes.length,48)
})
test('foreign accounts, incomplete pages, a second repository or an unrelated card fail closed',async()=>{
  const {repo,input}=syntheticBoard()
  const scope=await issueBoard(input)
  const f=syntheticProject()
  const run=()=>syncBoard({graph:f.graph,scope,apply:true})
  await run()
  const before=f.writes.length
  const baseline=structuredClone(f.project)
  for(const mutate of [
    p=>{p.viewerCanUpdate=false},p=>{p.closed=true},p=>{p.owner.__typename='Organization'},
    p=>{p.items.pageInfo.hasNextPage=true},p=>p.repositories.nodes.push({id:'other'}),
    p=>{p.items.nodes[0].content.repository.id='other'},p=>{p.fields.nodes[0].dataType='NUMBER'}
  ]){
    f.project=structuredClone(baseline)
    mutate(f.project)
    await assert.rejects(run())
    assert.equal(f.writes.length,before)
  }
  repo.owner.type='Organization'
  await assert.rejects(issueBoard(input),/repository/)
})
