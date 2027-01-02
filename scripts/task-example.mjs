// The trial driver owns a fresh temporary ledger with two test identities.
// It cannot sign approvals in a user's real workspace.
import { mkdirSync,writeFileSync } from 'node:fs'
import { rehearse } from './rehearse.mjs'

const folder='test-results/day-list/'+Date.now()
mkdirSync(folder,{recursive:true,mode:0o700})
const record=await rehearse('python',undefined,{taskList:true,onBundle:bundle=>{
  writeFileSync(folder+'/day-list.bundle',bundle,{mode:0o600,flag:'wx'})
}})
writeFileSync(folder+'/record.json',JSON.stringify(record,null,2)+'\n',{mode:0o600,flag:'wx'})
console.log(folder,record.phase,record.usage)
if(record.phase!=='done'||record.acceptance!==5)process.exitCode=1
