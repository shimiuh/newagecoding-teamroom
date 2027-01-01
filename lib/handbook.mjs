import { agents,coverage } from './contracts.mjs'

// Editorial examples never become worker instructions. This header connects
// the example to the original source and the independently enforced control.
export const separator='<!-- draft procedure -->'
const byID=new Map(coverage.map(r=>[r.id,r]))
export function guidance(t){
  const item=byID.get(t.id)
  const rule=t.rule
  return [
    '> **'+item.id+' · '+agents[item.agent].name+' · '+item.trigger+'**',
    '>',
    '> '+rule,
    '>',
    '> **'+item.mode+'** · '+item.evidence,
    '>',
    '> '+item.exception,
    '',separator,''
  ].join('\n')
}
export function guideText(g,procedure){
  const owner=agents[byID.get(g.points[0].id).agent]
  return [
    '# Phase '+g.id+' — '+g.name,
    'Teamroom working edition · Draft for independent review',
    g.purpose,
    'Follow the approved scope and the assigned human reviewer. The examples below are hypothetical. They confer no permissions. In a conflict, stop and apply the source rule and current project controls before continuing.',
    'Responsible agent · '+owner.name+' · '+owner.title,
    ...g.points.map((t,i)=>'## '+(i+1)+') '+t.title+'\n\n'+guidance(t)+'\n'+procedure(t).trim())
  ].join('\n\n')+'\n'
}
export function readProcedures(raw){
  return raw.split(/^## \d+\) [^\n]+\n/gm).slice(1).map(body=>body.split(separator).at(-1).trim())
}
