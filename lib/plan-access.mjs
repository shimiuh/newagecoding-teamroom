import { blocked,denied,id,requireThat,Fault,offline } from './errors.mjs'
import { hasPermission,tokenExchange,tokenEndpoint,resource } from './oauth.mjs'
import { setTimeout as wait } from 'node:timers/promises'

const signIn=()=>blocked('Reconnect this personal account. No other plan or paid service will be used.')
const validTokens=t=>typeof t.access_token==='string'&&t.access_token.length>0&&
  (!t.token_type||t.token_type.toLowerCase()==='bearer')&&Number.isFinite(t.expires_in)&&t.expires_in>0
export async function readStream(body){
  if(!body)throw offline('The model stream is missing.')
  const decoder=new TextDecoder()
  let data='',answer='',bytes=0
  for await(const chunk of body){
    bytes+=chunk.byteLength
    if(bytes>4_000_000)throw blocked('The model response exceeded the size limit.')
    data+=decoder.decode(chunk,{stream:true})
    while(data.includes('\n')){
      const pos=data.indexOf('\n')
      const line=data.slice(0,pos).trim()
      data=data.slice(pos+1)
      if(!line.startsWith('data:'))continue
      const entry=line.slice(5).trim()
      if(entry==='[DONE]')continue
      let event
      try{event=JSON.parse(entry)}catch{throw offline('The model stream was interrupted.')}
      if(event.type==='response.output_text.delta'&&typeof event.delta==='string')answer+=event.delta
      if(event.type==='response.completed'){
        const result=event.response
        if(result?.status!=='completed')throw blocked('The AI provider could not complete this assignment.')
        const text=answer||result.output?.flatMap(m=>m.content||[]).filter(c=>c.type==='output_text').map(c=>c.text).join('')
        if(!text)throw blocked('The AI provider did not return a result.')
        return {text,tokens:result.usage?.total_tokens??null}
      }
      if(['error','response.failed','response.incomplete'].includes(event.type))throw blocked('Model request stopped. Check plan usage and permission.')
    }
  }
  throw offline('The model stream ended without a completion receipt.')
}

