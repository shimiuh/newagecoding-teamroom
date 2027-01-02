// Count the union of hold intervals. Three simultaneous questions are one
// delay, even when another independent task can continue during that time.
export function markTime(p,now){
  const record=p.timing??={from:now,held:0,since:null}
  const held=p.active&&(p.paused||p.stop||p.questions.some(q=>q.status==='open')||
    p.tasks.some(t=>t.status!=='done'&&(t.stop||t.paused)))
  if(held)record.since??=now
  else if(record.since!=null){
    record.held+=Math.max(0,now-record.since)
    record.since=null
  }
  if(p.phase==='done')record.end??=now
  else delete record.end
}

// Durations are reported by Actions for each job and may overlap. Keep each
// run attempt even after a repair updates the existing pull request.
export function rememberActions(m){
  m.actions??={}
  for(const pr of Object.values(m.pulls)){
    for(const checks of [pr.checks,pr.integration]){
      if(!checks?.proof)continue
      for(const row of checks.proof){
        m.actions[[checks.run,checks.attempt,row.id].join('/')]=Number.isFinite(row.ms)?row.ms:null
      }
    }
  }
}

export function activityTotals(s,p,remote){
  const now=s.clock()
  const info=p.timing||{from:p.created,held:0}
  const jobs=s.get(`SELECT min(CASE WHEN status='queued' THEN created END) oldest,
    count(*) entries,coalesce(sum(attempts),0) attempts,coalesce(sum(charge),0) calls,
    count(*) FILTER (WHERE status='complete') passed,
    count(*) FILTER (WHERE status IN ('returned','blocked','complete')) finished,
    count(*) FILTER (WHERE json_extract(specification,'$.kind')='repair' AND attempts>0) repairs
    FROM jobs WHERE project=?`,p.id)
  const timings=Object.values(remote?.actions||{}).filter(Number.isFinite)
  return {attempts:jobs.attempts,jobs:jobs.entries,calls:jobs.calls,
    passRate:jobs.finished?Math.round(100*jobs.passed/jobs.finished):null,repairs:jobs.repairs,
    ageMs:jobs.oldest==null?null:Math.max(0,now-jobs.oldest),
    heldMs:info.held+(info.since!=null?Math.max(0,now-info.since):0),
    elapsedMs:Math.max(0,(info.end??now)-info.from),
    actionsMs:timings.length?timings.reduce((sum,n)=>sum+n,0):null,
    actionsJobs:timings.length,spend:null}
}
