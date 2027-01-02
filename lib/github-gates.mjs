import { Fault,blocked,requireThat,denied } from './errors.mjs'
import { validateSHA,ref,treeAt,instruction } from './github-records.mjs'

export const pending=message=>new Fault(message,409,'waiting')
const blockedCI=message=>new Fault(message,409,'failed-check')
const conflict=message=>new Fault(message,409,'conflict')

export async function currentPull(api,c,pr){
  const current=await api.get('/pulls/'+pr.number)
  if(current.id!==pr.id||current.head?.repo?.id!==c.repositoryId||current.base?.repo?.id!==c.repositoryId||
    current.head?.ref!==pr.branch||current.base?.ref!==pr.base||current.head?.sha!==pr.sha||
    current.base?.sha!==pr.baseSha||current.state!=='open')throw conflict('The GitHub head, base or pull request changed. Review the new candidate.')
  if(current.draft)throw pending('Mark the reviewed pull request ready in GitHub.')
  if(current.mergeable===false)throw conflict('GitHub reports a merge conflict.')
  if(current.mergeable!==true||!current.merge_commit_sha)throw pending('GitHub is calculating the exact merge candidate.')
  const merge=await api.get('/git/commits/'+validateSHA(current.merge_commit_sha))
  if(merge.parents?.length!==2||merge.parents[0].sha!==pr.baseSha||merge.parents[1].sha!==pr.sha||
    merge.tree.sha!==await treeAt(api,pr.sha))throw conflict('The test merge tree differs from the reviewed head. Bring the branch up to date and repeat verification.')
  return {...current,candidateTree:merge.tree.sha}
}

// Restrict receipts to the pinned workflow, the same repository, the latest
// matching attempt, the current pull request and the exact head/base pair.
export async function actionsEvidence(api,c,pr,mergedProof=null){
  const path='/contents/'+c.workflow+'?ref='+validateSHA(pr.sha)
  const source=await api.get(path)
  if(source.sha!==c.workflowBlob||source.type!=='file')throw conflict('The reviewed workflow changed. Review the new workflow before proceeding.')
  const runs=await api.list('/actions/runs?event=pull_request&head_sha='+pr.sha,'workflow_runs')
  const linked=r=>r.pull_requests?.some(row=>row.number===pr.number&&row.head?.sha===pr.sha&&row.base?.sha===pr.baseSha)
  // GitHub may empty pull_requests after closing the PR. Only a confirmed
  // two-parent merge may reuse the exact link recorded while it was open.
  const saved=r=>mergedProof&&r.pull_requests?.length===0&&mergedProof.run===r.id&&mergedProof.attempt===r.run_attempt&&
    mergedProof.pr===pr.number&&mergedProof.sha===pr.sha&&mergedProof.base===pr.baseSha&&mergedProof.suite===r.check_suite_id
  const eligible=runs.filter(r=>r.path===c.workflow&&r.event==='pull_request'&&r.head_sha===pr.sha&&
    r.head_repository?.id===c.repositoryId&&r.repository?.id===c.repositoryId&&
    (linked(r)||saved(r)))
    .sort((a,b)=>b.id-a.id||b.run_attempt-a.run_attempt)
  return verifyJobs(api,c,pr,eligible[0],mergedProof)
}

// A green PR only covers the proposed change. Wait for the new branch commit
// on the exact pushed SHA before advancing the linked handoff or task.
export async function branchEvidence(api,c,branch,sha){
  validateSHA(sha)
  if(!['main','develop'].includes(branch))throw denied()
  if(await ref(api,branch)!==sha)throw conflict('The destination branch moved before integration checks.')
  const source=await api.get('/contents/'+c.workflow+'?ref='+sha)
  if(source.sha!==c.workflowBlob||source.type!=='file')throw conflict('The integrated workflow differs from the approved version.')
  const runs=await api.list('/actions/runs?event=push&head_sha='+sha,'workflow_runs')
  const match=runs.filter(r=>r.path===c.workflow&&r.event==='push'&&r.head_sha===sha&&r.head_branch===branch&&
    r.head_repository?.id===c.repositoryId&&r.repository?.id===c.repositoryId)
    .sort((a,b)=>b.id-a.id||b.run_attempt-a.run_attempt)[0]
  if(!match||match.status!=='completed')throw pending('Waiting for integration checks on '+branch+' at '+sha+'.')
  const verified=await verifyJobs(api,c,{sha},match)
  if(await ref(api,branch)!==sha)throw conflict('The destination changed during integration checks.')
  return {...verified,branch}
}

