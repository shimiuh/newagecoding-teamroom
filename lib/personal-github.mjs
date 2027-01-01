import { execFile } from 'node:child_process'
import { setTimeout as wait } from 'node:timers/promises'

// Operator CLI only. No device flow, implicit account switching, shell command,
// or transfer of CLI credentials into a Teamroom worker.
export function githubClient(){
  let last=0
  return async(method,path,body)=>{
    if(method!=='GET'&&!(path==='graphql'&&body?.query?.startsWith('query '))){
      await wait(Math.max(0,last+1250-Date.now()))
      last=Date.now()
    }
    return new Promise((resolve,reject)=>{
      const child=execFile('gh',['api','--hostname','github.com','--method',method,path,...(body?['--input','-']:[])],
        {timeout:45000,maxBuffer:16_000_000,env:{...process.env,GH_PROMPT_DISABLED:'1',GH_DEBUG:''}},
        (error,out,err)=>{
          if(error){
            const status=err.match(/HTTP (\d+)/)?.[1]||'unconfirmed response'
            const scope=out.includes('INSUFFICIENT_SCOPES')?' Projects permission is unavailable.':''
            reject(Error(method+' '+path.split('?')[0]+' failed ('+status+').'+scope+' Check the personal account and run a new preview before resuming.'))
          }else{
            try{resolve(JSON.parse(out))}catch{reject(Error('Check the GitHub record before retrying.'))}
          }
        })
      child.stdin.on('error',()=>{})
      child.stdin.end(body?JSON.stringify(body):'')
    })
  }
}
