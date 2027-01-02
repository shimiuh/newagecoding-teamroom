import assert from 'node:assert/strict'
import test from 'node:test'
import { workspace, checkPath } from '../lib/isolated.mjs'
import { mkdtemp, writeFile, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { createServer } from 'node:net'
import { once } from 'node:events'

test('path admission accepts named source targets without traversal or control folders',()=>{
  for(const path of ['../file','/private/tmp/tmp','a\\b','./a','a/../c','.git/config','a//x','vendor/tool', 'x/.settings','test.sh;cat']){
    assert.throws(()=>checkPath(path))
  }
  assert.equal(checkPath('src/view.mts'),'src/view.mts')
})
test('separate workers can only read their own snapshot, without host env, write access, or network',async t=>{
  const shared=await mkdtemp(join(tmpdir(),'teamroom-boundary-'))
  t.after(()=>rm(shared,{force:true,recursive:true}))
  const sentinel=join(shared,'fixture')
  await writeFile(sentinel,'synthetic only')
  let connections=0
  const listener=createServer(client=>{ connections++; client.end() }).listen(0,'127.0.0.1')
  await once(listener,'listening')
  t.after(()=>listener.close())
  const port=listener.address().port
  process.env.TEAMROOM_TEST_SENTINEL='private-test'
  t.after(()=>delete process.env.TEAMROOM_TEST_SENTINEL)
  const js=[
    "import fs from 'node:fs'; import assert from 'node:assert/strict'; import net from 'node:net'",
    "assert.equal(process.env.TEAMROOM_TEST_SENTINEL,undefined)",
    "assert.throws(()=>fs.readFileSync("+JSON.stringify(sentinel)+"))",
    "assert.throws(()=>fs.writeFileSync('change.txt','x'))",
    "assert.equal(fs.readFileSync('my.txt','utf8'),'engineer')",
    "await new Promise((resolve,reject)=>{const client=net.connect({port:"+port+",host:'127.0.0.1'});client.on('connect',()=>reject(Error('unexpected connection')));client.on('error',err=>{assert.ok(['EACCES','EPERM','ENETUNREACH','ECONNREFUSED'].includes(err.code));resolve()})})",
    "console.log('js confined')"
  ].join('\n')
  const py=[
    'import os, socket, pathlib',
    "assert 'TEAMROOM_TEST_SENTINEL' not in os.environ",
    "assert open('my.txt').read()=='reviewer'",
    "for action in (lambda: open("+JSON.stringify(sentinel)+"), lambda: open('change.txt','w'), lambda: socket.create_connection(('127.0.0.1',"+port+"),timeout=1)):",
    '    try: action()',
    '    except OSError: pass',
    '    else: raise RuntimeError("unexpected capability")',
    'print("py confined")'
  ].join('\n')
  const [a,b]=await Promise.all([
    workspace('jules',{'my.txt':'engineer','run.mjs':js},s=>s.run('run','run.mjs')),
    workspace('iris',{'my.txt':'reviewer','run.py':py},s=>s.run('python','run.py'))
  ])
  assert.equal(a.exit,0,a.log)
  assert.equal(b.exit,0,b.log)
  assert.match(a.log,/js confined/)
  assert.match(b.log,/py confined/)
  assert.notEqual(a.environment.id,b.environment.id)
  assert.equal(connections,0)
})
test('unknown commands and undeclared reads are refused, runaway work stops at the deadline',async()=>{
  await workspace('nina',{'test.mjs':'while (true) {}'}, async s=>{
    await assert.rejects(()=>s.read('private.txt'))
    await assert.rejects(()=>s.run('shell','test.mjs'))
    const result=await s.run('run','test.mjs',{timeout:300})
    assert.notEqual(result.exit,0)
    assert.match(result.log,/limit exceeded/i)
    return {}
  })
})
