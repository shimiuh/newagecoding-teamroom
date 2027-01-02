import { ruleset } from '../../lib/branch-policy.mjs'
import assert from 'node:assert/strict'
import { GitHubAPI,githubFailure } from '../../lib/github-api.mjs'
import { blobID } from '../../lib/github-records.mjs'
import { digest } from '../../lib/contracts.mjs'
import { offline } from '../../lib/errors.mjs'

const hash=x=>digest(x).slice(0,40)
export function githubFixture(){
  const workflow='.github/workflows/verify.yml'
  const config={slug:'owner/project',repositoryId:77,ownerId:44,visibility:'private',allowMerge:true,
    reviewers:{tester:{login:'lead',id:4},helper:{login:'operator',id:5}},workflow,workflowBlob:hash('reviewed workflow'),jobs:['test','acceptance']}
  const repo={id:77,full_name:config.slug,owner:{id:44,login:'owner',type:'User'},visibility:'private',has_issues:true}
  const baseTree=hash('original-tree')
  const main=hash('original-head')
  const trees=new Map([[baseTree,[{path:workflow,sha:config.workflowBlob,mode:'100644',type:'blob'}]]])
  const commits=new Map([[main,{sha:main,tree:{sha:baseTree},parents:[]}]])
  const branches=new Map([['main',main],['develop',main]])
  const policy=()=>ruleset({checks:config.jobs}).rules
  const state={rules:{develop:policy(),main:policy()},repo,trees,commits,branches,config,calls:[],issues:[],milestones:[],comments:[],reviews:[],pulls:[],checks:[],lines:[],
    relations:{},actions:'success',interrupt:null,deletedJob:false,changedBlob:false,externalMove:false}
  const url='https://github.com/'+config.slug
  const bot={type:'Bot',login:'fixture[bot]',id:11}
  const getPR=n=>state.pulls.find(row=>row.number===Number(n))
  const prFor=sha=>state.pulls.find(r=>r.head.sha===sha)
  let next=100
  const number=()=>next++
  const makeCommit=(parents,tree,message='fixture')=>{
    const sha=hash([parents,tree,message])
    const value={sha,tree:{sha:tree},message,parents:parents.map(sha=>({sha}))}
    commits.set(sha,value);return value
  }
  function updatePR(row){
    if(row.merged)return row
    const sha=branches.get(row.head.ref)
    const parent=branches.get(row.base.ref)
    if(row.head.sha!==sha||row.base.sha!==parent){
      row.head.sha=sha;row.base.sha=parent
      row.merge_commit_sha=makeCommit([parent,sha],commits.get(sha).tree.sha).sha
      row.run=number()
    }
    return row
  }
  state.sign=(pr,reviewer,phrase,options={})=>{
    const row=updatePR(getPR(pr))
    const id=number()
    const decision={id,pr,user:{...reviewer,type:'User'},body:phrase,submitted_at:new Date().toISOString(),
      commit_id:row.head.sha,state:'APPROVED',html_url:url+'/pull/'+pr+'#pullrequestreview-'+id,...options}
    state.reviews.push(decision)
    return decision
  }
  const pushes=new Map()
  function pushed(sha){
    const r=pushes.get(sha)
    if(!r||state.noPush)return []
    return [{...r,head_branch:state.pushBranch??r.head_branch,
      status:state.pushResult==='pending'?'in_progress':'completed',conclusion:state.pushResult??'success'}]
  }
  function runs(sha){
    const pr=prFor(sha)
    if(!pr)return []
    return [{id:pr.run,path:workflow,repository:repo,head_repository:repo,event:'pull_request',head_sha:sha,
      pull_requests:pr.merged||state.noLink?[]:[{number:pr.number,head:{sha},base:{sha:pr.base.sha}}],check_suite_id:pr.run,status:state.actions==='pending'?'in_progress':'completed',
      conclusion:state.actions,html_url:url+'/actions/runs/'+pr.run,run_attempt:state.runAttempt||1}]
  }
  function jobs(run){
    const p=state.pulls.find(x=>x.run===run)
    const landed=[...pushes.values()].find(x=>x.id===run)
    return config.jobs.map((name,i)=>({name,id:run*10+i,head_sha:landed?.head_sha??p.head.sha,run_id:run,status:'completed',
      started_at:'2026-03-31T10:00:00Z',completed_at:'2026-03-31T10:01:05Z',conclusion:landed?state.pushResult??'success':state.actions,check_run_url:url+'/check-runs/'+(run*10+i),html_url:url+'/actions/runs/'+run+'/job/'+(run*10+i)}))
  }
  function get(path,search){
    if(!path)return repo
    if(path.startsWith('/rules/branches/'))return state.rules[path.split('/').at(-1)]
    if(path.startsWith('/git/ref/heads/')){
      const ref=branches.get(path.slice(15))
      if(!ref)throw githubFailure(404)
      return {object:{sha:ref}}
    }
    if(path.startsWith('/git/commits/'))return commits.get(path.split('/').at(-1))
    if(path.startsWith('/git/trees/')){
      const sha=path.split('/').at(-1)
      return {sha,truncated:false,tree:trees.get(sha)}
    }
    if(path==='/milestones')return state.milestones
    if(path.startsWith('/milestones/')){
      const item=state.milestones.find(row=>row.number===Number(path.split('/')[2]))
      return {...item,open_issues:state.issues.filter(t=>t.milestone?.id===item.id&&t.state==='open').length}
    }
    if(path==='/issues')return state.issues
    if(path==='/pulls')return state.pulls.map(updatePR)
    const [,section,k,kind]=path.split('/')
    const id=Number(k)
    if(section==='issues'){
      if(k==='comments')return state.comments.find(c=>c.id===Number(kind))
      if(kind==='comments')return state.comments.filter(c=>c.pr===id)
      if(kind==='dependencies'||kind==='sub_issues')return state.relations[path]||[]
      return state.issues.find(r=>r.number===id)
    }
    if(section==='pulls'){
      if(k==='comments')return state.lines.find(c=>c.id===Number(kind))
      if(kind==='comments')return state.lines.filter(c=>c.pr===id)
      if(kind==='reviews')return state.reviews.filter(c=>c.pr===id)
      return updatePR(getPR(id))
    }
    if(section==='contents')return {type:'file',sha:state.changedBlob?hash('changed'):config.workflowBlob}
    if(section==='actions'){
      if(path==='/actions/runs')return {workflow_runs:search.get('event')==='push'?pushed(search.get('head_sha')):runs(search.get('head_sha'))}
      return {jobs:state.deletedJob?jobs(Number(kind)).slice(0,1):jobs(Number(kind))}
    }
    if(section==='commits'){
      const receipt=[...runs(k),...pushed(k)].flatMap(run=>jobs(run.id).map(job=>({...job,check_suite:{id:run.id},app:{id:state.imposterApp?20:15368}})))
      return {check_runs:[...receipt,...state.checks.filter(c=>c.head_sha===k)]}
    }
    throw Error('Unexpected GET '+path)
  }
  function write(method,path,body){
    if(path==='/git/trees'){
      const map=new Map(trees.get(body.base_tree).map(item=>[item.path,item]))
      for(const {path,type,mode,content} of body.tree)map.set(path,{path,type,mode,sha:blobID(content)})
      if(state.extraFile)map.set('extra',{path:'extra',type:'blob',mode:'100644',sha:hash('extra')})
      const values=[...map.values()]
      const sha=hash(values)
      trees.set(sha,values)
      return {sha}
    }
    if(path==='/git/commits')return makeCommit(body.parents,body.tree,body.message)
    if(path.startsWith('/git/refs')){
      const key=method==='POST'?body.ref.slice(11):path.slice(16)
      assert.match(key,/^teamroom\//)
      if(method==='POST')assert.equal(branches.has(key),false)
      else assert.equal(body.force,false)
      branches.set(key,body.sha)
      return {sha:body.sha}
    }
    if(path==='/milestones'){
      const n=number()
      const row={...body,number:n,id:n+9000,state:'open',html_url:url+'/milestone/'+n}
      state.milestones.push(row)
      return row
    }
    if(path.startsWith('/milestones/')&&method==='PATCH')return Object.assign(state.milestones.find(row=>row.number===Number(path.split('/')[2])),body)
    if(path==='/issues'){
      const n=number()
      const row={...body,number:n,id:n+5000,node_id:'issue-'+n,state:'open',html_url:url+'/issues/'+n}
      if(body.milestone)row.milestone=state.milestones.find(v=>v.number===body.milestone)
      state.issues.push(row)
      return row
    }
    if(path==='/pulls'){
      const n=number()
      const row={...body,number:n,id:n+5000,user:bot,state:'open',mergeable:true,head:{ref:body.head,repo},base:{ref:body.base,repo},html_url:url+'/pull/'+n}
      state.pulls.push(row)
      return updatePR(row)
    }
    if(path==='/check-runs'){
      const check={...body,id:number()}
      state.checks.push(check)
      return check
    }
    const [,section,key,kind]=path.split('/')
    const n=Number(key)
    if(kind==='comments'){
      const row={...body,id:number(),pr:n,html_url:url+'/issues/'+n}
      ;(section==='issues'?state.comments:state.lines).push(row)
      return row
    }
    if(section==='issues'){
      if(kind==='sub_issues'||kind==='dependencies'){
        const record=state.issues.find(x=>x.id===(body.issue_id||body.sub_issue_id))
        ;(state.relations[path]??=[]).push(record)
        return record
      }
      return Object.assign(state.issues.find(x=>x.number===n),body)
    }
    if(kind==='merge'){
      const pr=updatePR(getPR(n))
      assert.equal(body.sha,pr.head.sha)
      assert.equal(body.merge_method,'merge')
      pr.merged=true;pr.state='closed'
      branches.set(pr.base.ref,pr.merge_commit_sha)
      const run=number()
      pushes.set(pr.merge_commit_sha,{id:run,path:workflow,repository:repo,head_repository:repo,event:'push',head_sha:pr.merge_commit_sha,
        head_branch:pr.base.ref,pull_requests:[],check_suite_id:run,html_url:url+'/actions/runs/'+run,run_attempt:1})
      return {merged:true,sha:pr.merge_commit_sha}
    }
    if(section==='pulls'&&method==='PATCH')return Object.assign(getPR(n),body)
    throw Error('Unexpected mutation '+method+' '+path)
  }
  const transport={async call(method,path,body,signal){
    signal?.throwIfAborted()
    state.calls.push({method,path,body})
    if(state.down)throw offline()
    const [route,params]=path.split('?')
    const answer=method==='GET'?get(route,new URLSearchParams(params)):write(method,route,body)
    if(method!=='GET'&&state.interrupt===route){
      state.interrupt=null
      throw offline('Lost response after write.')
    }
    return structuredClone(answer)
  }}
  state.api=new GitHubAPI(config,transport,{spacing:0})
  return state
}
