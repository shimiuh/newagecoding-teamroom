import { execute } from './execute.mjs'
import { safeFault, offline } from './errors.mjs'

// A tab never owns a job. Each tick claims a bounded assignment and abandons
// its result if another actor invalidates the lease, branch, policy or consent.
export class Supervisor {
  constructor(store,provider,{concurrency=2,interval=700,ttl=90000,worker=execute,connector=null}={}){
    this.store=store;this.provider=provider;this.worker=worker;this.connector=connector
    this.concurrency=concurrency;this.interval=interval;this.ttl=ttl
    this.active=new Map();this.lastFailure=null
  }
  invalidate(){
    for(const entry of this.active.values()){
      if(!this.store.valid(entry.lease))entry.cancel.abort()
    }
    this.connector?.invalidate?.()
  }
  async launch(lease){
    const {store,provider}=this
    const cancel=new AbortController()
    const {key}=lease.job
    const signal=AbortSignal.any([cancel.signal,AbortSignal.timeout(Math.min(240000,Math.max(1,lease.p.budget.seconds*1000-lease.p.usage.ms)))])
    let tokens
    const beat=setInterval(()=>{
      try{if(!store.heartbeat(lease))cancel.abort()}catch{cancel.abort()}
    },Math.max(50,Math.floor(this.ttl/3)))
    const entry={lease,cancel}
    this.active.set(key,entry)
    entry.done=(async()=>{
      try{
        const result=await this.worker({...lease,storage:store.root,signal,provider,charge:n=>{tokens=n}})
        if(signal.aborted)throw offline('The assignment timed out.')
        return store.finish(lease,{result,tokens})
      }catch(e){
        if(cancel.signal.aborted || !store.valid(lease))return false
        const error=signal.aborted?offline('The assignment timed out.'):
          safeFault(e,'Could not complete this assignment. Check the local runtime.')
        return store.finish(lease,{error,tokens})
      }finally{
        clearInterval(beat)
        this.active.delete(key)
      }
    })()
    return entry.done
  }
  async one(){
    const lease=this.store.claim(this.ttl)
    return lease?this.launch(lease):false
  }
  tick(){
    try{
      this.invalidate()
      if(this.store.stopped())return
      if(this.connector)this.connector.tick()
      while(this.active.size<this.concurrency){
        const lease=this.store.claim(this.ttl)
        if(!lease)break
        this.launch(lease).catch(e=>{this.lastFailure=safeFault(e).message})
      }
    }catch(e){this.lastFailure=safeFault(e).message}
  }
  start(){
    if(this.timer)return
    this.timer=setInterval(()=>this.tick(),this.interval)
    this.timer.unref()
    this.tick()
  }
  async stop(){
    clearInterval(this.timer)
    this.timer=null
    const entries=[...this.active.values()]
    for(const {cancel} of entries)cancel.abort()
    await Promise.allSettled(entries.map(x=>x.done))
    for(const {lease} of entries){
      this.store.run("UPDATE jobs SET status='queued',token=NULL,lease=NULL WHERE key=? AND token=? AND status='running'",lease.job.key,lease.token)
    }
    await this.connector?.stop?.()
  }
}
