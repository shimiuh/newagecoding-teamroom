import { pilotReport,checkPilot } from './pilot.mjs'
import { inspectSetup } from './readiness.mjs'
import { activityTotals } from './activity.mjs'
import { emptyList,checkRecord,updateList,RecordError } from '../templates/app/records.mjs'
import { readBoard } from './board-view.mjs'
import { catalog,reader } from './catalog.mjs'
import { invalidated,denied,missing,requireThat,blocked } from './errors.mjs'
import { isolatedBackend } from './isolated.mjs'
import { availableReviews,explain } from './state.mjs'
import { gaps,digest } from './contracts.mjs'
import { Repository } from './repository.mjs'
import { archives,archiveView,markPlan,fromArchive,previewLegacy } from './migration.mjs'
import { runFeature } from './program.mjs'

function summary(p,actor){
  return {id:p.id,name:p.name,phase:p.phase,owner:p.owner,rev:p.rev,stack:p.stack,paused:p.paused,waiting:p.stop?.reason,
    next:explain(p),questions:p.questions.filter(q=>q.status==='open'&&p.routes.questions===actor).length,
    reviews:availableReviews(p).filter(r=>r.owner===actor&&r.ready).length,
    done:p.tasks.filter(t=>t.status==='done').length,total:p.tasks.length}
}

function details(s,p,connector){
  const jobs=s.jobs(p.id)
  const history=s.history(p.id)
  const members=s.members(p.id)
  const queue=s.all("SELECT status,attempts,revision,error,next FROM outbound WHERE project=? AND status!='sent' ORDER BY revision LIMIT 30",p.id)
  const jobsByStatus=s.all('SELECT status,count(*) amount,sum(attempts) attempts,sum(charge) calls,sum(max(0,finished-started)) ms FROM jobs WHERE project=? GROUP BY status',p.id)
  const stop=s.stopped()
  const remote=connector?.view(p)??null
  return {p,history,jobs,jobsByStatus,members,next:explain(p),reviews:availableReviews(p),gaps:gaps(p.seed),
    grants:s.grants(p.id),queue,stop,remote,stats:activityTotals(s,p,remote)}
}

