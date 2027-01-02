import { Providers } from '../lib/provider.mjs'
import { dataHome } from '../lib/recovery.mjs'
import { configFile,Installation,GitHubAPI } from '../lib/github-api.mjs'
import { inspectSetup } from '../lib/readiness.mjs'

const signal=AbortSignal.timeout(75000)
const google=Boolean(process.env.TEAMROOM_GOOGLE_CLIENT_ID&&process.env.TEAMROOM_GOOGLE_CLIENT_SECRET)
let api
if(process.env.TEAMROOM_GITHUB_CONFIG){
  try{
    const c=configFile(process.env.TEAMROOM_GITHUB_CONFIG)
    api=new GitHubAPI(c,new Installation(c)).client(signal)
  }catch{api={verify:async()=>{throw Error('Invalid operator settings.')}}}
}
const result=await inspectSetup({root:dataHome(),provider:new Providers(),api,signal,google})
for(const row of result.rows)console.log(row.name,'·',row.status,'·',row.detail)
if(!result.allRuntimes||result.rows.some(r=>r.status==='Blocked'))process.exitCode=1
