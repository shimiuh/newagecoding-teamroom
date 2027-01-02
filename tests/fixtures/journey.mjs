import assert from 'node:assert/strict'
import { bench,sample } from './bench.mjs'
import { githubFixture } from './github.mjs'
import { Connector } from '../../lib/github.mjs'
import { documentKey } from '../../lib/github-flow.mjs'
import { availableReviews } from '../../lib/state.mjs'
import { id } from '../../lib/errors.mjs'

// This driver can only act on a disposable ledger and an in-memory GitHub fixture.
export async function connected(t,opts={}){
  let time=0
  const b=bench(t,{...opts,clock:()=>Date.now()+time})
  b.tick=(ms=70000)=>{time+=ms}
  const g=githubFixture()
  opts.prepareGitHub?.(g)
  let link=new Connector(b.ledger,g.config,g.api)
  const p=b.ledger.create({...sample,...opts.seed},b.lead)
  b.id=p.id
  await link.control('bind',p,{confirm:true,purpose:'trial'},b.lead)
  b.identity.join(b.partner,b.identity.invite(b.lead,p.id,'operator'))
  b.ledger.grant(p.id,b.lead,b.current().rev,'ollama',opts.model||'test:local')
  b.edit({type:'message',note:'PRIVATE_SENTINEL no sharing'})
  assert.equal(g.calls.some(c=>c.method!=='GET'),false)
  assert.equal(b.ledger.waiting(p.id),false)
  b.edit({type:'start',confirm:true})
  b.link=link;b.g=g
  b.restart=async()=>{
    await b.runner.stop()
    await link.stop()
    b.ledger.close()
    b.open()
    b.link=link=new Connector(b.ledger,g.config,g.api)
  }
  b.send=async()=>{
    const result=await link.one()
    if(!result){
      const row=b.ledger.get("SELECT revision,error,status FROM outbound WHERE project=? AND status<>'sent' ORDER BY revision",b.id)
      throw Error('Delivery did not finish. '+JSON.stringify(row))
    }
  }
  b.review=async()=>{
    const p=b.current()
    const r=availableReviews(p).find(r=>r.ready)
    if(!r)return false
    const record=link.view(p).reviews[documentKey(r.gate,r.task)]
    const reviewer=r.owner===b.lead?g.config.reviewers.tester:g.config.reviewers.helper
    g.sign(record.number,reviewer,record.phrase)
    const remoteReview=await link.review(p,r,r.owner)
    b.ledger.edit(p.id,r.owner,p.rev,id(),{...r,type:'approve',note:'Confirmed the exact test revision.'},{remoteReview})
    return true
  }
  b.until=async condition=>{
    for(let i=0;i<100;i++){
      const p=b.current()
      if(condition(p))return p
      if(p.stop||p.tasks.some(t=>t.stop))throw Error('Unexpected worker stop '+JSON.stringify(p.stop||p.tasks[0].stop))
      if(b.ledger.waiting(p.id)){await b.send();continue}
      if(await b.review())continue
      if(!await b.runner.one())throw Error('Stalled at '+p.phase)
    }
    throw Error('Journey exceeded 100 steps.')
  }
  return b
}
