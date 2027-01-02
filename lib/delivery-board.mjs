import { syncBoard,managedFields } from './project-board.mjs'
import { denied,blocked } from './errors.mjs'

// Project cells only ever contain fixed role and state text, task IDs and
// links to already-shared GitHub work. No model text or local identities.
const roles={brief:'Maya',design:'Theo',tests:'Jules',code:'Jules',repair:'Jules',review:'Iris',
  ci:'GitHub Actions',qa:'Nina',release:'Leo',integrate:'Coordinator',initialize:'Coordinator',
  promote:'Coordinator','confirm-handoff':'Coordinator',build:'Team',done:'Complete'}
function row(id,issue,status,pr,done,question){
  if(!issue?.node)throw blocked('The GitHub issue has no board identity.')
  const role=done?'Complete':question?'Decision owner':roles[status]||'Assigned reviewer'
  const approval=question||status.endsWith('-review')||status==='engineering'
  const run=pr?.checks?.run
  const fields={Phase:done?'Complete':question?'Decision pending':status,Role:role,Priority:'Core',
    Owner:done?'Closed':role,Decision:done?'Recorded':approval?'Pending human review':'No open decision',
    PR:pr?.number?'#'+pr.number:'Pending',Verification:done?'Integrated':run?'Actions '+run:'Evidence required'}
  return {id,node:issue.node,fields}
}
export function deliveryCards(p,m){
  const question=task=>p.questions.some(q=>q.status==='open'&&(!q.task||q.task===task))
  const done=!!m.handoff||p.phase==='done'
  const latest=m.handoff?.pr??m.reviews['project-release']?.number??m.documents.handoff?.number??
    m.documents.design?.number??m.documents.brief?.number
  const work=[row('project',m.root,p.phase,m.pulls[latest],done,question(null))]
  for(const t of p.tasks){
    const item=m.tasks[t.id]
    if(!item?.record)continue
    const pr=m.pulls[item.pr]
    work.push(row(t.id,item.record,t.status,pr,t.status==='done'&&pr?.status==='merged',question(t.id)))
  }
  return work
}
export async function deliveryBoard(api,c,repo,work=[],values={},apply=false){
  if(!c.project||!api.board)throw denied()
  const {who,graph}=await api.board()
  const pinned={id:c.project.node,number:c.project.number,values}
  const board={slug:c.slug,id:c.repositoryId,work}
  const result=await syncBoard({scope:{who,repo,pinned,board},graph,apply})
  const updated={}
  for(const card of work){
    updated[card.node]={}
    for(const name of managedFields){
      if(!result.differences.some(d=>d.id===card.id&&d.field===name))
        updated[card.node][name]=card.fields[name]
      else if(values[card.node]?.[name]!=null)updated[card.node][name]=values[card.node][name]
    }
  }
  return {url:'https://github.com/users/'+who.login+'/projects/'+pinned.number,
    id:pinned.id,values:updated,differences:result.differences}
}