export function application({store,identity,oauth,plans,provider,supervisor,connector}){
  const s=store
  const previews=new Map()
  let inspecting=false
  return async function handle(name,body,token,signal){
    const account=token?identity.authenticate(token):null
    const actor=account?.id
    if(name==='about')return {google:oauth.google,setup:!s.get('SELECT 1 FROM users'),runtime:isolatedBackend(),account,github:Boolean(connector)}
    if(name==='oauth-start')return oauth.begin(body,actor)
    if(name==='oauth-finish')return oauth.finish(body,actor)
    if(name==='register')return identity.register(body)
    if(name==='login')return identity.signIn(body)
    if(!account)throw denied()
    if(name==='logout'){
      identity.signOut(token)
      return {ok:true}
    }
    if(name==='lock'){
      identity.revokeSessions(actor)
      return {ok:true}
    }
    if(name==='state'){
      const all=s.projects(actor)
      const open=body.id?s.load(body.id,actor):all[0]
      const fingerprint=digest([all.map(p=>[p.id,p.rev,p.usage.calls]),s.stopped(),open?.id,
        open&&s.get('SELECT count(*) n,max(revision) v,max(attempts) a FROM outbound WHERE project=? AND status<>?',open.id,'sent'),
        open&&s.get("SELECT count(*) n,max(started) started,max(attempts) a FROM jobs WHERE project=? AND status='running'",open.id),
        plans.list(actor),supervisor.lastFailure,open&&connector?.revision?.(open)])
      if(body.fingerprint===fingerprint)return {same:true}
      return {account,projects:all.map(p=>summary(p,actor)),stopped:s.stopped(),plans:plans.list(actor),
        archives:archives(s,actor),github:connector?.description?.(actor)??null,
        current:open?details(s,open,connector):null,fingerprint,warning:account.admin?supervisor.lastFailure:null}
    }
    if(name==='pilot'){
      if(!account.admin)throw denied()
      return pilotReport(s,connector,actor,body.id?s.load(body.id,actor):null)
    }
    if(name==='readiness'){
      if(!account.admin)throw denied()
      if(inspecting)throw blocked('A workspace check is already running.')
      inspecting=true
      try{
        const result=await inspectSetup({root:s.root,provider,google:oauth.google,signal,
          personal:plans.list(actor).some(plan=>plan.connected),api:connector?.api?.client(signal)})
        identity.authenticate(token)
        return result
      }finally{inspecting=false}
    }
    if(name==='board'){
      if(!account.admin)throw denied()
      return {board:readBoard(s.root)}
    }
    if(name==='catalog')return catalog()
    if(name==='guide')return reader(body.key)
    if(name==='models'){
      if(body.registration)return {models:await plans.models(actor,body.registration,signal)}
      return {models:(await provider.localModels(AbortSignal.timeout(15000))).map(model=>({model,display:model}))}
    }
    if(name==='disconnect')return plans.disconnect(actor,body.registration)
    if(name==='halt'){
      if(!account.admin)throw denied()
      requireThat(typeof body.on==='boolean','Choose stop or resume.')
      s.halt(body.on)
      supervisor.invalidate()
      return {stopped:s.stopped()}
    }
    if(name==='join'){identity.join(actor,body.code);return {ok:true}}
    if(name==='create')return {id:s.create(body.seed,actor,{request:body.key}).id}
    if(name==='preview-archive'||name==='import-archive'){
      const confirmation=digest([actor,body.source])
      const save=name==='import-archive'
      if(save&&confirmation!==body.confirmation)throw invalidated()
      return {items:previewLegacy(s,actor,body.source,save),confirmation}
    }
    if(name==='archive')return archiveView(s,actor,body.ref)
    if(name==='mark-plan')return markPlan(s,actor,body)
    if(name==='use-archive')return {id:fromArchive(s,actor,body.ref,body.stack).id}
    if(name==='issue'){
      if(!connector||!account.admin)throw denied()
      return connector.issue(actor,body,signal)
    }
    const p=s.load(body.id,actor)
    const lead=()=>{if(p.owner!==actor)throw denied()}
    const current=()=>{if(body.rev!==p.rev)throw invalidated()}
    if(name==='pilot-decision'){
      lead();current()
      if(!account.admin||!['approve','hold'].includes(body.choice))throw denied()
      return checkPilot(s,connector,actor,p,body,signal,()=>identity.authenticate(token))
    }
    if(name==='command'){
      const op=body.action
      requireThat(op&&typeof op.type==='string','Choose a project action.')
      let remoteReview
      if(p.repository&&op.type==='approve'){
        if(!connector||s.waiting(p.id)||s.stopped())throw blocked('Wait for the GitHub connection before sign-off.')
        const review=availableReviews(p).find(r=>r.gate===op.gate&&r.task===(op.task||null))
        if(!review||review.owner!==actor||review.revision!==op.revision||!review.ready)throw denied()
        remoteReview=await connector.review(p,review,actor,signal)
        identity.authenticate(token)
      }
      let pilot
      if(op.type==='start'&&p.pilot){
        lead()
        pilot=await checkPilot(s,connector,actor,p,{rev:body.rev,revision:p.pilot.revision,choice:'start'},signal,()=>identity.authenticate(token))
      }
      const changed=s.edit(p.id,actor,body.rev,body.key,op,{remoteReview,pilot})
      return {rev:changed.rev}
    }
    if(name==='invite'){
      lead();current()
      return {code:identity.invite(actor,p.id,body.purpose)}
    }
    if(name==='remove'){
      identity.revoke(actor,p.id,body.user,body.rev)
      return {ok:true}
    }
    if(name==='grant'){
      current()
      const personal=body.type==='personal'
      requireThat(body.consent===true,'Confirm personal permission for this project.')
      if(personal)requireThat(body.includedOnly===true,'Confirm that paid credits and overages are disabled in your plan controls.')
      const models=personal?(await plans.models(actor,body.registration,signal)).map(x=>x.model):await provider.localModels(signal,body.model)
      if(!models.includes(body.model))throw blocked('The selected account does not offer this model.')
      identity.authenticate(token)
      const grant=s.grant(p.id,actor,body.rev,body.type,body.model,personal?body.registration:null)
      return {grant:grant.key}
    }
    if(name==='assign'||name==='revoke'){
      s.useGrant(p.id,actor,body.rev,body.grant,name==='revoke')
      return {ok:true}
    }
    if(name==='sync'||name==='bind'){
      lead();current()
      if(!connector)throw blocked('No GitHub installation is configured.')
      if(name==='bind'&&!account.admin)throw denied()
      return connector.control(name,p,body,actor,signal)
    }
    if(!p.base)throw missing()
    const repo=new Repository(s.root,p.run)
    if(name==='bundle'){
      requireThat(p.finished?.head&&p.finished.head===repo.head('main'),'Complete a verified handoff before downloading the project.')
      return repo.bundle()
    }
    const t=p.tasks.find(x=>x.id===(name==='records'?body.op?.task:body.task))
    if(body.task&&!t)throw missing()
    const head=t?.head||p.finished?.head||p.packet?.head||p.base
    if(name==='candidate'){
      current()
      const gate=availableReviews(p).find(r=>r.task===(t?.id??null)&&r.gate===body.gate&&r.revision===body.revision)
      if(!gate||!gate.ready||!['engineering','qa','release'].includes(gate.gate))throw invalidated()
      if(actor!==p.owner&&gate.owner!==actor)throw denied()
      const revision=t||p.packet
      if(!revision?.branch||revision.head!==gate.revision)throw invalidated()
      return repo.bundle({name:revision.branch,sha:gate.revision})
    }
    if(name==='files'){
      const files=repo.files(head)
      const path=body.path??(files.includes(t?.source)?t.source:'README.md')
      if(!files.includes(path))throw missing()
      const base=t?.base??p.main
      return {head,files,path,contents:repo.read(head,path),diff:base&&base!==head?repo.diff(base,head).slice(0,160000):''}
    }
    if(name==='records'){
      if(!p.finished?.head||p.phase!=='done'||p.profile!=='records'||p.stop)throw missing()
      if(p.finished.head!==repo.head('main')||repo.tree(p.finished.head)!==p.finished.tree)throw invalidated()
      const key='records:'+p.id
      const read=()=>JSON.parse(s.setting(key)||'null')||emptyList()
      if(!body.op)return read()
      const op=body.op
      const validate=()=>{
        identity.authenticate(token)
        const q=s.load(p.id,actor)
        if(s.stopped()||q.phase!=='done'||q.stop||q.run!==p.run||q.finished?.head!==p.finished.head||
          body.revision!==p.finished.head||repo.head('main')!==p.finished.head)throw invalidated()
        return q
      }
      try{
        validate()
        checkRecord(read(),op,p.tasks)
        const output=op.action==='save'?(await preview(op.input,true)).output:undefined
        return s.transaction(()=>{
          const q=validate()
          const next=updateList(read(),op,q.tasks,output,q.finished.head,s.clock())
          s.set(key,JSON.stringify(next))
          return next
        })
      }catch(e){
        if(e instanceof RecordError)requireThat(false,e.message,e.status,e.status===409?'stale':'invalid')
        throw e
      }
    }
    if(name==='preview'){
      current()
      return preview(body.input,false)
    }
    async function preview(input,delivered){
      if(delivered&&(!t||t.status!=='done'||repo.read(p.finished.head,t.source)!==repo.read(head,t.source)))throw invalidated()
      if(!t||(!delivered&&t.head!==body.head)||!t.evidence.code?.passed||t.evidence.code.sha!==head||s.stopped())throw invalidated()
      if(previews.size>=2||previews.has(actor))throw blocked('A preview is running. Try again shortly.')
      const controller=new AbortController()
      previews.set(actor,controller)
      const interrupt=setInterval(()=>{
        if(s.stopped()||!s.member(p.id,actor))controller.abort()
      },300)
      try{
        const response=await runFeature({stack:p.stack,task:t,code:repo.read(head,t.source),input,
          signal:AbortSignal.any([controller.signal,signal])})
        identity.authenticate(token)
        const latest=s.load(p.id,actor)
        if(latest.run!==p.run||latest.tasks.find(x=>x.id===t.id)?.head!==head)throw invalidated()
        return {output:response.output,head}
      }finally{clearInterval(interrupt);previews.delete(actor)}
    }
    throw missing()
  }
}
