import { requireThat } from './errors.mjs'

const personal=/^[A-Za-z0-9-]+\/[A-Za-z0-9_.-]+$/
const allowed=(slug,id)=>personal.test(slug)&&!slug.includes('..')&&Number.isSafeInteger(id)&&id>0
export const managedFields=['Phase','Role','Priority','Owner','Decision','PR','Verification']
const slot=name=>'Teamroom '+name
const titleFor=id=>'Teamroom · implementation '+id
const isOwner=(o,who)=>o?.__typename==='User'&&o.login===who.login&&o.id===who.node_id
const complete=connection=>{
  requireThat(connection?.pageInfo?.hasNextPage===false&&Array.isArray(connection.nodes),'Incomplete board listing. Check the project size and permissions.')
  return connection.nodes
}

// The issue list is authoritative. A card can only annotate that list, never
// grant permission, close an issue, claim a test result or unlock a job.
export async function issueBoard({api,rows,slug,id,now=Date.now()}){
  requireThat(allowed(slug,id),'Specify a personal repository and numeric ID.')
  const who=await api('GET','user')
  requireThat(who.type==='User'&&who.login===slug.split('/')[0]&&who.node_id,'The selected personal account changed.')
  const repo=await api('GET','repos/'+slug)
  requireThat(repo.full_name===slug&&repo.id===id&&repo.node_id&&repo.owner?.login===who.login&&repo.owner?.type==='User'&&
    repo.owner.id===who.id&&repo.owner.node_id===who.node_id&&!repo.archived&&!repo.disabled&&repo.has_issues,
    'The repository does not match this personal account.')
  const all=[]
  for(let n=1;n<=80;n++){
    const page=await api('GET','repos/'+slug+'/issues?state=all&per_page=100&page='+n)
    requireThat(Array.isArray(page),'Incomplete issue list.')
    all.push(...page.filter(x=>!x.pull_request))
    if(page.length<100)break
    requireThat(n<80,'Too many issues for a complete board.')
  }
  const work=rows.map(row=>{
    const hits=all.filter(x=>x.body?.includes('<!-- teamroom-plan '+id+' '+row.id+' -->'))
    const hit=hits[0]
    requireThat(hits.length===1&&hit.node_id&&Number.isSafeInteger(hit.number)&&hit.number>0&&['open','closed'].includes(hit.state),
      'Missing or duplicate issue for '+row.id+'. Run the backlog preview first.')
    const phase=row.id.split('.')[0]
    const owner=hit.assignees?.map(x=>x.login).join(', ')||'Unassigned'
    const fields={Phase:phase,Role:row.role,Priority:phase==='M8'?'Later':phase==='M7'||phase==='L'?'Qualification':'Core',
      Owner:owner,Decision:/^(L|M[78])$/.test(phase)?'CTO / quality lead':'Assigned operator',PR:'Unlinked',Verification:'Evidence required'}
    return {id:row.id,number:hit.number,node:hit.node_id,state:hit.state,
      summary:String(hit.title).replace('['+row.id+'] ','').slice(0,180),milestone:row.milestone,
      fields,depends:row.depends,updated:hit.updated_at}
  })
  requireThat(new Set(work.map(i=>i.node)).size===work.length,'One issue matched multiple packages.')
  const open=new Set(work.filter(i=>i.state==='open').map(i=>i.id))
  for(const item of work)item.pending=item.depends.filter(x=>open.has(x))
  return {who,repo,board:{at:now,slug,id,work}}
}

