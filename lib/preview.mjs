import { workspace } from './isolated.mjs'
import { requireThat } from './errors.mjs'

// The expected value never enters the process executing candidate code.
export function harness(stack,t,input){
  const value=JSON.stringify(JSON.stringify(input))
  if(stack==='python')return [
    'import runpy, json',
    'solve = runpy.run_path('+JSON.stringify(t.source)+')["solve"]',
    'print(json.dumps(solve(json.loads('+value+')), allow_nan=False))'
  ].join('\n')
  return [
    'import { solve } from "./'+t.source+'"',
    'const value = await solve(JSON.parse('+value+'))',
    'console.log(JSON.stringify(value))'
  ].join('\n')
}

export function validateCode(code){
  requireThat(typeof code==='string' && code.trim() && code.length<=16000 && !code.includes('\0'),'Invalid generated source.')
  return code.trimEnd()+'\n'
}

export async function runFeature({stack,task,code,input,signal}){
  requireThat(input!==undefined&&JSON.stringify(input).length<=12000,'Enter a JSON value of at most 12,000 characters.')
  const py=stack==='python'
  const file=py?'preview.py':'preview.mjs'
  return workspace('preview',{[task.source]:validateCode(code),[file]:harness(stack,task,input)},async env=>{
    const execution=await env.run(py?'python':'run',file,{timeout:5000})
    requireThat(execution.exit===0&&execution.stdout.length<=32000,'The feature could not process this input. Check the contract.',422)
    try{return {output:JSON.parse(execution.stdout)}}
    catch{throw new Error('Expected one JSON value.')}
  },signal)
}
