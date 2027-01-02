import { createHash } from 'node:crypto'
import { Fault,blocked,requireThat } from './errors.mjs'
import { digest } from './contracts.mjs'
import { checkPath } from './isolated.mjs'

const truth=(condition,reason)=>{
  if(!condition)throw new Fault(reason,409,'conflict')
}
const hex=/^[0-9a-f]{40}$/
export function validateSHA(value){
  truth(hex.test(value),'A GitHub revision is missing or invalid.')
  return value
}
export function blobID(value){
  return createHash('sha1').update('blob '+Buffer.byteLength(value)+'\0').update(value).digest('hex')
}
export function safeShared(data){
  const value=String(data)
  // A final boundary for accidental credentials. No arbitrary raw event, actor
  // identity, transcript, model connection, OS path or diagnostic is serialized.
  if(/(?:github_pat_|gh[opusr]_|sk-(?:proj-)?)[A-Za-z0-9_-]{16,}|-----BEGIN .*PRIVATE KEY|(?:authorization|password|access.token|private.key)\s*[:=]\s*\S{5,}|\/(?:Users|home)\/[^/]+\/|eyJ[\w-]{16,}\.[\w-]{16,}\./i.test(value)){
    throw blocked('Potentially private material needs review before GitHub synchronization.')
  }
  return value
}
const escapeMarkdown=s=>safeShared(s).replaceAll('@','@\u200b').replaceAll('<!--','&lt;!--').replaceAll('\r','')
const unique=(rows,label)=>{
  truth(rows.length<2,'Duplicate GitHub '+label+' records. Reconcile before resuming.')
  return rows[0]
}
export function spaceFor(p){
  const key=p.id.replaceAll('-','').slice(0,16)
  const cycle=p.run.replaceAll('-','').slice(0,12)
  truth(/^[a-f0-9]{16}$/.test(key)&&/^[a-f0-9]{12}$/.test(cycle),'Invalid project scope.')
  return {folder:'applications/'+key+'-'+cycle,branch:'teamroom/'+key+'/'+cycle+'-',key,cycle}
}
export const marker=(c,p,action)=>'<!-- teamroom:'+c.repositoryId+':'+p.id+':'+digest(action).slice(0,32)+' -->'
function named(number){
  requireThat(Number.isSafeInteger(number)&&number>0,'A GitHub record ID is missing.')
  return number
}
export async function issue(api,c,p,key,title,description,milestone=null){
  const tag=marker(c,p,key)
  const heading=escapeMarkdown(title).replace(/\s+/g,' ').slice(0,180).trim()
  const body=escapeMarkdown(description)+'\n\n'+tag
  const read=async()=>unique((await api.list('/issues?state=all')).filter(i=>!i.pull_request&&i.body?.includes(tag)),'issue')
  let item=await read()
  if(!item){
    const result=await api.write('POST','/issues',{title:heading,body,...(milestone&&{milestone:named(milestone.number)})})
    item=await api.get('/issues/'+named(result.number))
  }
  truth(item?.body===body&&item.title===heading&&!item.pull_request&&item.state==='open','GitHub did not confirm this issue or it changed during delivery.')
  if(milestone)truth(item.milestone?.id===milestone.id&&item.milestone?.number===milestone.number,'GitHub returned a different milestone for this task.')
  return {number:item.number,id:item.id,url:item.html_url,node:item.node_id,state:item.state,updated:item.updated_at,
    content:digest([item.title,item.body])}
}
export async function comment(api,c,p,number,key,body){
  const tag=marker(c,p,key)
  const path='/issues/'+named(number)+'/comments'
  const prior=unique((await api.list(path)).filter(item=>item.body?.includes(tag)),'comment')
  const message=escapeMarkdown(body)+'\n\n'+tag
  if(prior){
    truth(prior.body===message,'A shared comment was edited. Inspect the discrepancy.')
    return prior.html_url
  }
  const sent=await api.write('POST',path,{body:message})
  const saved=await api.get('/issues/comments/'+named(sent.id))
  truth(saved?.body?.includes(tag),'Missing GitHub comment confirmation.')
  return saved.html_url
}
export async function dependency(api,child,parent){
  const path='/issues/'+named(child)+'/dependencies/blocked_by'
  const linked=async()=>(await api.list(path)).some(i=>i.id===parent.id)
  if(!await linked()){
    await api.write('POST',path,{issue_id:named(parent.id)})
    truth(await linked(),'Missing GitHub dependency confirmation.')
  }
}
export async function subIssue(api,root,child){
  const path='/issues/'+named(root)+'/sub_issues'
  const linked=async()=>(await api.list(path)).some(i=>i.id===child.id)
  if(!await linked()){
    await api.write('POST',path,{sub_issue_id:named(child.id)})
    truth(await linked(),'Missing GitHub sub-issue confirmation.')
  }
}
export async function ref(api,name){
  truth(/^(?:main|develop|teamroom\/[a-z0-9-]+\/[a-z0-9-]+)$/.test(name),'Branch outside the approved namespace.')
  const row=await api.maybe('/git/ref/heads/'+name)
  return row?validateSHA(row.object.sha):null
}
export async function treeAt(api,sha){
  const record=await api.get('/git/commits/'+validateSHA(sha))
  truth(record.sha===sha,'GitHub returned a different commit.')
  return validateSHA(record.tree.sha)
}
export async function treeFiles(api,tree){
  const reply=await api.get('/git/trees/'+validateSHA(tree)+'?recursive=1')
  truth(!reply.truncated&&reply.sha===tree,'The complete Git tree could not be verified.')
  return new Map(reply.tree.filter(f=>f.type!=='tree').map(f=>[f.path,{sha:f.sha,mode:f.mode,type:f.type}]))
}
const same=(a,b)=>a?.sha===b?.sha&&a?.mode===b?.mode&&a?.type===b?.type
async function verifyWrite(api,before,tree,changes){
  const after=await treeFiles(api,tree)
  const expected=new Map(before)
  for(const file of changes)expected.set(file.path,{mode:'100644',type:'blob',sha:blobID(file.content)})
  truth(after.size===expected.size&&[...after].every(([name,obj])=>same(obj,expected.get(name))),
    'GitHub changed paths beyond the approved file set.')
}
export async function pushSnapshot(api,c,p,{name,base,prior,files,title,key}){
  const space=spaceFor(p)
  truth(name.startsWith(space.branch)&&/^[a-z0-9-]+$/.test(name.slice(space.branch.length)),'The proposed branch is outside this work item.')
  const parent=validateSHA(prior||base)
  const current=await ref(api,name)
  const note=marker(c,p,key)
  const list=Object.entries(files).map(([path,value])=>{
    checkPath(path)
    requireThat(typeof value==='string'&&Buffer.byteLength(value)<=110000,'File exceeds the allowed size.')
    return {path:space.folder+'/'+path,mode:'100644',type:'blob',content:safeShared(value)}
  })
  const parentTree=await treeAt(api,parent)
  const before=await treeFiles(api,parentTree)
  const edits=list.filter(f=>before.get(f.path)?.sha!==blobID(f.content))
  if(!edits.length){
    truth(current===parent,'No approved changes were found for this branch.')
    return {name,sha:parent,tree:parentTree}
  }
  if(current!==prior){
    // Lost acknowledgment after ref creation or advance. Never force an update.
    truth(current,'An expected branch is missing.')
    const tip=await api.get('/git/commits/'+current)
    truth(tip.message.includes(note)&&tip.parents.length===1&&tip.parents[0].sha===parent,'The remote branch moved independently.')
    await verifyWrite(api,before,tip.tree.sha,edits)
    return {name,sha:current,tree:tip.tree.sha}
  }
  const tree=await api.write('POST','/git/trees',{base_tree:parentTree,tree:edits})
  await verifyWrite(api,before,tree.sha,edits)
  const result=await api.write('POST','/git/commits',{message:escapeMarkdown(title).slice(0,155)+'\n\n'+note,tree:tree.sha,parents:[parent]})
  validateSHA(result.sha)
  truth(await ref(api,name)===current,'Branch changed while preparing the commit.')
  if(!current)await api.write('POST','/git/refs',{ref:'refs/heads/'+name,sha:result.sha})
  else await api.write('PATCH','/git/refs/heads/'+name,{sha:result.sha,force:false})
  truth(await ref(api,name)===result.sha&&await treeAt(api,result.sha)===tree.sha,'GitHub did not confirm the exact new tree.')
  return {name,sha:result.sha,tree:tree.sha}
}
export async function pull(api,c,p,params){
  const {base,baseSha,branch,sha,title,key,description,draft=false}=params
  const tag=marker(c,p,key)
  const query='/pulls?state=all&head='+encodeURIComponent(c.slug.split('/')[0]+':'+branch)+'&base='+base
  // The long-lived develop → main pair has one pull request per release.
  // A different open PR is a conflict. Closed historical releases are unrelated.
  let hit=unique((await api.list(query)).filter(x=>x.head.ref===branch&&x.base.ref===base&&
    (x.state==='open'||x.body?.includes(tag))),'pull request')
  if(!hit)hit=await api.write('POST','/pulls',{head:branch,base,title:escapeMarkdown(title).slice(0,180),draft,
    body:escapeMarkdown(description)+'\n\n'+tag,maintainer_can_modify:false})
  const pr=await api.get('/pulls/'+named(hit.number))
  truth(pr.body?.includes(tag)&&pr.state==='open'&&pr.head.repo?.id===c.repositoryId&&pr.base.repo?.id===c.repositoryId&&
    pr.head.sha===sha&&pr.base.sha===baseSha&&pr.head.ref===branch&&pr.base.ref===base,'The pull request has an unconfirmed revision or target.')
  return {number:pr.number,id:pr.id,node:pr.node_id,url:pr.html_url,base,baseSha,branch,sha,title,status:'open'}
}
export function instruction(gate,revision){
  return 'Teamroom approve '+gate+' '+revision
}
export function gateLink(pr,gate,revision){
  return {number:pr.number,url:pr.url,sha:pr.sha,baseSha:pr.baseSha,gate,revision,phrase:instruction(gate,revision)}
}
