import { readFileSync,lstatSync } from 'node:fs'
import { join } from 'node:path'
import { evidence } from './implementation-evidence.mjs'
import { readBacklog } from './backlog.mjs'
import { blocked,requireThat } from './errors.mjs'
import { managedFields } from './project-board.mjs'

export const baseline=()=>readBacklog(readFileSync(new URL('../IMPLEMENTATION_BACKLOG.csv',import.meta.url),'utf8'))
export const snapshotFile=root=>join(root,'implementation-board.json')
export function projection(input,rows=baseline()){
  requireThat(input&&/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/.test(input.slug)&&!input.slug.includes('..')&&
    Number.isSafeInteger(input.id)&&input.id>0&&Number.isSafeInteger(input.at)&&input.work?.length===rows.length,'Invalid board snapshot.')
  const lookup=new Map(input.work.map(x=>[x.id,x]))
  const numbers=new Set()
  const work=rows.map(({id,title,milestone,role,depends,acceptance})=>{
    const item=lookup.get(id)
    requireThat(item&&Number.isSafeInteger(item.number)&&item.number>0&&!numbers.has(item.number)&&
      ['open','closed'].includes(item.state)&&typeof item.summary==='string','Unexpected issue snapshot.')
    numbers.add(item.number)
    return {id,milestone,role,acceptance,depends,number:item.number,state:item.state,evidence:evidence[id],
      summary:(item.summary||title).slice(0,180),url:'https://github.com/'+input.slug+'/issues/'+item.number,
      pending:depends.filter(d=>lookup.get(d)?.state!=='closed'),
      fields:Object.fromEntries(managedFields.map(name=>[name,String(item.fields[name]||'').slice(0,120)]))}
  })
  return {id:input.id,slug:input.slug,at:input.at,work}
}
export function readBoard(root){
  const file=snapshotFile(root)
  try{
    const stat=lstatSync(file)
    requireThat(stat.isFile()&&stat.size<1000000&&!(stat.mode&0o077),'Protect the board snapshot.')
    return projection(JSON.parse(readFileSync(file,'utf8')))
  }catch(e){
    if(e.code==='ENOENT')return null
    throw blocked('Refresh the private board snapshot with the operator command.')
  }
}
