import { test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdtemp, writeFile, rm, symlink, realpath } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { createServer } from '../server.mjs'
import { indexPlan, matches, csv, briefFor } from '../web/plan-model.js'

const revision = 'a'.repeat(40)
const plan = {
  revision, name:'Fictional workspace',
  tasks:[{id:'A90.1', stage:'A1', title:'Check form', status:'done', parents:['T01'], pre:[],
    evidence:'Private QA reference', work:'Review', test:'Check', ref:'T01'}],
  cases:[{id:'B01-01', title:'Pending access check', a1:['A90.1'], a2:[], priority:'P0', local:'missing'}],
  inputs:[], parents:[{id:'T01', status:'open'}], sync:[],
  evidence:{ internal:{rows:[]}, routes:{rows:[]}, capabilities:{rows:[]} },
  gates:[{id:'G01',done:false}], google:[{id:'G01',done:true}], render:[]
}

test('a missing check, a completed task and an open parent retain separate statuses', () => {
  const {get, groups} = indexPlan(plan)
  const task = get('tasks','A90.1')
  const check = get('cases','B01-01')
  assert.equal(task.status,'done')
  assert.equal(task.missing[0],check)
  assert.equal(get('parents','T01').status,'open')
  assert.deepEqual(get('parents','T01').linked,[task])
  assert.equal(get('approvals','G01').status,'open')
  assert.equal(get('google','G01').status,'done')
  assert.equal(matches(task,{filter:'gaps',query:'a90.1'}),true)
  assert.equal(matches(check,{filter:'P0',status:'missing'}),true)
  assert.equal(matches(task,{filter:'my-missing',mark:{status:'missing'}}),true)
  assert.equal(matches(task,{status:'missing',mark:{status:'missing'}}),false)
  assert.equal(groups.tasks.length,1)
  assert.doesNotMatch(briefFor(task,revision).brief,/Private QA/)
})

test('export keeps source outcomes, note provenance and spreadsheet-safe text', () => {
  const { groups } = indexPlan(plan)
  const marks = new Map([['tasks/A90.1', {status:'partial',note:' =1,"x"\nnext',revision:'earlier'}]])
  const text = csv(groups.tasks, revision, marks)
  assert.ok(text.includes('"Done"'))
  assert.ok(text.includes('"B01-01"'))
  assert.ok(text.includes('"Partial","\' =1,""x""\nnext"'))
  assert.ok(text.includes('"earlier"'))
})

test('only the fixed local snapshot is readable and findings must match its revision', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'plan-test-'))
  const planDir = await realpath(dir)
  const server = createServer({planDir}).listen(0,'127.0.0.1')
  await once(server,'listening')
  t.after(async () => {
    server.close()
    server.closeAllConnections()
    await rm(dir, {recursive:true})
  })
  const base = 'http://127.0.0.1:' + server.address().port
  const headers = {'x-teamroom':'plan'}
  const get = () => fetch(base+'/api/plan',{headers})
  assert.equal((await fetch(base+'/api/plan')).status,403)
  assert.equal((await fetch(base+'/api/plan',{headers:{...headers,origin:'https://example.org'}})).status,403)
  assert.equal((await fetch(base+'/api/plan',{method:'POST',headers})).status,405)
  assert.deepEqual(await (await get()).json(), {plan:null})
  await writeFile(join(dir,'plan.json'),JSON.stringify(plan))
  assert.equal((await fetch(base+'/.state/plan.json')).status,404)
  const note = {revision,items:[{ids:['A90.1'],text:'Example finding'}]}
  await writeFile(join(dir,'findings.json'),JSON.stringify(note))
  const response = await get()
  assert.equal(response.headers.get('cache-control'),'no-store')
  assert.deepEqual(await response.json(),{ plan, findings:note.items, stale:false })
  await writeFile(join(dir,'findings.json'),JSON.stringify({...note,revision:'old'}))
  assert.deepEqual(await (await get()).json(),{ plan, findings:[], stale:true })
  await rm(join(dir,'findings.json'))
  await symlink(join(dir,'plan.json'),join(dir,'findings.json'))
  assert.equal((await get()).status,403)
})
