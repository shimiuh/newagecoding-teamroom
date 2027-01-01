import { existsSync,readFileSync,writeFileSync,mkdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { agents,coverage,gates,policy,rulesRevision } from '../lib/contracts.mjs'
import { guides } from '../lib/topics.mjs'
import { requireThat } from '../lib/errors.mjs'

const output=new URL('../docs/plan/controls.md',import.meta.url)
const cell=s=>s.replaceAll('|','\\|').replaceAll('\n',' ')
export function controlIndex(){
  const counts=Object.groupBy(coverage,r=>r.mode)
  requireThat(coverage.length===400&&new Set(coverage.map(c=>c.id)).size===400,'Every topic needs a unique owner and rule.')
  const rows=['# SDLC control index','',
    'Generated from the immutable outlines and the [control map](../../lib/control-map.mjs). The coordinator uses '+policy+' with revision `'+rulesRevision+'`. Approvals refer to this exact rule set. The expanded handbook remains a separate draft.','',
    counts.automatic.length+' automated checks · '+counts['human review'].length+' human review points · '+counts.inapplicable.length+' outside this local delivery profile.','',
    'Open the specified review in Team flow and expand **Playbook** to inspect its instructions. A signed checklist covers the applicable items in its guide. It does not claim a separate reading receipt for each topic. A reviewer may record a reason for excluding a human review point. Blocking issues must go back for changes. Automatic checks cannot be waived. A scope change requires new reviews.','']
  for(const g of guides){
    const points=coverage.filter(c=>c.group===g.id)
    requireThat(points.length===20,'Incomplete guide.')
    const first=points[0]
    const gate=gates[first.gate]
    rows.push('## '+g.id+' · '+g.name,'','[Source outline](../../'+g.path+') · '+agents[first.agent].name+' · '+gate.name+' · '+(first.gate==='release'?'Release owner':'Assigned reviewer')+'.','',
      'Review check '+first.check+' — '+gate.checks[first.check-1],'',
      '| Topic | Handling | Evidence |','| --- | --- | --- |')
    for(const t of points){
      requireThat(t.rule&&t.trigger&&t.exception&&t.evidence&&agents[t.agent]&&gate.checks[t.check-1]&&
        (t.mode!=='automatic'||existsSync(new URL('../'+t.test,import.meta.url))),'Invalid control '+t.id)
      rows.push('| '+t.id+' · '+cell(t.title)+' | '+(t.test?'['+t.control+'](../../'+t.test+')':t.mode)+' | '+cell(t.evidence)+' |')
    }
    rows.push('')
  }
  return rows.join('\n')
}
export function validateControls(){
  requireThat(readFileSync(output,'utf8')===controlIndex(),'Regenerate the control index after reviewing rule changes.')
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(process.argv.includes('--write')){
    mkdirSync(new URL('.',output),{recursive:true})
    writeFileSync(output,controlIndex())
  }
  validateControls()
  console.log('Verified all 400 controls for policy',rulesRevision)
}
