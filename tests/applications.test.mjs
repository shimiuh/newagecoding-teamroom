import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync,mkdtempSync,writeFileSync,rmSync,symlinkSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { execFileSync } from 'node:child_process'
import { seedFiles,serializeTests } from '../lib/program.mjs'
import { jobSpec } from '../lib/contracts.mjs'
import { qualifyApplication } from '../lib/qualify.mjs'
import { readApplications,checkApplications } from '../scripts/check-applications.mjs'
import { sample,design } from './fixtures/bench.mjs'

const spec=jobSpec(design.tasks,sample.stack,sample.must)
const files=seedFiles({...sample,brief:{body:'Shelf label requirements'},design,tasks:spec,decisions:[]})
const source=spec[0].source,unit=spec[0].testFile
const valid={...files,[source]:'export function solve(value){ return value.trim().toLowerCase() }\n',[unit]:serializeTests(spec[0].tests)}

test('brief and design PRs can precede implementation, but release requires all tasks and approved suites',async()=>{
  const brief=Object.fromEntries(Object.entries(files).filter(([k])=>/^docs\/(product|decisions)/.test(k)))
  assert.equal((await qualifyApplication(brief)).phase,'brief')
  assert.equal((await qualifyApplication(files)).phase,'design')
  for(const candidate of [brief,files])await assert.rejects(qualifyApplication(candidate,{complete:true}),/missing/i)
  await assert.rejects(qualifyApplication({...files,[unit]:valid[unit]}),/Missing implementation/)
  await assert.rejects(qualifyApplication({...files,'docs/release/handoff.md':'Evidence'}),/Missing implementation/)
  await assert.rejects(qualifyApplication({...valid,[unit]:'[{"input":"changed","expected":"ok"}]'}),/approved cases/)
  await assert.rejects(qualifyApplication({...valid,'acceptance/task-1.json':serializeTests([{input:'new',expected:'new'}])}),/mismatch/)
  await assert.rejects(qualifyApplication({...valid,'start.mjs':'console.log("unknown")'}),/mismatch/)
  await assert.rejects(qualifyApplication({...valid,'src/extra.mjs':'extra'}),/Unexpected file/)
  await assert.rejects(qualifyApplication({...valid,'../outside':'outside'}),/Invalid workspace path/)
})
test('separate generated application checks detect a defect that unit examples miss',async()=>{
  await assert.rejects(qualifyApplication({...valid,[source]:'export function solve(value){ return value.trim() }'}),/failed acceptance verification/)
})
test('CI reads the committed tree, ignores dirty working files, and refuses symbolic links',async t=>{
  const cwd=mkdtempSync(join(tmpdir(),'tr-app-check-'))
  t.after(()=>rmSync(cwd,{force:true,recursive:true}))
  const git=(...args)=>execFileSync('/usr/bin/git',['-c','core.hooksPath=/dev/null','-c','user.name=Fixture','-c','user.email=fixture@teamroom.invalid','-c','commit.gpgsign=false',...args],{cwd})
  git('init','-q','-b','test')
  const folder=join(cwd,'applications','abcde01234567890-112233445566')
  for(const [file,body] of Object.entries(valid)){
    const path=join(folder,file)
    mkdirSync(join(path,'..'),{recursive:true})
    writeFileSync(path,body)
  }
  git('add','applications')
  git('commit','-qm','Synthetic reviewed example')
  writeFileSync(join(folder,source),'broken locally')
  const [result]=await checkApplications(cwd,{complete:true})
  assert.equal(result.phase,'complete')
  assert.equal(result.checks,3)
  assert.deepEqual(result.results.map(r=>r.suite),['unit','acceptance'])
  symlinkSync('../../outside',join(folder,'foreign'))
  git('add','applications')
  git('commit','-qm','Invalid file mode')
  assert.throws(()=>readApplications(cwd),/file mode/)
})
