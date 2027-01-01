import { execFile } from 'node:child_process'
import { readFileSync,mkdirSync,writeFileSync } from 'node:fs'
import { setTimeout as wait } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { readBacklog,syncBacklog } from '../lib/backlog.mjs'

const args=process.argv.slice(2)
const slug=args[0]
const id=Number(args[1])
const apply=args.includes('--apply')
const rows=readBacklog(readFileSync(new URL('../IMPLEMENTATION_BACKLOG.csv',import.meta.url),'utf8'))
if(!slug||!id||rows.length!==48)throw Error('Expected a 48 issue baseline. Usage: node scripts/sync-plan.mjs owner/repository numeric-id [--apply]')
const github=(method,path,body)=>new Promise((resolve,reject)=>{
  const child=execFile('gh',['api','--hostname','github.com','--method',method,path,...(body?['--input','-']:[])],
    {timeout:45000,maxBuffer:16_000_000,env:{...process.env,GH_PROMPT_DISABLED:'1',GH_DEBUG:''}},
    (error,out,err)=>{
      if(error){
        const status=err.match(/HTTP (\d+)/)?.[1]||'unconfirmed response'
        reject(Error(method+' '+path.split('?')[0]+' failed ('+status+'). Inspect the account, rate limits and permissions. Run the preview again before resuming.'))
      }else{
        try{resolve(JSON.parse(out))}catch{reject(Error('Check the GitHub record before retrying.'))}
      }
    })
  child.stdin.on('error',()=>{})
  child.stdin.end(body?JSON.stringify(body):'')
})
let last=0
const api=async(method,path,body)=>{
  if(method!=='GET'){
    await wait(Math.max(0,last+1250-Date.now()))
    last=Date.now()
  }
  return github(method,path,body)
}
const result=await syncBacklog({rows,api,expected:{slug,id},apply,progress:({kind,what})=>console.log(apply?'Sync':'Would add',kind,what)})
const path=fileURLToPath(new URL('../.state',import.meta.url))
mkdirSync(path,{recursive:true,mode:0o700})
writeFileSync(path+'/backlog-'+id+(apply?'-receipt':'-preview')+'.json',JSON.stringify(result,null,2)+'\n',{mode:0o600})
console.log(result.slug,apply?'applied':'preview',result.changes.length,'changes,',Object.keys(result.items).length,'tracked issues,',result.milestones,'milestones.')
