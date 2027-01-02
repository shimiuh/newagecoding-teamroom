import assert from 'node:assert/strict'
import {test} from 'node:test'
import {verifySource,typeErrors} from '../lib/program.mjs'
import {ext} from '../lib/contracts.mjs'

for(const [stack,program] of Object.entries({
  javascript:'export function solve(x) {return x.trim()}',
  typescript:'export function solve(x: string): string {return x.trim()}',
  python:'def solve(x):\n    return x.strip()'
})){
  test(stack+' is checked, executed, and evaluated independently for the given candidate',async()=>{
    const options={stack,task:{source:'src/check.'+ext[stack]},code:program,role:'nina',sha:'a'.repeat(40)}
    const a=await verifySource({...options,cases:[{input:' hello ',expected:'hello'},{input:' ',expected:''}]})
    assert.ok(a.passed,a.report)
    assert.equal(a.environment.commands.length,3)
    const b=await verifySource({...options,cases:[{input:' Hello ',expected:'hello'}]})
    assert.equal(b.passed,false)
    assert.equal(b.checks[0].actual,'Hello')
    assert.notEqual(a.environment.id,b.environment.id)
  })
}
test('the TypeScript compiler rejects a wrong return type and cannot load project modules',()=>{
  assert.match(typeErrors('export function solve(x: string): boolean {return x}').join(' '),/not assignable/)
  assert.ok(typeErrors("import {a} from 'outside'").length)
})
