import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { guides } from '../lib/topics.mjs'
import { reader } from '../lib/catalog.mjs'
import { guideText } from '../lib/handbook.mjs'
import { validateControls } from '../scripts/verify-controls.mjs'

const get=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
test('working edition preserves inactive support files and passes the original strict depth checker',()=>{
  const paths=['DOC_PROTOCOL.md','protocol/index.md','protocol/definitions.md','protocol/readiness.md',
    'protocol/core.md','protocol/_driver.md','protocol/ORIGINAL_DESCRIPTION.md','protocol/process_sdlc.md',
    'protocol/tools/readiness_check.py']
  for(const path of paths)assert.equal(get('manual/'+path),get(path),path)
  assert.match(get('manual/protocol/README.md'),/DRAFT/)
  const report=execFileSync('python3',['-B','manual/protocol/tools/readiness_check.py','--strict'],{encoding:'utf8'})
  assert.match(report,/Definitions: 100 /)
  assert.match(report,/Library docs \(from index\): 20 /)
  assert.match(report,/Ready: YES/)
})
test('all 400 distinct procedures have full body depth independent of the rule, example labels and evidence headers',()=>{
  validateControls()
  const seen=new Set(),paras=new Set()
  let words=0,lowest=Infinity
  for(const g of guides){
    const raw=get('manual/'+g.path)
    const idToDraft=new Map()
    for(const point of reader(g.id).points){
      const body=point.draft
      assert.ok(body,point.id)
      const text=body.replace(/^\s*[#|].*$/gm,'').replace(/\x60\x60\x60[\s\S]*?\x60\x60\x60/g,'')
      const tokens=text.match(/[A-Za-z0-9][A-Za-z0-9'_-]*/g)||[]
      assert.ok(tokens.length>=400,point.id+' has '+tokens.length+' words')
      assert.ok(new Set(tokens.map(s=>s.toLowerCase())).size>=90,point.id)
      assert.doesNotMatch(body,/https?:\/\/|<script|as an ai language model|cannot fulfill this request|^(?:TODO|###|# |## )/im)
      assert.ok(!seen.has(body),point.id+' duplicates a procedure')
      seen.add(body)
      for(const para of body.split(/\n\n+/).filter(p=>p.length>200)){
        assert.ok(!paras.has(para),point.id+' repeats a long paragraph')
        paras.add(para)
      }
      words+=tokens.length
      lowest=Math.min(lowest,tokens.length)
      idToDraft.set(point.id,body)
    }
    assert.equal(raw,guideText(g,t=>idToDraft.get(t.id)),g.id+' no longer matches the role and control map')
  }
  assert.equal(seen.size,400)
  console.log('Draft procedures',seen.size,'body words',words,'shortest',lowest,'independent content review pending')
})