// Access and rotating refresh tokens stay in this process only. The local
// ledger stores the registration mapping so a restart cannot switch accounts.
export class Plans {
  #vault=new Map()
  constructor(store,{fetcher=fetch}={}){
    this.store=store
    this.fetcher=fetcher
  }
  records(actor){return JSON.parse(this.store.setting('plans:'+actor)||'[]')}
  list(actor){
    return this.records(actor).map(({key,label})=>({key,label,connected:this.#vault.has(key)}))
  }
  registration(actor,key){
    const r=this.records(actor).find(c=>c.key===key)
    if(!r)throw denied()
    return r
  }
  attach(actor,{client,subject,label,tokens}){
    if(!actor||!subject||!client||!validTokens(tokens)||!tokens.refresh_token||!hasPermission(tokens.scope))throw signIn()
    const entries=this.records(actor)
    let reg=entries.find(c=>c.client===client)
    // A fresh OAuth client must not let a second workspace member reuse an
    // already registered provider identity. Check earlier registrations too.
    const other=this.store.get("SELECT 1 FROM config c,json_each(c.value) p WHERE c.key LIKE 'plans:%' AND c.key<>? AND json_extract(p.value,'$.subject')=? LIMIT 1",'plans:'+actor,subject)
    if(other)throw denied()
    const binding=this.store.setting('account:'+client)
    if((binding&&binding!==actor)||(reg&&reg.subject!==subject))throw denied()
    if(!reg){
      reg={key:id(),client,subject,label}
      entries.push(reg)
      this.store.transaction(()=>{
        this.store.set('plans:'+actor,JSON.stringify(entries))
        this.store.set('account:'+client,actor)
      })
    }
    const prior=this.#vault.get(reg.key)
    prior?.controller.abort()
    this.#vault.set(reg.key,{tokens,controller:new AbortController(),expiry:this.store.clock()+tokens.expires_in*1000})
    return {key:reg.key,label:reg.label,first:!binding}
  }
  async credential(actor,key){
    const reg=this.registration(actor,key)
    const session=this.#vault.get(key)
    if(!session)throw signIn()
    if(session.expiry<=this.store.clock()+60_000){
      session.pending??=(async()=>{
        const old=session.tokens
        const fresh=await tokenExchange(this.fetcher,tokenEndpoint,{grant_type:'refresh_token',client_id:reg.client,
          refresh_token:old.refresh_token,resource})
        if(!validTokens(fresh)||fresh.scope!==undefined&&!hasPermission(fresh.scope))throw signIn()
        if(session.controller.signal.aborted)throw signIn()
        session.tokens={...old,...fresh}
        session.expiry=this.store.clock()+fresh.expires_in*1000
      })().finally(()=>{session.pending=null})
      try{await session.pending}
      catch{
        if(this.#vault.get(key)===session)this.#vault.delete(key)
        throw signIn()
      }
    }
    if(session.controller.signal.aborted)throw signIn()
    return session
  }
  async request(actor,key,path,body,signal){
    const session=await this.credential(actor,key)
    try{
      const requestSignal=AbortSignal.any([signal,session.controller.signal,AbortSignal.timeout(body?180000:20000)].filter(Boolean))
      const res=await this.fetcher(resource+path,{
        redirect:'error',method:body?'POST':'GET',signal:requestSignal,
        headers:{Authorization:'Bearer '+session.tokens.access_token,...(body&&{'Content-Type':'application/json'})},
        ...(body&&{body:JSON.stringify(body)})
      })
      if(res.status===429||res.status===402)throw blocked('Plan usage limit reached. Review your limits in ChatGPT settings before continuing.')
      if([401,403].includes(res.status))throw signIn()
      if(res.status>=500)throw offline('The selected plan is temporarily unavailable.')
      if(!res.ok)throw blocked('This request or model is unavailable for this account.')
      return res
    }catch(e){
      if(e instanceof Fault)throw e
      if(session.controller.signal.aborted)throw signIn()
      throw offline('The personal provider was unreachable.')
    }
  }
  async models(actor,key,signal){
    const response=await this.request(actor,key,'/models',null,signal)
    const models=(await response.json()).models
    requireThat(Array.isArray(models),'No model catalog was returned.')
    return models.filter(m=>m.visibility==='list'&&typeof m.slug==='string')
      .map(m=>({model:m.slug,display:m.display_name||m.slug}))
  }
  async generate({connection,messages,format,signal}){
    const {uid,registration,model}=connection
    if(!registration||!uid||connection.type!=='personal')throw signIn()
    const res=await this.request(uid,registration,'/responses',{
      model,store:false,stream:true,
      instructions:messages[0].content,input:messages.slice(1),
      text:{format:{type:'json_schema',name:'teamroom_result',strict:true,schema:format}}
    },signal)
    return readStream(res.body)
  }
  async disconnect(actor,key){
    const reg=this.registration(actor,key)
    const session=this.#vault.get(key)
    this.#vault.delete(key)
    this.store.disconnect(actor,key)
    if(!session)return {revoked:false,local:true}
    session.controller.abort()
    for(let attempt=0;attempt<3;attempt++){
      try{
        const response=await this.fetcher('https://auth.openai.com/api/accounts/oauth/revoke',{
          method:'POST',redirect:'error',signal:AbortSignal.timeout(8000),
          body:new URLSearchParams({client_id:reg.client,token:session.tokens.refresh_token,token_type_hint:'refresh_token'})
        })
        if(response.status===200)return {revoked:true,local:true}
        if(response.status<500)break
      }catch{}
      if(attempt<2)await wait(400*2**attempt)
    }
    return {revoked:false,local:true}
  }
}
