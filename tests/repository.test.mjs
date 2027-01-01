import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,realpathSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {Repository} from '../lib/repository.mjs'
import {id} from '../lib/errors.mjs'

test('scoped Git commits survive replay and stale branch heads cannot be promoted',t=>{
  const root=realpathSync(mkdtempSync(join(tmpdir(),'tr-repo-')))
  t.after(()=>rmSync(root,{force:true,recursive:true}))
  const repo=new Repository(root,id())
  const at=Date.now()
  const base=repo.start({'README.md':'A fresh sample\n'},at)
  assert.equal(repo.start({'README.md':'A fresh sample\n'},at),base)
  const path='src/demo.mjs'
  const opts={at,title:'Implement the example',allowed:path}
  const proposal={ [path]:'export const solve = x => x\n' }
  assert.throws(()=>repo.build(base,{'secret.txt':'x'},opts))
  assert.throws(()=>repo.build(base,{...proposal,'src/extra.mjs':'x'},opts))
  assert.throws(()=>repo.build(base,{[path]:'x\n'.repeat(51)},opts),/50/)
  const one=repo.build(base,proposal,opts)
  assert.equal(one.lines,1)
  assert.deepEqual(repo.build(base,proposal,opts),one)
  assert.equal(repo.head('develop'),base)
  const name='issue/work-1'
  repo.move(name,null,one.commit)
  repo.move(name,null,one.commit)
  assert.throws(()=>repo.move(name,null,base),/branch has changed/)
  assert.equal(repo.read(one.commit,path),proposal[path])
  assert.match(repo.diff(base,one.commit),/solve/)
  const merge=repo.candidate(base,one.commit,at,'Integrate')
  repo.move('develop',base,merge.commit)
  assert.equal(repo.tree(merge.commit),one.tree)
  const stale=repo.build(base,{[path]:'x\n'},opts)
  assert.throws(()=>repo.candidate(merge.commit,stale.commit,at,'Stale'),/base changed/)
  assert.deepEqual(repo.verify(),{main:base,develop:merge.commit})
})
