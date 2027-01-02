import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readBacklog,syncBacklog } from '../lib/backlog.mjs'

const csv=readFileSync(new URL('../IMPLEMENTATION_BACKLOG.csv',import.meta.url),'utf8')
const rows=readBacklog(csv)
function fixture(){
  const expected={slug:'example/board',id:12}
  const owner={login:'example',type:'User',id:1}
  const repo={id:12,full_name:expected.slug,owner,has_issues:true,permissions:{push:true}}
  const state={milestones:[],issues:[],deps:{},writes:0,fail:true}
  const api=async(method,path,data)=>{
    if(path==='user')return owner
    if(path==='repos/example/board')return repo
    assert.ok(path.startsWith('repos/example/board/'))
    const [section,num,sub]=path.split('?')[0].split('/').slice(3)
    const list=sub?(state.deps[num]??=[]):state[section]
    if(method==='GET')return structuredClone(list)
    state.writes++
    const record=sub?state.issues.find(x=>x.id===data.issue_id):{...data,id:list.length+100,number:list.length+1}
    assert.ok(record)
    list.push(record)
    if(section==='issues'&&state.fail){
      state.fail=false
      throw Error('Response interrupted')
    }
    return record
  }
  return {args:{api,expected,rows,apply:true},state,repo}
}
test('the plan imports 48 items, 10 milestones and all links exactly once after losing an acknowledgment',async()=>{
  const {args,state}=fixture()
  assert.equal(rows.length,48)
  const preview=await syncBacklog({...args,apply:false})
  assert.equal(state.writes,0)
  assert.equal(preview.changes.length,133)
  await assert.rejects(syncBacklog(args),/interrupted/)
  const first=await syncBacklog(args)
  assert.equal(Object.keys(first.items).length,48)
  assert.equal(first.milestones,10)
  state.issues[0].state='closed'
  state.issues[0].title='Human title'
  const again=await syncBacklog(args)
  assert.equal(again.changes.length,0)
  assert.equal(again.items['M0.1'].state,'closed')
  assert.equal(state.writes,133)
  assert.equal(Object.values(state.deps).flat().length,75)
})
test('an organization, wrong account or changed repository identity fails before any write',async()=>{
  for(const mutate of [r=>r.owner.type='Organization',r=>r.owner.login='different',r=>r.id=23]){
    const {args,repo,state}=fixture()
    mutate(repo)
    await assert.rejects(syncBacklog(args),/Owner/)
    assert.equal(state.writes,0)
  }
})
test('malformed or cyclic records and external references never reach the importer',()=>{
  assert.throws(()=>readBacklog(csv.replace('Agree on','Contact me@example.com to agree on')))
  assert.throws(()=>readBacklog(csv.replace('"M0.G","Prototype','"M0.2","Prototype')))
  assert.throws(()=>readBacklog(csv.replace('"M0.G","Prototype','"M234.2","Prototype')))
})