const overview=`query TeamroomBoards($owner:String!,$repo:String!){
  viewer{login id}
  repository(owner:$owner,name:$repo){id owner{__typename ... on User {id login}}
    projectsV2(first:100){pageInfo{hasNextPage} nodes{id title owner{__typename ... on User{id login}}}}}
}`
const inspect=`query TeamroomBoard($project:ID!){
  viewer{login id}
  node(id:$project){... on ProjectV2{
    id title url number public closed viewerCanUpdate owner{__typename ... on User{id login}}
    repositories(first:2){pageInfo{hasNextPage} nodes{id}}
    fields(first:60){pageInfo{hasNextPage} nodes{__typename ... on ProjectV2Field{id name dataType}
      ... on ProjectV2SingleSelectField{id name} ... on ProjectV2IterationField{id name}}}
    items(first:100){pageInfo{hasNextPage} nodes{id content{__typename ... on Issue{id repository{id}}}
      fieldValues(first:60){pageInfo{hasNextPage} nodes{
        ... on ProjectV2ItemFieldTextValue{text field{... on ProjectV2Field{id}}}}}}}
  }}
}`
const mutations={
  project:`mutation TeamroomCreate($input:CreateProjectV2Input!){createProjectV2(input:$input){projectV2{id}}}`,
  field:`mutation TeamroomField($input:CreateProjectV2FieldInput!){createProjectV2Field(input:$input){projectV2Field{... on ProjectV2Field{id}}}}`,
  card:`mutation TeamroomCard($input:AddProjectV2ItemByIdInput!){addProjectV2ItemById(input:$input){item{id}}}`,
  value:`mutation TeamroomValue($input:UpdateProjectV2ItemFieldValueInput!){updateProjectV2ItemFieldValue(input:$input){projectV2Item{id}}}`
}
export const projectDocument=query=>query===inspect||[mutations.field,mutations.card,mutations.value].includes(query)
export async function syncBoard({scope,graph,apply=false}){
  const {who,repo,board,pinned}=scope
  if(pinned)requireThat(allowed(board.slug,board.id)&&pinned.id&&pinned.number>0&&repo.id===board.id&&
    repo.full_name===board.slug&&repo.visibility==='private'&&repo.owner?.type==='User'&&repo.owner?.id===who.id&&
    repo.owner.node_id===who.node_id&&who.type==='User'&&repo.owner.login===who.login&&board.slug.split('/')[0]===who.login,
    'The selected private repository or personal project owner changed.')
  const [owner,name]=board.slug.split('/')
  const title=titleFor(board.id),changes=[],differences=[]
  const identify=result=>requireThat(result?.viewer?.id===who.node_id&&result.viewer.login===owner,'Selected personal login changed.')
  const locate=async()=>{
    const result=await graph(overview,{owner,repo:name})
    identify(result)
    requireThat(isOwner(result.repository?.owner,who)&&result.repository.id===repo.node_id,'Unexpected project repository.')
    const matches=complete(result.repository.projectsV2).filter(p=>p.title===title)
    requireThat(matches.length<2&&(!matches[0]||isOwner(matches[0].owner,who)),'Conflicting board. Reconcile the owner and title first.')
    return matches[0]?.id
  }
  const view=async project=>{
    const result=await graph(inspect,{project})
    identify(result)
    const p=result.node
    const bound=pinned?p?.number===pinned.number&&p?.public===false&&p?.viewerCanUpdate:p?.title===title
    requireThat(p?.id===project&&bound&&!p.closed&&isOwner(p.owner,who)&&(!apply||p.viewerCanUpdate),'The board is closed, inaccessible or owned by someone else.')
    const links=complete(p.repositories)
    requireThat(links.length===1&&links[0].id===repo.node_id,'Use one dedicated board linked only to the selected repository.')
    const cards=complete(p.items),fields=complete(p.fields)
    const ids=new Set(board.work.map(x=>x.node)),seen=new Set()
    requireThat(ids.size===board.work.length&&[...ids].every(v=>typeof v==='string'&&v.length),'Invalid or duplicate issue identity.')
    for(const x of cards){
      requireThat(x.content?.__typename==='Issue'&&x.content.repository.id===repo.node_id&&!seen.has(x.content.id)&&(pinned||ids.has(x.content.id)),'Unexpected, duplicate or foreign board item. Review manually.')
      seen.add(x.content.id)
      complete(x.fieldValues)
    }
    return {project:p,cards,fields}
  }
  const change=async(kind,key,input)=>{
    changes.push({kind,key})
    if(apply){
      requireThat(input,'Unconfirmed project resource.')
      return graph(mutations[kind],{input})
    }
  }
  let project=pinned?.id||await locate()
  if(!project){
    const result=await change('project',title,{ownerId:who.node_id,title,repositoryId:repo.node_id})
    if(apply){
      project=await locate()
      requireThat(project&&result?.createProjectV2?.projectV2?.id===project,'The new board was not confirmed. Run the preview again.')
    }
  }
  const saved=project?await view(project):{fields:[],cards:[]}
  const fields={}
  for(const name of managedFields){
    const matches=saved.fields.filter(x=>x.name===slot(name))
    requireThat(matches.length<2&&(!matches[0]||matches[0].dataType==='TEXT'),'A managed field has a conflicting type or name.')
    let key=matches[0]?.id
    if(!key){
      const result=await change('field',name,{projectId:project,name:slot(name),dataType:'TEXT'})
      key=result?.createProjectV2Field?.projectV2Field?.id
      if(apply)requireThat(key,'A field was not confirmed.')
    }
    fields[name]=key
  }
  for(const work of board.work){
    const item=saved.cards.find(x=>x.content.id===work.node)
    let key=item?.id
    if(!key){
      const result=await change('card',work.id,{projectId:project,contentId:work.node})
      key=result?.addProjectV2ItemById?.item?.id
      if(apply)requireThat(key,'The new item was not confirmed.')
    }
    const values=item?complete(item.fieldValues):[]
    for(const name of managedFields){
      const old=values.find(v=>v.field?.id&&v.field.id===fields[name])?.text
      const desired=work.fields[name]
      if(old===desired)continue
      const previous=pinned?.values?.[work.node]?.[name]
      if((old!=null&&old!==''&&old!==previous)||(previous!=null&&!old)){
        differences.push({id:work.id,field:name})
        continue
      }
      const result=await change('value',work.id+' '+name,{projectId:project,itemId:key,fieldId:fields[name],value:{text:desired}})
      if(apply)requireThat(result?.updateProjectV2ItemFieldValue?.projectV2Item?.id===key,'Unconfirmed field update.')
    }
  }
  if(apply&&changes.length){
    const check=await syncBoard({scope,graph,apply:false})
    requireThat(check.project===project&&!check.changes.length,'Some board writes are pending. Run a new preview before continuing.')
    return {...check,changes}
  }
  return {project,url:saved.project?.url,changes,differences}
}
