import { randomBytes,createHash } from 'node:crypto'
import { jwtVerify,createRemoteJWKSet } from 'jose'
import { id,requireThat,blocked,unauthorized,denied,Fault,offline } from './errors.mjs'

export const resource='https://api.openai.com/v1'
const chat='https://auth.openai.com'
const google='https://accounts.google.com'
const scopes='openid profile email offline_access resource.invoke chatgpt.tokens.use.direct'
const googleKeys=createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'))
const chatKeys=createRemoteJWKSet(new URL(chat+'/.well-known/jwks.json'))
const random=()=>randomBytes(32).toString('base64url')
const sha=value=>createHash('sha256').update(value).digest('base64url')
export const tokenEndpoint=chat+'/api/accounts/oauth/token'
export const hasPermission=scope=>typeof scope==='string'&&scope.split(/\s+/).includes('chatgpt.tokens.use.direct')
export async function tokenExchange(fetcher,url,params){
  try{
    const response=await fetcher(url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(15_000),body:new URLSearchParams(params)})
    if(response.status>=500)throw offline()
    if(!response.ok)throw blocked('The provider did not authorize this login. Start a new sign-in.')
    return await response.json()
  }catch(e){if(e instanceof Fault)throw e;throw offline('The provider could not be reached. No credentials were changed.')}
}
export async function verifyIdentity({googleLogin,client,nonce,token,keys}){
  try{
    const {payload}=await jwtVerify(token,keys??(googleLogin?googleKeys:chatKeys),{
      issuer:googleLogin?[google,'accounts.google.com']:chat,audience:client,
      algorithms:['RS256'],requiredClaims:['sub','exp','iat','nonce'],clockTolerance:10
    })
    if(payload.nonce!==nonce || !payload.sub || payload.sub.length>255 || payload.iat>Math.floor(Date.now()/1000)+60)throw denied()
    if(payload.azp&&payload.azp!==client || Array.isArray(payload.aud)&&payload.aud.length>1&&payload.azp!==client)throw denied()
    if(googleLogin&&payload.email_verified!==true)throw denied()
    return {subject:payload.sub,label:String(payload.email||'Connected account').slice(0,130)}
  }catch{throw blocked('Unable to verify the provider identity. Sign in again using the intended account.')}
}

// A provider redirect does not create a browser session. Only the original tab
// can complete it with its proof, and account-linking also rechecks the user.
export class OAuth {
  constructor({store,identity,plans,origin,config={},fetcher=fetch,keys}){
    this.store=store;this.identity=identity;this.plans=plans;this.origin=origin
    this.fetcher=fetcher;this.config=config;this.keys=keys
    this.pending=new Map()
    this.google=Boolean(config.googleId && config.googleSecret)
    if(!store.setting('agent-host'))store.set('agent-host','urn:uuid:'+id())
  }
  clear(){
    for(const [key,r] of this.pending)if(r.until<=this.store.clock())this.pending.delete(key)
  }
  begin({purpose,invite,registration,login,label},actor){
    this.clear()
    requireThat(this.pending.size<40,'Too many sign-ins. Try again shortly.',429)
    requireThat(['google-login','google-register','google-link','plan'].includes(purpose),'Choose a sign-in method.')
    const personal=purpose==='plan'
    const linking=personal||purpose==='google-link'
    if(linking&&!actor)throw unauthorized()
    if(!linking&&actor)throw blocked('Sign out before choosing another account.')
    if(!personal&&!this.google)throw blocked('Google sign-in has not been configured on this server.')
    if(purpose==='google-register')this.identity.lookup(invite)
    const saved=personal&&registration?this.plans.registration(actor,registration):null
    const client=personal?saved?.client||'dynamic_agent_client':this.config.googleId
    const state=random(),nonce=random(),verifier=random(),proof=random()
    const redirect=this.origin+(personal?'/auth/callback':'/auth/google')
    const url=new URL(personal?chat+'/api/accounts/authorize':google+'/o/oauth2/v2/auth')
    url.search=new URLSearchParams({
      response_type:'code',client_id:client,redirect_uri:redirect,scope:personal?scopes:'openid email profile',
      nonce,state,code_challenge:sha(verifier),code_challenge_method:'S256',
      ...(personal?{resource,ext_agent_host_id:this.store.setting('agent-host'),...(!saved&&{agent_name_hint:'Teamroom'})}:{prompt:'select_account'})
    })
    const registrationFields=purpose==='google-register'?{invite,login,label}:{}
    this.pending.set(state,{until:this.store.clock()+600000,actor:actor||null,purpose,identity:registrationFields,
      redirect,personal,client,saved,nonce,verifier,proof:sha(proof),stage:'new'})
    return {url:url.href,proof,state}
  }
  async callback(url){
    this.clear()
    const query=url.searchParams
    const state=query.get('state')
    const r=this.pending.get(state)
    if(!r||r.stage!=='new'||r.redirect!==this.origin+url.pathname||query.getAll('state').length!==1)throw unauthorized()
    r.stage='used'
    try{
      const code=query.get('code')
      if(query.has('error')||!code||code.length>4000||query.getAll('code').length!==1)throw blocked('Sign-in was cancelled or denied. No account changed.')
      const supplied=query.get('client_id')
      const client=r.client==='dynamic_agent_client'?supplied:r.client
      if(!client||client==='dynamic_agent_client'||supplied&&client!==supplied||query.getAll('client_id').length>1||client.length>512)throw denied()
      const tokens=await tokenExchange(this.fetcher,r.personal?tokenEndpoint:'https://oauth2.googleapis.com/token',{
        grant_type:'authorization_code',client_id:client,code,code_verifier:r.verifier,redirect_uri:r.redirect,
        ...(r.personal?{resource}:{client_secret:this.config.googleSecret})
      })
      const verified=await verifyIdentity({googleLogin:!r.personal,client,nonce:r.nonce,token:tokens.id_token,keys:this.keys})
      if(r.saved&&r.saved.subject!==verified.subject)throw denied()
      if(r.personal){
        if(!hasPermission(tokens.scope))throw blocked('Plan usage permission is missing. No provider was connected.')
        r.session={client,...verified,tokens}
      }
      r.subject=verified.subject
    }catch(e){r.error=e instanceof Fault?e:blocked('Sign-in failed. Try again.')}
    r.until=Math.min(r.until,this.store.clock()+120000)
    r.stage='ready'
    return state
  }
  async finish({state,proof},actor){
    this.clear()
    const r=this.pending.get(state)
    if(!r||r.stage!=='ready'||r.actor!==(actor||null)||typeof proof!=='string'||sha(proof)!==r.proof)throw unauthorized()
    this.pending.delete(state)
    if(r.error)throw r.error
    if(r.personal)return {plan:this.plans.attach(actor,r.session)}
    if(r.purpose==='google-register')return this.identity.register(r.identity,r.subject)
    if(r.purpose==='google-link'){
      this.identity.linkGoogle(actor,r.subject)
      return {linked:true}
    }
    return this.identity.signInGoogle(r.subject)
  }
}
