// Uses only an installed local model with the disposable trial driver.
import { mkdirSync,writeFileSync } from 'node:fs'
import { trial } from '../tests/fixtures/trial.mjs'
import { Providers } from '../lib/provider.mjs'
import { stacks } from '../lib/contracts.mjs'

const model=process.env.TEAMROOM_DEMO_MODEL||'gemma2:9b'
const provider=new Providers()
const choices=process.argv.slice(2)
const folder='test-results/qualification/'+Date.now()
mkdirSync(folder,{recursive:true})
for(const [n,stack] of (choices.length?choices:['javascript','python']).entries()){
  if(!stacks.includes(stack))throw Error('Specify a supported stack.')
  let clean
  try{
    const proof=await trial({after:fn=>clean=fn},{provider,stack,model,log:console.log})
    const path=folder+'/'+(n+1)+'-'+stack+'.json'
    writeFileSync(path,JSON.stringify(proof,null,2)+'\n',{mode:0o600})
    console.log('Synthetic qualification complete',path,proof.usage)
  }catch(e){
    console.error(stack,e.message)
    process.exitCode=1
  }finally{await clean?.()}
}
