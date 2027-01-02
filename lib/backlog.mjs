import { requireThat } from './errors.mjs'
import { digest } from './contracts.mjs'

// This import deliberately accepts only the generated, quoted, one-record-per-line baseline.
export function readBacklog(csv){
  const [header,...lines]=csv.trim().split(/\r?\n/)
  requireThat(header==='"ID","Milestone","Owner","Status","Depends on","Work package","Deliverable","Acceptance evidence"','Unexpected baseline columns.')
  const ids=new Map()
  const rows=lines.map(line=>{
    requireThat(/^"([^"]|"")*"(,"([^"]|"")*"){7}$/.test(line),'Invalid CSV record.')
    const [id,milestone,role,status,links,title,scope,acceptance]=Array.from(line.matchAll(/(?:^|,)"((?:[^"]|"")*)"/g),m=>m[1].replaceAll('""','"'))
    requireThat(/^(M[0-9]+|L)\.(G[0-9]*|[0-9]+)$/.test(id)&&!ids.has(id)&&status==='Planned','Duplicate or unexpected backlog ID.')
    requireThat([milestone,role,title,scope,acceptance].every(v=>v.trim())&&!/[@<>]|https?:\/\/|\/Users\/|[a-zA-Z]:\\|gh[pousr]_|BEGIN [A-Z ]*PRIVATE KEY/.test(line),'Only a reviewed, public-safe baseline can be imported.')
    const row={id,milestone,role,title,scope,acceptance,depends:links?links.split(' '):[],revision:digest(line)}
    ids.set(id,row)
    return row
  })
  const visited=new Set()
  function visit(id,path=new Set()){
    if(visited.has(id))return
    const row=ids.get(id)
    requireThat(row&&!path.has(id),'Unknown or cyclic prerequisite.')
    for(const dep of row.depends)visit(dep,new Set([...path,id]))
    visited.add(id)
  }
  for(const row of rows)visit(row.id)
  return rows
}

const marker=(repository,key)=>'<!-- teamroom-plan '+repository+' '+key+' -->'
function profile(id){
  if(id.startsWith('L.'))return ['protocol/ (reference only), manual/, scripts/, tests/, lib/topics.mjs','Snapshot, coverage and strict edition checks']
  if(/^M[156]\./.test(id))return ['lib/, web/, scripts/, tests/, .github/, docs/, service.mjs','Unit, integration, access control, recovery and browser tests']
  return ['lib/, web/, scripts/, tests/, docs/, project configuration','Unit and integration checks with isolated synthetic projects']
}
export function issueBody(row,repository){
  const [paths,checks]=profile(row.id)
  return [
    marker(repository,row.id),'## '+row.id+' · '+row.milestone,row.scope,
    '## Evidence required',row.acceptance,'## Delivery contract',
    ['- Responsible role · '+row.role,'- Decision owner · '+(/^(L|M[78])\./.test(row.id)?'CTO / quality lead':'Assigned operator'),
      '- Prerequisites · '+(row.depends.join(', ')||'None'),
      '- Scope · '+paths,'- Test profile · '+checks,
      '- Baseline · IMPLEMENTATION_PLAN.md and IMPLEMENTATION_BACKLOG.csv, record '+row.revision,
      '- Attach the reviewed change, commit and verification results. Record exceptions separately.'].join('\n'),
    'Keep customer data, personal chats and credentials out of this issue. Deployment and external invitations require separate authorization.'
  ].join('\n\n')
}

export async function syncBacklog({api,rows,expected,apply=false,progress=()=>{}}){
  const {slug,id}=expected
  requireThat(/^[\w-]+\/[\w.-]+$/.test(slug)&&Number.isSafeInteger(id)&&id>0,'Pin a personal repository and numeric repository ID.')
  const root='repos/'+slug
  const actor=await api('GET','user')
  const repo=await api('GET',root)
  requireThat(repo.full_name===slug&&repo.id===id&&actor.login===slug.split('/')[0]&&repo.owner.type==='User'&&
    repo.owner.login===actor.login&&repo.owner.id===actor.id&&repo.has_issues&&!repo.archived&&(!apply||repo.permissions?.push),
    'Owner, repository ID, account or permissions changed. No import.')
  const list=async path=>{
    let out=[]
    for(let n=1;n<=100;n++){
      const batch=await api('GET',root+path+(path.includes('?')?'&':'?')+'per_page=100&page='+n)
      requireThat(Array.isArray(batch),'Missing GitHub list.')
      out.push(...batch)
      if(batch.length<100)return out
    }
    throw Error('Paginated response exceeded the import limit.')
  }
  const milestones=await list('/milestones?state=all')
  const issues=(await list('/issues?state=all')).filter(x=>!x.pull_request)
  const changes=[]
  const items={}
  function report(kind,what){
    const action={kind,what}
    changes.push(action)
    progress(action)
  }
  const names=[...new Set(rows.map(row=>row.milestone))]
  const mile=new Map()
  for(const name of names){
    const group=rows.find(x=>x.milestone===name).id.split('.')[0]
    const title=group+' · '+name
    const description=marker(id,group)+'\n'+name+' · Implementation baseline'
    const found=milestones.filter(m=>m.description?.includes(marker(id,group))||m.title===title)
    requireThat(found.length<=1&&(!found[0]||found[0].description?.includes(marker(id,group))),'A milestone conflicts with the import.')
    let m=found[0]
    if(!m){
      report('milestone',title)
      if(apply)m=await api('POST',root+'/milestones',{title,description})
    }
    if(m)mile.set(name,m.number)
  }
  for(const row of rows){
    const title='['+row.id+'] '+row.title
    const found=issues.filter(i=>i.body?.includes(marker(id,row.id))||i.title.startsWith('['+row.id+'] '))
    requireThat(found.length<=1 && (!found[0]||found[0].body?.includes(marker(id,row.id))),'An issue conflicts with '+row.id+'. Reconcile it before retrying.')
    let item=found[0]
    if(!item){
      report('issue',row.id)
      if(apply)item=await api('POST',root+'/issues',{title,body:issueBody(row,id),milestone:mile.get(row.milestone)})
    }
    if(item){
      requireThat(Number.isSafeInteger(item.number)&&Number.isSafeInteger(item.id)&&item.body.includes(marker(id,row.id)),'Unconfirmed issue.')
      items[row.id]={number:item.number,id:item.id,node:item.node_id,url:item.html_url,state:item.state,updated:item.updated_at}
    }
  }
  for(const row of rows){
    if(!row.depends.length)continue
    const item=items[row.id]
    const path=item?'/issues/'+item.number+'/dependencies/blocked_by':null
    const current=item?await list(path):[]
    for(const dep of row.depends){
      if(items[dep]&&current.some(x=>x.id===items[dep].id))continue
      report('dependency',row.id+' after '+dep)
      if(apply){
        await api('POST',root+path,{issue_id:items[dep].id})
        // GitHub can return the dependent issue. Verify the relationship itself.
        requireThat((await list(path)).some(x=>x.id===items[dep].id),'Unconfirmed prerequisite, reconcile before retrying.')
      }
    }
  }
  return {slug,id,apply,changes,items,milestones:mile.size}
}
