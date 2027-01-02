import { checkTask,checkSource } from './delivery-issues.mjs'
import { deliveryCards,deliveryBoard } from './delivery-board.mjs'
import { rememberActions } from './activity.mjs'
import { validateConfig,configFile,Installation,GitHubAPI } from './github-api.mjs'
import { pending,reviewerFor,verifiedGate } from './github-gates.mjs'
import { documentKey,initialMirror,synchronize } from './github-flow.mjs'
import { confirmHandoff,remoteFailure } from './state.mjs'
import { id,blocked,denied,requireThat,invalidated,Fault } from './errors.mjs'
import { digest } from './contracts.mjs'
import { safeShared } from './github-records.mjs'

export const fromConfig=file=>store=>{
  const config=configFile(file)
  return new Connector(store,config,new GitHubAPI(config,new Installation(config)))
}
const keyFor=p=>'mirror:'+p.id
const keyRevision=p=>'sync:'+p.id
const scoped=(p,c)=>p.repository?.id===c.repositoryId&&p.repository.slug===c.slug&&p.repository.visibility===c.visibility&&
  p.repository.board===c.project?.node&&p.repository.boardNumber===c.project?.number
const publicInfo=c=>({slug:c.slug,id:c.repositoryId,visibility:c.visibility,
  ...(c.project&&{board:c.project.node,boardNumber:c.project.number})})
function destination(c,purpose){
  const selected=purpose??(c.visibility==='private'?'pilot':'trial')
  requireThat(selected==='trial'||selected==='pilot'&&c.visibility==='private',
    'Use a private repository for a pilot. Public work must be a synthetic trial.')
  return {...publicInfo(c),purpose:selected}
}
const maxAttempts=5
const scopeFor=(p,e)=>e.task?p.tasks.find(t=>t.id===e.task):null
const holds=(p,e)=>p.stop?.code==='membership'||p.questions.some(q=>q.status==='open'&&(!q.task||q.task===e.task))
function superseded(p,e){
  if(e.run!==p.run||!p.active)return true
  const t=scopeFor(p,e)
  if(e.kind==='approve')return !p.approvals.some(a=>a.current&&a.gate===e.gate&&a.task===e.task&&!a.withdrawnMember)
  if(e.kind==='release')return !p.packet||p.packet.head!==e.packet
  if(e.kind==='promote')return !p.proposed||p.phase!=='confirm-handoff'
  if(['tests','code','repair','review','ci','qa','integrate'].includes(e.kind)){
    if(!t||t.head!==e.head)return true
    if(['code','repair'].includes(e.kind)&&t.status!=='review')return true
    if(e.kind==='ci'&&t.status!=='engineering')return true
    if(e.kind==='integrate'&&t.status!=='done')return true
  }
  return false
}
const persist=(db,p,m)=>{
  rememberActions(m)
  db.set(keyFor(p),JSON.stringify(m))
  db.set(keyRevision(p),id())
}

