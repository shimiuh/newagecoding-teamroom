import { githubClient } from '../lib/personal-github.mjs'
import { branches,jobs,ruleset,verifyRules } from '../lib/branch-policy.mjs'
import { requireThat } from '../lib/errors.mjs'
import { blobID } from '../lib/github-records.mjs'
import { readFileSync } from 'node:fs'

const [slug,numeric,runId,...flags]=process.argv.slice(2)
const apply=flags.includes('--apply')
const reference=flags.includes('--public-reference')
requireThat(/^[A-Za-z0-9-]+\/[a-zA-Z0-9_.-]+$/.test(slug)&&!slug.includes('..')&&
  [numeric,runId].every(x=>/^[1-9]\d+$/.test(x))&&flags.every(x=>['--apply','--public-reference'].includes(x)),
  'Specify the personal repository, numeric repository ID and a successful Actions PR run. Preview first.')
const api=githubClient()
const user=await api('GET','user')
requireThat(user.type==='User'&&user.login===slug.split('/')[0],'Select the authorized personal account.')
const root='repos/'+slug
const get=path=>api('GET',root+path)
const verifyOwner=async()=>{
  const repo=await get('')
  requireThat(repo.owner.type==='User'&&repo.owner.id===user.id&&repo.owner.login===user.login&&repo.full_name===slug&&
    String(repo.id)===numeric&&repo.visibility===(reference?'public':'private')&&repo.permissions.admin&&!repo.archived&&!repo.disabled,
    'Owner, visibility or repository changed. No rules were written.')
}
await verifyOwner()
const workflow='.github/workflows/verify.yml'
const run=await get('/actions/runs/'+runId)
requireThat(run.path===workflow&&run.event==='pull_request'&&run.conclusion==='success'&&run.status==='completed'&&
  String(run.repository.id)===numeric&&String(run.head_repository.id)===numeric&&/^[a-f0-9]{40}$/.test(run.head_sha),'No trusted successful PR run.')
const source=await get('/contents/'+workflow+'?ref='+run.head_sha)
requireThat(source.sha===blobID(readFileSync(workflow,'utf8')),'Choose an Actions run for the current workflow.')
const list=await get('/actions/runs/'+runId+'/attempts/'+run.run_attempt+'/jobs')
requireThat(jobs.every(name=>list.jobs.some(j=>j.name===name&&j.conclusion==='success'&&j.head_sha===run.head_sha)),'Required job names are missing.')
const proposed=ruleset({reference})
const current=await get('/rulesets?per_page=100')
const hit=current.find(r=>r.name===proposed.name)
if(!hit){
  requireThat(!current.length,'Inspect existing rules before adding another ruleset.')
  for(const branch of branches)requireThat((await get('/branches/'+branch)).protected===false,'A branch already has protection. Reconcile it manually.')
  if(!apply){
    console.log(JSON.stringify(proposed,null,2))
    process.exit(0)
  }
  await verifyOwner()
  const created=await api('POST',root+'/rulesets',proposed)
  requireThat(created?.name===proposed.name&&created?.enforcement==='active','Check GitHub before retrying the ruleset.')
}
for(const branch of branches){
  const rows=await get('/rules/branches/'+branch)
  verifyRules(rows,jobs,reference)
  console.log('Confirmed',slug,branch,rows.map(r=>r.type).join(', '),reference?'reference':'human approval')
}
