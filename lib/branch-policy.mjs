import { requireThat } from './errors.mjs'

const actions=15368
export const branches=['develop','main']
export const jobs=['quality','execution','browsers']
export function ruleset({reference=false,checks=jobs}={}){
  return {
    name:reference?'Teamroom reference checks':'Teamroom reviewed delivery',
    target:'branch',enforcement:'active',bypass_actors:[],
    conditions:{ref_name:{include:branches.map(b=>'refs/heads/'+b),exclude:[]}},
    rules:[
      {type:'deletion'},{type:'non_fast_forward'},
      {type:'pull_request',parameters:{
        required_approving_review_count:reference?0:1,require_code_owner_review:false,
        require_last_push_approval:!reference,dismiss_stale_reviews_on_push:true,
        required_review_thread_resolution:true,allowed_merge_methods:['merge']
      }},
      {type:'required_status_checks',parameters:{
        strict_required_status_checks_policy:true,
        required_status_checks:checks.map(context=>({context,integration_id:actions}))
      }}
    ]
  }
}
export function verifyRules(rows,checks,reference=false){
  const message='Restore the branch rules before synchronizing. Require current checks from GitHub Actions and a protected pull request.'
  requireThat(Array.isArray(rows)&&rows.some(x=>x.type==='non_fast_forward')&&rows.some(x=>x.type==='deletion'),message,403,'protection')
  const pr=rows.filter(x=>x.type==='pull_request').map(x=>x.parameters)
  requireThat(pr.some(p=>p?.required_review_thread_resolution===true&&
    (!p.allowed_merge_methods||p.allowed_merge_methods.includes('merge'))&&
    (reference||(p.required_approving_review_count>=1&&p.dismiss_stale_reviews_on_push===true&&p.require_last_push_approval===true))),
    'Require a reviewed merge commit with no unresolved threads. Private work needs a fresh approval by someone other than the last pusher.',403,'protection')
  const sets=rows.filter(x=>x.type==='required_status_checks').map(x=>x.parameters)
  for(const job of checks){
    requireThat(sets.some(s=>s?.strict_required_status_checks_policy===true&&
      s.required_status_checks?.some(c=>c.context===job&&c.integration_id===actions)),message,403,'protection')
  }
}
export async function verifyBranches(get,config){
  for(const branch of branches){
    const rows=await get('/rules/branches/'+branch)
    verifyRules(rows,config.jobs,config.visibility==='public'&&config.publicExamples===true)
  }
}
