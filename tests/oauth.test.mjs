import test from 'node:test'
import assert from 'node:assert/strict'
import { generateKeyPair,SignJWT } from 'jose'
import { createHash } from 'node:crypto'
import { OAuth } from '../lib/oauth.mjs'
import { Plans,readStream } from '../lib/plan-access.mjs'
import { bench,sample } from './fixtures/bench.mjs'

const origin='http://127.0.0.1:4390'
const google='https://accounts.google.com'
const chat='https://auth.openai.com'
const keys=await generateKeyPair('RS256')
const scope='openid profile email offline_access resource.invoke chatgpt.tokens.use.direct'
const fake=async (claim,profile={})=>new SignJWT({nonce:claim.nonce,email_verified:true,email:'example@invalid.test',...profile})
  .setProtectedHeader({alg:'RS256'}).setIssuedAt().setSubject(claim.subject??'fixture-user')
  .setIssuer(claim.iss).setAudience(claim.aud).setExpirationTime('2m').sign(keys.privateKey)
function provider(t){
  const b=bench(t)
  const context={calls:[],actor:null}
  const fetcher=async (url,options)=>{
    context.calls.push({url,options})
    const form=options.body
    assert.equal(options.redirect,'error')
    assert.equal(form.get('code'),'single-code')
    const challenge=createHash('sha256').update(form.get('code_verifier')).digest('base64url')
    assert.equal(challenge,context.begin.searchParams.get('code_challenge'))
    const personal=url.startsWith(chat)
    if(!personal)assert.equal(form.get('client_secret'),'fixture-only')
    else assert.equal(form.has('client_secret'),false)
    assert.equal(form.get('redirect_uri'),context.begin.searchParams.get('redirect_uri'))
    const payload={iss:personal?chat:google,aud:form.get('client_id'),nonce:context.begin.searchParams.get('nonce'),...context.override}
    return Response.json({id_token:await fake(payload,context.profile),access_token:'private-session',refresh_token:'private-refresh',
      scope:context.permission??scope,expires_in:900,token_type:'Bearer'})
  }
  const plans=new Plans(b.ledger,{fetcher})
  const oauth=new OAuth({store:b.ledger,identity:b.identity,plans,origin,fetcher,keys:keys.publicKey,
    config:{googleId:'fixture-google',googleSecret:'fixture-only'}})
  const begin=(purpose,actor=null,data={})=>{
    const result=oauth.begin({purpose,...data},actor)
    context.begin=new URL(result.url)
    const u=new URL(context.begin.searchParams.get('redirect_uri'))
    u.searchParams.set('state',result.state)
    u.searchParams.set('code','single-code')
    if(purpose==='plan')u.searchParams.set('client_id','oaiapp_demo')
    return {u,result}
  }
  return {...b,oauth,plans,begin,context}
}

test('Google invitation, sign-out and sign-in bind the same subject to one workspace user',async t=>{
  const {ledger,identity,lead,oauth,begin}=provider(t)
  const p=ledger.create(sample,lead)
  const invite=identity.invite(lead,p.id,'operator')
  const registration=begin('google-register',null,{invite,login:'operator',label:'Operator'})
  assert.equal(await oauth.callback(registration.u),registration.result.state)
  await assert.rejects(oauth.callback(registration.u))
  await assert.rejects(oauth.finish({...registration.result,proof:'unrelated tab'}))
  const joined=await oauth.finish(registration.result)
  assert.equal(ledger.load(p.id).routes.questions,joined.account.id)
  assert.equal(identity.authenticate(joined.token).google,1)
  identity.signOut(joined.token)
  await assert.rejects(oauth.finish(registration.result))
  const login=begin('google-login')
  await oauth.callback(login.u)
  assert.equal((await oauth.finish(login.result)).account.id,joined.account.id)
})

test('invalid state, nonce, audience, issuer, unverified email and missing consent cannot link accounts',async t=>{
  const {oauth,begin,lead,context,plans}=provider(t)
  const attempt=begin('plan',lead)
  attempt.u.searchParams.set('state','wrong')
  await assert.rejects(oauth.callback(attempt.u))
  assert.equal(context.calls.length,0)
  for(const override of [{aud:'other'},{nonce:'bad'},{iss:'https://invalid.test'},{}]){
    const {u,result}=begin('google-link',lead)
    context.override=override
    context.profile={email_verified:Boolean(Object.keys(override).length)}
    await oauth.callback(u)
    await assert.rejects(oauth.finish(result,lead))
  }
  context.permission='openid email'
  const {u,result}=begin('plan',lead)
  await oauth.callback(u)
  await assert.rejects(oauth.finish(result,lead),/permission/)
  assert.deepEqual(plans.list(lead),[])
})