async function verifyJobs(api,c,pr,run,mergedProof){
  if(!run||run.status!=='completed')throw pending('Waiting for a current GitHub Actions run on this pull request.')
  if(run.conclusion!=='success')throw blockedCI('GitHub Actions reported '+String(run.conclusion||'incomplete')+' on run '+run.id+'.')
  const checks=await api.list('/commits/'+pr.sha+'/check-runs?filter=all','check_runs')
  const jobs=await api.list('/actions/runs/'+run.id+'/attempts/'+run.run_attempt+'/jobs','jobs')
  const proof=c.jobs.map(name=>{
    const matching=jobs.filter(j=>j.name===name&&j.head_sha===pr.sha&&j.run_id===run.id)
    if(matching.length!==1)throw blockedCI('Missing or duplicate required job '+name+'.')
    const [job]=matching
    if(!job||job.status!=='completed'||job.conclusion!=='success')throw blockedCI('Missing or failed required job '+name+'.')
    const check=checks.filter(x=>x.name===name&&x.app?.id===15368&&x.check_suite?.id===run.check_suite_id&&x.head_sha===pr.sha)
      .sort((a,b)=>b.id-a.id)[0]
    if(!check||check.status!=='completed'||check.conclusion!=='success'||
      !job.check_run_url?.endsWith('/check-runs/'+check.id))throw blockedCI('The check receipt for '+name+' is invalid or superseded.')
    if(mergedProof&&!mergedProof.proof.some(item=>item.id===check.id&&item.job===job.id&&item.name===name)){
      throw conflict('The previously verified job and check identities changed.')
    }
    const duration=Date.parse(job.completed_at)-Date.parse(job.started_at)
    return {name,id:check.id,job:job.id,url:job.html_url,ms:Number.isFinite(duration)&&duration>=0?duration:null}
  })
  return {run:run.id,suite:run.check_suite_id,pr:pr.number,attempt:run.run_attempt,url:run.html_url,sha:pr.sha,base:pr.baseSha,proof}
}
export function selectReview(rows,reviewer,pr,gate,revision){
  if(!reviewer||reviewer.id===pr.user.id||reviewer.login===pr.user.login)throw denied()
  const formal=rows.filter(r=>['APPROVED','CHANGES_REQUESTED','DISMISSED'].includes(r.state)).sort((a,b)=>a.id-b.id)
  const latest=new Map(formal.map(r=>[r.user.id,r]))
  if([...latest.values()].some(r=>r.state==='CHANGES_REQUESTED'))throw blocked('A reviewer still requests changes.')
  const phrase=instruction(gate,revision)
  const identity=r=>r.user.type==='User'&&r.user.id===reviewer.id&&r.user.login===reviewer.login
  const valid=r=>r&&identity(r)&&r.state==='APPROVED'&&r.commit_id===pr.head.sha
  if(!valid(latest.get(reviewer.id)))throw pending('The assigned human must approve the current commit in GitHub.')
  const signed=formal.findLast(r=>valid(r)&&r.body?.split(/\r?\n/).some(line=>line.trim()===phrase))
  if(!signed)throw pending('Include the displayed confirmation line in the assigned human’s GitHub review.')
  if(formal.some(r=>identity(r)&&r.id>signed.id&&r.state!=='APPROVED'))throw blocked('An earlier approval was superseded.')
  return {id:signed.id,actor:signed.user.login,actorId:signed.user.id,url:signed.html_url,at:signed.submitted_at,
    gate,revision,pr:pr.number,sha:pr.head.sha,base:pr.base.sha}
}
export async function verifiedGate(api,c,pr,reviewer,gate,revision){
  const current=await currentPull(api,c,pr)
  const rows=await api.list('/pulls/'+pr.number+'/reviews')
  const record=selectReview(rows,reviewer,current,gate,revision)
  const checks=await actionsEvidence(api,c,pr)
  const again=await currentPull(api,c,pr)
  if(again.candidateTree!==current.candidateTree)throw conflict('Merge candidate changed during review verification.')
  return {...record,checks,tree:current.candidateTree}
}
export async function mergeVerified(api,c,pr,receipts){
  if(!receipts.length||receipts.some(r=>!r||r.pr!==pr.number||r.sha!==pr.sha||r.base!==pr.baseSha||
    !r.tree||r.tree!==receipts[0].tree||!r.checks?.run))throw denied()
  const expected=receipts.at(-1).tree
  const confirmed=async()=>{
    const result=await api.get('/pulls/'+pr.number)
    if(!result.merged)return null
    if(result.id!==pr.id||result.head.sha!==pr.sha||result.head.ref!==pr.branch||result.base.ref!==pr.base||
      result.head.repo?.id!==c.repositoryId||result.base.repo?.id!==c.repositoryId)throw conflict('Unexpected merge source.')
    const commit=await api.get('/git/commits/'+validateSHA(result.merge_commit_sha))
    if(commit.parents.length!==2||commit.parents[0].sha!==pr.baseSha||commit.parents[1].sha!==pr.sha||
        commit.tree.sha!==expected||await ref(api,pr.base)!==commit.sha)throw conflict('The integrated GitHub tree is different. Inspect the merge before proceeding.')
    // A prior merge can be a deliberate manual action or a lost write receipt.
    // Pin its two parents. GitHub can report a newer base tip on a closed PR.
    await validate({...result,base:{...result.base,sha:pr.baseSha}})
    const integration=await branchEvidence(api,c,pr.base,commit.sha)
    return {merge:commit.sha,tree:expected,pr:pr.number,integration}
  }
  async function validate(current){
    const reviews=await api.list('/pulls/'+pr.number+'/reviews')
    for(const r of receipts){
      const verified=selectReview(reviews,{login:r.actor,id:r.actorId},current,r.gate,r.revision)
      if(verified.id!==r.id)throw conflict('The signed GitHub review changed.')
    }
    const checks=await actionsEvidence(api,c,pr,current.merged?receipts.at(-1).checks:null)
    if(receipts.some(r=>checks.run!==r.checks.run||checks.attempt!==r.checks.attempt)){
      throw conflict('The GitHub checks have been superseded. Reapprove the candidate.')
    }
  }
  const prior=await confirmed()
  if(prior)return prior
  if(c.allowMerge!==true)throw pending('The approved pull request needs a manual GitHub merge commit.')
  const current=await currentPull(api,c,pr)
  if(current.candidateTree!==expected)throw conflict('The approved merge tree is no longer current.')
  await validate(current)
  await api.verify()
  if(await ref(api,pr.base)!==pr.baseSha)throw conflict('Branch tip advanced. Repeat verification.')
  const result=await api.write('PUT','/pulls/'+pr.number+'/merge',{sha:pr.sha,merge_method:'merge'})
  if(!result.merged)throw blocked('The GitHub merge was not confirmed.')
  return await confirmed()||Promise.reject(pending('Waiting for the confirmed merge commit.'))
}
export function reviewerFor(store,p,actor,config){
  const user=store.members(p.id).find(m=>m.id===actor)
  const mapped=user&&Object.hasOwn(config.reviewers||{},user.login)&&config.reviewers[user.login]
  requireThat(mapped,'The assigned member needs a verified GitHub identity mapping.',403,'permission')
  return mapped
}
