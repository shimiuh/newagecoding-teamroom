import { guides } from './topics.mjs'
import { requireThat,text } from './errors.mjs'

// Each guide points to one concrete check on the project's existing human gate.
// The topic's original instruction supplies the detailed review question.
const reviews={
  '1.1':[2,'Check the scope boundary, constraints and explicit exclusions in the brief.'],
  '1.2':[1,'Name the affected roles, their rights and the result each should see.'],
  '1.3':[3,'Compare a worked example and its failure case against the numbered requirements.'],
  '1.4':[4,'Resolve blockers and assign an owner to each remaining assumption or risk.'],
  '2.1':[1,'Trace a user action, component boundaries and a failure through the proposed architecture.'],
  '2.2':[4,'Match language, dependency and runtime choices to reproducible build steps.'],
  '2.3':[2,'Identify the source of truth, access rules, retention and recovery for stored data.'],
  '2.4':[3,'Review input, output, error and retry behavior at each interface.'],
  '3.1':[3,'Reproduce setup from the recorded baseline and inspect the environment receipt.'],
  '3.2':[2,'Compare the requested step with its files, Git diff, verification command and result.'],
  '3.3':[1,'Read the actual source and findings from independent review.'],
  '3.4':[4,'Check the changed contract, compatibility, rollback and open risks before QA.'],
  '4.1':[1,'Trace every requirement to a test result at the reviewed commit.'],
  '4.2':[3,'Inspect unit inputs, expected values, observed results and independent reproduction.'],
  '4.3':[2,'Exercise an integrated flow, a failure and a recovery on a clean build.'],
  '4.4':[4,'Check for stale evidence, regression risk and any owner still needed.'],
  '5.1':[1,'Match the handoff document and checks to an immutable revision.'],
  '5.2':[4,'Confirm that the requested deliverable ends at a local handoff.'],
  '5.3':[2,'Rehearse setup, verification and rollback with only the handoff materials.'],
  '5.4':[3,'Identify issue intake, support responsibility and operational stop conditions.']
}
const automated={
  '1.1.1':['seed','Preserve the original idea during corrections.','task-flow'],
  '1.1.2':['intake','Require complete inputs, a grant and explicit activation.','task-flow'],
  '2.1.20':['spec','Require approval bound to this design revision before coding.','task-flow'],
  '3.1.4':['baseline','Confirm the expected failing test in a clean environment.','delivery'],
  '3.1.8':['command','Record a repeatable verification command for each feature.','delivery'],
  '3.2.1':['file','Read actual changed paths and reject an extra file.','repository'],
  '3.2.2':['diff','Count additions plus deletions and reject more than 50.','repository'],
  '3.2.3':['step','Identify jobs with a stable step, project, run and candidate.','execution'],
  '3.2.4':['context','Bound the assignment to three named context files.','task-flow'],
  '3.2.5':['spec','Require a current approved specification before dispatch.','task-flow'],
  '3.2.8':['execute','Run the approved examples separately from the submitted module.','program'],
  '3.2.10':['stop','Pause on the third failed verification of one step.','task-flow'],
  '3.2.18':['drift','Invalidate dependent review when scope changes.','task-flow'],
  '3.2.19':['lease','Accept a completed lease once and stop the worker.','execution'],
  '4.1.2':['command','Retain unit and acceptance commands in the exported README.','delivery'],
  '4.4.4':['drift','Rebuild the candidate and compare its tree at handoff.','execution'],
  '4.4.5':['trace','Require a task for every numbered requirement.','task-flow'],
  '5.1.12':['verify','Check all modules again on the proposed handoff tree.','execution'],
  '5.1.19':['sign','Require a current signature by the assigned release owner.','execution'],
  '5.3.17':['stop','Stop after handoff and leave deployment disabled.','execution']
}
const excludes=new Set(['5.2.5','5.2.6','5.2.8','5.2.9','5.2.10','5.2.12','5.2.13','5.2.14','5.2.16','5.2.17','5.2.18'])
export function controls(gates,stages,policy){
  return guides.flatMap(g=>{
    const gate=stages[g.phase-1]
    const [check,review]=reviews[g.id]
    return g.points.map(t=>{
      const checkRule=automated[t.id]
      const excluded=excludes.has(t.id)
      const agent=g.id==='3.3'?'iris':gates[gate].agent
      return {...t,guide:g.name,group:g.id,phase:g.phase,agent,gate,policy,check,trigger:gates[gate].name,
        mode:checkRule?'automatic':excluded?'inapplicable':'human review',
        control:checkRule?.[0]||gate+'-'+check,
        test:checkRule?'tests/'+checkRule[2]+'.test.mjs':null,
        evidence:excluded?'Local delivery creates no hosted service or production deployment. Reassess before changing delivery scope.':checkRule?.[1]||review,
        exception:checkRule?'Correct the failed condition and repeat verification.':excluded?'Reopen the design for any deployment request.':'Return blocking issues. Record a reason for any exclusion with the human decision.'}
    })
  })
}
export function reviewCoverage(rows,gate,exceptions=''){
  const relevant=rows.filter(t=>t.gate===gate)
  const permitted=new Set(relevant.filter(t=>t.mode==='human review').map(t=>t.id))
  const excluded=[]
  requireThat(typeof exceptions==='string'&&exceptions.length<=3200,'Limit topic exceptions to 3,200 characters.')
  for(const row of exceptions.split(/\r?\n/).filter(s=>s.trim())){
    const match=/^\s*(\d+\.\d+\.\d+)\s+(.+)$/.exec(row)
    requireThat(match&&permitted.delete(match[1]),'List a human review topic for this phase once, followed by a reason. Automated checks cannot be waived.')
    excluded.push({id:match[1],reason:text(match[2],'an exclusion reason',480)})
  }
  return {exceptions:excluded,automatic:relevant.filter(t=>t.mode==='automatic').map(t=>t.id),
    checklist:[...permitted],inapplicable:relevant.filter(t=>t.mode==='inapplicable').map(t=>t.id)}
}