test('a plan grant binds the issued client and verified user, tokens never enter SQLite',async t=>{
  const {oauth,begin,lead,partner,plans,ledger,context}=provider(t)
  const {u,result}=begin('plan',lead)
  assert.equal(context.begin.searchParams.get('client_id'),'dynamic_agent_client')
  assert.equal(u.pathname,'/auth/callback')
  await oauth.callback(u)
  await assert.rejects(oauth.finish(result,partner))
  const {plan}=await oauth.finish(result,lead)
  assert.equal(plan.first,true)
  assert.throws(()=>plans.registration(partner,plan.key))
  const reconnect=begin('plan',lead,{registration:plan.key})
  assert.equal(context.begin.searchParams.get('client_id'),'oaiapp_demo')
  assert.equal(context.begin.searchParams.has('agent_name_hint'),false)
  context.override={subject:'different'}
  await oauth.callback(reconnect.u)
  await assert.rejects(oauth.finish(reconnect.result,lead))
  assert.equal(plans.list(lead)[0].connected,true)
  assert.doesNotMatch(JSON.stringify(ledger.all('SELECT * FROM config')),/private-session|private-refresh|eyJ/)
  assert.equal(new Plans(ledger).list(lead)[0].connected,false)
})

test('two personal connections stay separate, refresh serially, stream results and pause upon disconnection',async t=>{
  const b=bench(t)
  const seen=[]
  const fetcher=async (url,{headers,body})=>{
    if(url.endsWith('/token')){
      seen.push('refresh')
      return Response.json({access_token:'renewed-alpha',expires_in:3600})
    }
    if(url.endsWith('/revoke'))return new Response('')
    seen.push(headers.Authorization)
    if(url.endsWith('/models'))return Response.json({models:[{visibility:'hidden',slug:'a'},{visibility:'list',slug:'b'}]})
    assert.deepEqual([JSON.parse(body).stream,JSON.parse(body).store],[true,false])
    return new Response('data: {"type":"response.output_text.delta","delta":"value"}\n\ndata: {"type":"response.completed","response":{"status":"completed","usage":{"total_tokens":21}}}\n\n')
  }
  const plans=new Plans(b.ledger,{fetcher})
  function connect(actor,label,ttl){
    const r=plans.attach(actor,{client:'client-'+label,subject:label,label,tokens:{access_token:label,scope,refresh_token:'rotate',expires_in:ttl}})
    const p=b.ledger.create(sample,actor)
    const {key}=b.ledger.grant(p.id,actor,p.rev,'personal','b',r.key)
    b.ledger.edit(p.id,actor,b.ledger.load(p.id).rev,'personal-test-start',{type:'start',confirm:true})
    return b.ledger.connection(key)
  }
  const a=connect(b.lead,'alpha',10),c=connect(b.partner,'beta',600)
  assert.throws(()=>plans.attach(b.partner,{client:'other-registration',subject:'alpha',label:'alternate',tokens:{
    access_token:'synthetic',scope,refresh_token:'test-only',expires_in:600
  }}),/permission/)
  assert.equal(plans.list(b.partner).length,1)
  const models=await Promise.all([1,2].map(()=>plans.models(b.lead,a.registration)))
  assert.deepEqual(models[0],[{model:'b',display:'b'}])
  const run=connection=>plans.generate({connection,messages:[{content:'fixture'}],format:{}})
  assert.deepEqual(await run(c),{text:'value',tokens:21})
  await assert.rejects(run({...a,uid:b.partner}))
  assert.deepEqual(seen,['refresh','Bearer renewed-alpha','Bearer renewed-alpha','Bearer beta'])
  assert.equal((await plans.disconnect(b.lead,a.registration)).revoked,true)
  assert.equal(b.ledger.load(a.project).paused,true)
  assert.equal(b.ledger.load(c.project).paused,false)
  await assert.rejects(run(a))
  assert.equal((await run(c)).tokens,21)
  plans.fetcher=async()=>new Response('',{status:429})
  await assert.rejects(run(c),/usage limit/)
})
test('an incomplete inference is never reported as complete',async()=>{
  await assert.rejects(readStream(new Response('data: {"type":"response.output_text.delta","delta":"partial"}\n\n').body),/completion receipt/)
})
