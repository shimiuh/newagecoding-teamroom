import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync,readdirSync,statSync } from 'node:fs'
import { resolve,dirname,sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { baseline } from '../lib/board-view.mjs'
import { evidence } from '../lib/implementation-evidence.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const read=path=>readFileSync(resolve(root,path),'utf8')
test('every in-repository link in the implementation guides resolves inside the checkout',()=>{
  const guides=readdirSync(resolve(root,'docs'),{recursive:true}).filter(v=>v.endsWith('.md')).map(v=>'docs/'+v)
  guides.push('IMPLEMENTATION_PLAN.md')
  if(read('README.md').includes('## Project planning'))guides.push('README.md','PROJECT_STATUS.md')
  let count=0
  for(const file of guides){
    for(const [,url] of read(file).matchAll(/\]\(([^)\n]+)\)/g)){
      if(/^(https?:\/\/|#)/.test(url))continue
      const name=decodeURIComponent(url.split('#')[0])
      const target=resolve(root,dirname(file),name)
      assert.ok(target.startsWith(root)&&!name.startsWith(sep),file+' has a link outside the checkout')
      assert.ok(statSync(target,{throwIfNoEntry:false})?.isFile(),file+' links to '+name)
      count++
    }
  }
  assert.ok(count>90)
})
test('the 48 public issue references and test links match the local dashboard dispositions',()=>{
  const lines=read('docs/plan/evidence.md').split('\n').filter(v=>v.startsWith('| ['))
  const rows=baseline()
  assert.equal(lines.length,rows.length)
  const seen=new Set()
  for(const [index,{id,title}] of rows.entries()){
    const line=lines[index]
    const [status,note,file]=evidence[id]
    const number=line.match(/\/issues\/([1-9]\d*)\)/)?.[1]
    assert.ok(number&&!seen.has(number)&&line.startsWith('| ['+id+'](https://github.com/'),id)
    assert.ok(line.endsWith('| '+title+' | ['+status+'](../../tests/'+file+'.test.mjs) | '+note+' |'),id)
    seen.add(number)
  }
})
