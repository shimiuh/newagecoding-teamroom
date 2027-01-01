import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync,spawn } from 'node:child_process'
import { once } from 'node:events'
import { writeFileSync,readFileSync } from 'node:fs'
import { join } from 'node:path'
import { Repository } from '../lib/repository.mjs'
import { bench } from './fixtures/bench.mjs'

// The standalone runner is exercised only against our trusted test implementation.
for(const stack of ['javascript','typescript','python'])test(stack+' exports a cloneable app with working verification and web input',async t=>{
  const b=bench(t)
  b.newProject({stack})
  const p=await b.drive()
  assert.equal(p.phase,'done')
  const repo=new Repository(b.dir,p.run)
  const target=join(b.dir,'clone')
  const bundle=join(b.dir,'app.bundle')
  writeFileSync(bundle,repo.bundle())
  execFileSync('git',['-c','core.hooksPath=/dev/null','clone','--quiet',bundle,target])
  assert.equal(execFileSync('git',['rev-parse','HEAD'],{cwd:target,encoding:'utf8'}).trim(),p.finished.head)
  const python=stack==='python'
  const task=p.tasks[0]
  assert.equal(JSON.parse(readFileSync(join(target,'application.json'))).stack,stack)
  assert.equal(task.baseline.passed,false)
  assert.equal(task.baseline.expectedFailure,true)
  for(const file of [task.testFile,task.testFile.replace('tests/','acceptance/')]){
    const command=python?['-I','-B','-S','verify.py']:['verify.mjs']
    const output=execFileSync(python?'python3':process.execPath,[...command,task.source,file],{cwd:target,encoding:'utf8'})
    assert.match(output,/checks passed/)
  }
  const child=spawn(process.execPath,['start.mjs'],{cwd:target,env:{PATH:process.env.PATH,PORT:'0',
      TEAMROOM_RUNTIME_IMAGE:process.env.TEAMROOM_RUNTIME_IMAGE,TEAMROOM_PYTHON_IMAGE:process.env.TEAMROOM_PYTHON_IMAGE}})
  try{
    const [data]=await once(child.stdout,'data',{signal:AbortSignal.timeout(8000)})
    const address=data.toString().trim().split(' ')[1]
    assert.match(address,/^http:\/\/127\.0\.0\.1:\d+$/)
    const session=await fetch(address+'/settings').then(r=>r.json())
    assert.match(await fetch(address).then(r=>r.text()),/Run feature/)
    const body=JSON.stringify({id:'T1',input:'  Hello '})
    const run=async token=>fetch(address+'/run',{method:'POST',headers:{Origin:address,'X-Application':token,'Content-Type':'application/json'},body})
    assert.equal((await run('other')).status,403)
    assert.deepEqual(await (await run(session.nonce)).json(),{output:'hello'})
    // An edited candidate receives its input and its own source. The rest of
    // the delivered application is outside the worker's read boundary.
    writeFileSync(join(target,task.source),python?
      "def solve(value):\n    return open('application.json').read()":
      "import {readFileSync} from 'node:fs'\nexport function solve(value){return readFileSync('application.json','utf8')}")
    const denied=await run(session.nonce)
    assert.equal(denied.status,422)
    assert.ok(!(await denied.text()).includes('Shelf labels'))
  }finally{
    if(child.exitCode===null){const exit=once(child,'exit');child.kill();await exit}
  }
})
