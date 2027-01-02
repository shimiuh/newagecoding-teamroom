import { readFileSync,existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { readProcedures } from './handbook.mjs'
import { guides } from './topics.mjs'
import { agents,coverage,order,gates,policy,rulesRevision } from './contracts.mjs'
import { missing } from './errors.mjs'

const home=resolve(import.meta.dirname,'..')
export function catalog(){
  const glossary=JSON.parse(readFileSync(resolve(home,'web/glossary.json')))
  return {agents,order,gates,policy,rulesRevision,coverage,glossary,
    guides:guides.map(({points,...g})=>({...g,topics:points.length,draft:existsSync(resolve(home,'manual',g.path))}))}
}
export function reader(key){
  const guide=guides.find(g=>g.id===key)
  if(!guide)throw missing()
  const path=resolve(home,'manual',guide.path)
  const draft=existsSync(path)?readProcedures(readFileSync(path,'utf8')):[]
  return {...guide,points:guide.points.map((t,i)=>({...t,draft:draft[i]?.trim()}))}
}
