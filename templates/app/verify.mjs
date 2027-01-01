// The harness compares the result after the disposable process exits.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { runFeature } from './lib/preview.mjs'

const [source,suite]=process.argv.slice(2)
const load=path=>readFileSync(new URL('./'+path,import.meta.url),'utf8')
const model=JSON.parse(load('application.json'))
const task=model.tasks.find(t=>t.source===source)
assert.ok(task&&/^src\/task-\d+\.(py|mts|mjs)$/.test(source),'Choose a project module.')
assert.ok(/^(tests|acceptance)\/task-\d+\.json$/.test(suite)&&source.match(/\d+/)[0]===suite.match(/\d+/)[0],'Choose the matching test suite.')
const cases=JSON.parse(load(suite))
assert.ok(Array.isArray(cases)&&cases.length>0&&cases.length<=12,'Choose a nonempty test suite.')
const code=load(source)
for(const example of cases){
  const {output}=await runFeature({stack:model.stack,task,code,input:example.input})
  assert.deepEqual(output,example.expected)
}
console.log(cases.length+' checks passed for '+source)