export class Connector {
  constructor(db,config,api,{sync=synchronize,pollInterval=90000}={}){
    this.db=db;this.c=validateConfig(config);this.api=api;this.sync=sync
    this.pollInterval=pollInterval;this.nextPoll=0;this.lastScan=0
    this.active=null
  }
  description(actor){
    if(!this.db.get('SELECT 1 FROM users WHERE id=? AND admin=1 AND disabled=0',actor))return null
    return publicInfo(this.c)
  }
  revision(p){return this.db.setting(keyRevision(p))}
  saved(p){
    const previous=JSON.parse(this.db.setting(keyFor(p))||'{}')
    if(previous.run===p.run)return previous
    const next=initialMirror(p,previous)
    if(previous.run)next.history=[...next.history,{run:previous.run,pulls:previous.pulls,at:previous.at,root:previous.root,milestone:previous.milestone,tasks:previous.tasks}]
    return next
  }
  view(p){
    if(!p.repository)return null
    const m=this.saved(p)
    const mapped=Object.fromEntries(this.db.members(p.id).map(u=>[u.id,this.c.reviewers?.[u.login]?.login??null]))
    return {...m,pulls:Object.values(m.pulls),mapped,enabled:scoped(p,this.c)}
  }
  async issue(actor,body,signal){
    if(!this.description(actor)||!body.confirm)throw denied()
    requireThat(Number.isSafeInteger(body.number)&&body.number>0,'Choose a GitHub issue number.')
    const api=this.api.client(signal)
    await api.verify(true)
    const item=await api.get('/issues/'+body.number)
    requireThat(item.number===body.number&&!item.pull_request&&item.state==='open','Choose an open work issue.')
    requireThat(item.title.length<=75&&(item.body||'').length<=2800,'Shorten the issue or split it into smaller tasks.')
    const seed={name:item.title,idea:safeShared(item.title+'\n\n'+(item.body||'')),stack:body.stack,profile:body.profile}
    const repository={...destination(this.c,body.purpose),issue:item.number,issueId:item.id,input:digest([item.title,item.body])}
    const request='issue-'+this.c.repositoryId+'-'+item.id
    const project=this.db.create(seed,actor,{repository,request})
    return {id:project.id}
  }
  async control(name,p,body,actor,signal){
    if(actor!==p.owner)throw denied()
    if(name==='bind'){
      if(!this.description(actor)||p.phase!=='intake'||p.repository||body.confirm!==true||p.origin)throw denied()
      await this.api.client(signal).verify(true)
      this.db.transaction(()=>{
        const current=this.db.load(p.id,actor)
        if(current.rev!==p.rev)throw invalidated()
        current.repository=destination(this.c,body.purpose)
        this.db.save(current,actor,'bind',{id:this.c.repositoryId})
      })
      return {ok:true}
    }
    if(!scoped(p,this.c))throw denied()
    if(name!=='sync')throw blocked('Configure human reviewer mappings in the private operator file.')
    if(this.db.stopped())throw blocked('Restart the workspace after checking the restored state.')
    const api=this.api.client(signal)
    await api.verify(true)
    const m=this.saved(p)
    if(m.root)await this.poll(p,api)
    this.db.transaction(()=>{
      const current=this.db.load(p.id,actor)
      if(p.repository.reconcile){
        current.repository.reconcile=false
        this.db.save(current,actor,'sync',{reviewed:true})
      }
      const time=this.db.clock()
      this.db.run("UPDATE outbound SET status='pending',attempts=0,next=?,error=NULL,lease=NULL,token=NULL WHERE project=? AND status IN ('held','retry','waiting')",time,p.id)
      this.db.set(keyRevision(p),id())
    })
    return {ok:true}
  }
  async review(p,r,actor,signal){
    if(!scoped(p,this.c)||p.repository.reconcile||r.owner!==actor||this.db.stopped()||this.db.waiting(p.id))throw denied()
    const api=this.api.client(signal)
    await api.verify()
    const m=this.saved(p)
    const item=m.reviews[documentKey(r.gate,r.task)]
    if(!item||item.revision!==r.revision)throw pending('Wait for the matching document or pull request to reach GitHub.')
    await checkSource(api,p,m)
    if(r.task)await checkTask(api,this.c,p,m,r.task)
    const gate=await verifiedGate(api,this.c,m.pulls[item.number],reviewerFor(this.db,p,actor,this.c),r.gate,r.revision)
    if(this.db.stopped()||this.db.load(p.id,actor).rev!==p.rev)throw invalidated()
    return gate
  }
  claim(){
    const db=this.db
    if(db.stopped())return null
    return db.transaction(()=>{
      const now=db.clock()
      db.run("UPDATE outbound SET status='retry',next=?,lease=NULL,token=NULL WHERE status='sending' AND lease<=?",now,now)
      const rows=db.all("SELECT * FROM outbound o WHERE o.status IN ('pending','retry','waiting') AND o.next<=? AND NOT EXISTS (SELECT 1 FROM outbound earlier WHERE earlier.project=o.project AND earlier.revision<o.revision AND earlier.status<>'sent') AND NOT EXISTS (SELECT 1 FROM changes c WHERE c.project=o.project AND settled=0) ORDER BY next LIMIT 30",now)
      for(const row of rows){
        const p=db.load(row.project)
        if(p.paused||p.repository?.reconcile)continue
        if(!scoped(p,this.c)){
          db.run("UPDATE outbound SET status='held',error='Configured repository changed.' WHERE id=?",row.id)
          db.set(keyRevision(p),id())
          continue
        }
        const event=JSON.parse(row.event)
        if(superseded(p,event)){
          db.run("UPDATE outbound SET status='sent',receipt='superseded' WHERE id=?",row.id)
          db.set(keyRevision(p),id())
          continue
        }
        if(holds(p,event))continue
        const token=id()
        db.run("UPDATE outbound SET status='sending',token=?,lease=?,attempts=attempts+1 WHERE id=?",token,now+120000,row.id)
        db.set(keyRevision(p),id())
        return {p,event,token,row}
      }
      return null
    })
  }
  valid(item){
    const db=this.db
    if(!item||db.stopped())return false
    if(!db.get("SELECT 1 FROM outbound WHERE id=? AND token=? AND status='sending' AND lease>?",item.row.id,item.token,db.clock()))return false
    const p=db.load(item.p.id)
    return scoped(p,this.c)&&!p.paused&&!p.repository.reconcile&&!holds(p,item.event)&&!superseded(p,item.event)&&
      p.epoch===item.p.epoch&&scopeFor(p,item.event)?.epoch===scopeFor(item.p,item.event)?.epoch
  }
  async deliver(item,signal){
    const {p,row,event,token}=item
    const db=this.db,m=this.saved(p)
    const valid=()=>!signal.aborted&&this.valid(item)
    const client=this.api.client(signal,valid)
    const beat=setInterval(()=>{
      if(!valid())return
      db.run('UPDATE outbound SET lease=? WHERE id=? AND token=?',db.clock()+120000,row.id,token)
    },25000)
    const checkpoint=()=>{
      if(!valid())throw invalidated()
      db.transaction(()=>persist(db,p,m))
    }
    try{
      if(m.synchronized!==row.id){
        await this.sync({api:client,p,c:this.c,db,event,m,checkpoint})
        if(this.c.project){
          m.synchronized=row.id
          checkpoint()
        }
      }
      if(this.c.project){
        const repo=await client.verify()
        m.board=await deliveryBoard(client,this.c,repo,deliveryCards(p,m),m.board?.values,true)
        delete m.synchronized
      }
      db.transaction(()=>{
        if(!valid())throw invalidated()
        const receipt={revision:row.revision,root:m.root?.number,at:db.clock(),kind:event.kind}
        m.at=receipt.at;m.message=null
        db.run("UPDATE outbound SET status='sent',error=NULL,lease=NULL,token=NULL,receipt=? WHERE id=? AND token=?",JSON.stringify(receipt),row.id,token)
        persist(db,p,m)
        if(event.kind==='promote'){
          const next=db.load(p.id)
          confirmHandoff(next,m.handoff)
          db.save(next,'github','sync',{merge:m.handoff.merge})
        }
      })
      return true
    }catch(error){
      db.transaction(()=>{
        if(!db.get('SELECT 1 FROM outbound WHERE id=? AND token=?',row.id,token))return
        if(!valid()){
          db.run("UPDATE outbound SET status='pending',next=?,token=NULL,lease=NULL WHERE id=? AND token=?",db.clock(),row.id,token)
          return
        }
        const e=error instanceof Fault?error:blocked('The GitHub operation stopped. Reconcile the current issue and branch.')
        const waiting=e.code==='waiting'
        const retryable=['offline','rate-limit'].includes(e.code)&&row.attempts+1<maxAttempts
        const after=1000*(waiting?60:e.retry||Math.min(300,5*2**row.attempts))
        let status=waiting?'waiting':retryable?'retry':'held'
        if(e.code==='failed-check'&&event.kind==='ci'&&event.task){
          const q=db.load(p.id)
          remoteFailure(q,event.task,event.head,e.message)
          db.save(q,'github','remote-failure',{task:event.task,reason:e.message})
          status='sent'
        }
        db.run("UPDATE outbound SET status=?,next=?,error=?,attempts=?,lease=NULL,token=NULL WHERE id=? AND token=?",
          status,db.clock()+after,e.message,waiting?0:row.attempts+1,row.id,token)
        m.message=e.message
        persist(db,p,m)
      })
      return false
    }finally{clearInterval(beat)}
  }
  async poll(p,api){
    const before=this.revision(p)
    const m=this.saved(p)
    if(!m.root||!scoped(p,this.c))return
    const issue=await api.get('/issues/'+m.root.number)
    if(issue.id!==m.root.id||issue.pull_request)throw denied()
    m.root.state=issue.state
    m.root.title=safeShared(issue.title)
    m.root.changed=issue.state!=='open'||digest([issue.title,issue.body])!==(p.repository.input||m.root.content)
    m.root.updated=issue.updated_at
    let reject
    for(const t of p.tasks){
      const record=m.tasks[t.id],pr=m.pulls[record?.pr]
      if(!pr||!t.head||t.status==='done')continue
      const item=await api.get('/pulls/'+pr.number)
      if(item.head.sha!==pr.sha||item.base.sha!==pr.baseSha||item.state!=='open'){
        m.message='Remote work changed. Current approvals will fail until the candidate is reconciled.'
        continue
      }
      if(!['engineering','qa','qa-review','integrate'].includes(t.status))continue
      const reviews=await api.list('/pulls/'+pr.number+'/reviews')
      const latest=new Map(reviews.filter(r=>r.commit_id===pr.sha&&r.user.type==='User'&&
        ['APPROVED','DISMISSED','CHANGES_REQUESTED'].includes(r.state)).sort((a,b)=>a.id-b.id).map(r=>[r.user.id,r]))
      const finding=[...latest.values()].find(r=>r.state==='CHANGES_REQUESTED'&&
        Object.values(this.c.reviewers||{}).some(x=>x.id===r.user.id&&x.login===r.user.login))
      if(finding&&!this.db.waiting(p.id)){
        reject={id:t.id,head:t.head,reason:'Review '+finding.id+' requested changes. '+safeShared(finding.body||'See the GitHub review.').slice(0,1000)}
        break
      }
    }
    this.db.transaction(()=>{
      const current=this.db.load(p.id)
      if(current.rev!==p.rev||this.revision(p)!==before||this.db.stopped())return
      if(reject){
        remoteFailure(current,reject.id,reject.head,reject.reason)
        this.db.save(current,'github','remote-failure',{task:reject.id,reason:reject.reason})
      }
      m.at=this.db.clock()
      persist(this.db,p,m)
    })
  }
  async one(signal=AbortSignal.timeout(300000)){
    const item=this.claim()
    if(!item)return false
    return this.deliver(item,signal)
  }
  invalidate(){
    const current=this.active
    if(current&&(this.db.stopped()||current.item&&!this.valid(current.item)))current.cancel.abort()
  }
  tick(){
    if(this.active||this.db.stopped()||this.db.clock()<this.lastScan+850)return
    this.lastScan=this.db.clock()
    const item=this.claim()
    const cancel=new AbortController()
    const signal=AbortSignal.any([cancel.signal,AbortSignal.timeout(600000)])
    let operation
    if(item)operation=this.deliver(item,signal)
    else if(this.nextPoll<=this.db.clock()){
      this.nextPoll=this.db.clock()+this.pollInterval
      const projects=this.db.all("SELECT id FROM projects WHERE json_extract(doc,'$.repository.id')=? AND json_extract(doc,'$.active')=1 AND json_extract(doc,'$.paused')=0",this.c.repositoryId)
      const api=this.api.client(signal)
      operation=(async()=>{
        for(const {id} of projects){
          const p=this.db.load(id)
          if(!scoped(p,this.c)||this.db.waiting(id)||p.repository.reconcile)continue
          try{await api.verify();await this.poll(p,api)}
          catch{
            if(signal.aborted)return
            const m=this.saved(p)
            m.message='Last GitHub refresh failed. Verify the network and configured installation.'
            persist(this.db,p,m)
          }
        }
      })()
    }
    if(operation){
      const task={item,cancel}
      this.active=task
      task.done=operation.catch(()=>{}).finally(()=>{this.active=null})
    }
  }
  async stop(){
    const entry=this.active
    entry?.cancel.abort()
    await entry?.done
  }
}
