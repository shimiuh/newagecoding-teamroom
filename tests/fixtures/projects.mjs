import { offline } from '../../lib/errors.mjs'
import { baseline,projection } from '../../lib/board-view.mjs'
import { issueBoard } from '../../lib/project-board.mjs'

export function syntheticBoard(){
  const owner={id:12,node_id:'user',login:'tester',type:'User'}
  const repo={owner:{...owner},node_id:'repo',id:73,full_name:'tester/board',has_issues:true}
  const rows=baseline()
  const issues=rows.map((row,i)=>({number:i+1,node_id:'i-'+i,state:i===0?'closed':'open',
    title:'['+row.id+'] '+row.title,body:'<!-- teamroom-plan 73 '+row.id+' -->'}))
  const api=async(method,path)=>{
    if(method!=='GET')throw Error('Read-only scope')
    if(path==='user')return owner
    if(path==='repos/tester/board')return repo
    if(path==='repos/tester/board/issues?state=all&per_page=100&page=1')return issues
    throw Error('Out-of-scope query')
  }
  const input={slug:repo.full_name,rows,id:repo.id,api}
  return {input,owner,repo,issues,preview:async()=>projection((await issueBoard(input)).board)}
}

const wrap=nodes=>({pageInfo:{hasNextPage:false},nodes})
export function syntheticProject(login='tester'){
  const owner={login,id:'user',__typename:'User'}
  const viewer={login,id:'user'}
  const fixture={project:null,writes:[],fault:null}
  fixture.graph=async(query,vars)=>{
    const list=fixture.project?[fixture.project]:[]
    if(query.startsWith('query TeamroomBoards('))return {viewer,repository:{owner,id:'repo',projectsV2:wrap(list)}}
    if(query.startsWith('query TeamroomBoard('))return {viewer,node:structuredClone(fixture.project)}
    const {input}=vars
    fixture.writes.push(query)
    const p=fixture.project
    let result
    if(query.startsWith('mutation TeamroomCreate(')){
      if(p||input.ownerId!=='user'||input.repositoryId!=='repo')throw Error('Unexpected duplicate or foreign owner')
      fixture.project={id:'project',url:'https://example.com/board/8',owner,title:input.title,
        viewerCanUpdate:true,closed:false,repositories:wrap([{id:'repo'}]),fields:wrap([]),items:wrap([])}
      result={createProjectV2:{projectV2:{id:fixture.project.id}}}
    }else if(input.projectId!==p.id)throw Error('Wrong project')
    else if(query.startsWith('mutation TeamroomField(')){
      const field={id:'f'+p.fields.nodes.length,dataType:input.dataType,name:input.name}
      p.fields.nodes.push(field)
      result={createProjectV2Field:{projectV2Field:field}}
    }else if(query.startsWith('mutation TeamroomCard(')){
      const item={id:'item'+p.items.nodes.length,content:{id:input.contentId,__typename:'Issue',repository:{id:'repo'}},fieldValues:wrap([])}
      p.items.nodes.push(item)
      result={addProjectV2ItemById:{item:{id:item.id}}}
    }else if(query.startsWith('mutation TeamroomValue(')){
      const item=p.items.nodes.find(x=>x.id===input.itemId)
      const old=item.fieldValues.nodes.find(x=>x.field.id===input.fieldId)
      if(old)old.text=input.value.text
      else item.fieldValues.nodes.push({text:input.value.text,field:{id:input.fieldId}})
      result={updateProjectV2ItemFieldValue:{projectV2Item:{id:item.id}}}
    }else throw Error('Unexpected mutation')
    if(fixture.fault&&query.includes(fixture.fault)){
      fixture.fault=null
      throw offline('Lost receipt')
    }
    return result
  }
  return fixture
}

export function board(g){
  const b=syntheticProject('owner')
  g.config.project={node:'project',number:8,tokenPath:'/private/fixture'}
  g.repo.node_id='repo'
  g.repo.owner.node_id='user'
  b.project={id:'project',public:false,number:8,owner:{login:'owner',id:'user',__typename:'User'},
    viewerCanUpdate:true,closed:false,repositories:wrap([{id:'repo'}]),fields:wrap([]),items:wrap([])}
  g.api.project=async()=>({who:g.repo.owner,graph:b.graph})
  return b
}
