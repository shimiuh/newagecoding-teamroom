// Read-only verification for a personal repository. No token is requested or persisted.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { readFileSync } from 'node:fs'
import { GitHubAPI } from '../lib/github-api.mjs'
import { blobID } from '../lib/github-records.mjs'
import { actionsEvidence,currentPull,branchEvidence } from '../lib/github-gates.mjs'
import { requireThat } from '../lib/errors.mjs'

const run=promisify(execFile)
const [slug,repoId,prNumber,head,base]=process.argv.slice(2)
const workflow='.github/workflows/verify.yml'
const number=Number(prNumber)
requireThat(/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_-]+$/.test(slug)&&(prNumber==='push'||Number.isSafeInteger(number)&&number>0),'Specify a personal repository, ID, pull request, head and base.')
async function get(path){
  const {stdout}=await run('gh',['api','--hostname','github.com',path],{maxBuffer:12_000_000,timeout:30000})
  return JSON.parse(stdout)
}
const user=await get('user')
requireThat(slug.split('/')[0]===user.login,'Select the authorized personal account.')
const c={slug,repositoryId:Number(repoId),ownerId:user.id,visibility:'public',publicExamples:true,
  jobs:['quality','execution','browsers'],workflow,workflowBlob:blobID(readFileSync(workflow,'utf8'))}
const api=new GitHubAPI(c,{call(method,path){
  requireThat(method==='GET','Read-only verification.')
  return get('repos/'+slug+path)
}}).client()
await api.verify()
if(prNumber==='push'){
  const evidence=await branchEvidence(api,c,head,base)
  console.log(JSON.stringify({slug,evidence},null,2))
}else{
  await inspectPull()
}
async function inspectPull(){
  const item=await api.get('/pulls/'+number)
  requireThat(item.head.ref===head&&item.base.ref===base,'The upstream branches changed.')
  const pr={number,id:item.id,sha:item.head.sha,branch:head,base,baseSha:item.base.sha}
  const evidence=await actionsEvidence(api,c,pr)
  const output={slug,number,head,evidence,draft:item.draft}
  if(!item.draft){
    const current=await currentPull(api,c,pr)
    output.candidate={sha:current.merge_commit_sha,tree:current.candidateTree}
  }
  console.log(JSON.stringify(output,null,2))
}
