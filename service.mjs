import { randomBytes,createHmac } from 'node:crypto'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { asset } from './server.mjs'
import { Ledger } from './lib/ledger.mjs'
import { Identity } from './lib/identity.mjs'
import { Providers } from './lib/provider.mjs'
import { Supervisor } from './lib/supervisor.mjs'
import { Plans } from './lib/plan-access.mjs'
import { OAuth } from './lib/oauth.mjs'
import { application } from './lib/application.mjs'
import { safeFault,requireThat,missing,denied,Fault } from './lib/errors.mjs'
import { dataHome } from './lib/recovery.mjs'

const files=new Set(['/workspace.html','/workspace.css','/workspace.js','/archive.js','/plan-model.js','/panels.js','/forms.js','/mark.svg','/dmsans.woff2',
  ...['maya','theo','jules','iris','nina','leo'].map(name=>'/portraits/'+name+'.svg')])
const web=resolve(import.meta.dirname,'web')
const security={
  'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
  'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=()',
  'Cross-Origin-Resource-Policy':'same-origin','Cross-Origin-Opener-Policy':'same-origin',
  'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; object-src 'none'"
}
async function json(req,max){
  requireThat(/^application\/json(?:; *charset=utf-8)?$/i.test(req.headers['content-type']??'')&&!req.headers['content-encoding'],'Use JSON.',415)
  const pieces=[]
  let size=0
  for await(const chunk of req.iterator({destroyOnReturn:false})){
    size+=chunk.length
    if(size>max){req.resume();throw new Fault('This request is too large.',413)}
    pieces.push(chunk)
  }
  try{
    const item=JSON.parse(Buffer.concat(pieces).toString())
    if(!item||typeof item!=='object'||Array.isArray(item))throw Error()
    return item
  }catch{throw new Fault('Expected a JSON object.')}
}

export async function startWorkspace({storage=dataHome(),port=0,provider,config={},connectorFactory,issueSetup=false,interval=650,clock,auto=true}={}){
  requireThat(Number.isInteger(port)&&port>=0&&port<65536,'Choose a local port.')
  const store=new Ledger(storage,{clock})
  const identity=new Identity(store)
  const plans=new Plans(store)
  const connector=connectorFactory?await connectorFactory(store):null
  const models=provider||new Providers({personal:plans})
  const supervisor=new Supervisor(store,models,{interval,connector})
  const hostKey=randomBytes(32).toString('hex')
  let handle,oauth,url
  const server=createServer({maxHeaderSize:16384,requestTimeout:20000,headersTimeout:12000},async(req,res)=>{
    for(const [k,v] of Object.entries(security))res.setHeader(k,v)
    const send=(status,data)=>{
      if(res.writableEnded||res.destroyed)return
      res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'})
      res.end(JSON.stringify(data))
    }
    const abort=new AbortController()
    res.once('close',()=>abort.abort())
    try{
      if(!url||url!=='http://'+req.headers.host||!/^\/[^/\\]/.test(req.url)&&req.url!=='/')throw denied()
      const target=new URL(req.url,url)
      const path=target.pathname
      if(req.method==='GET'&&['/auth/google','/auth/callback'].includes(path)){
        const state=await oauth.callback(target)
        res.writeHead(303,{Location:'/#callback='+encodeURIComponent(state)})
        return res.end()
      }
      if(target.search||target.hash)throw missing()
      if(req.headers.origin&&req.headers.origin!==url)throw denied()
      if(req.method==='GET'){
        if(path==='/health'){
          const challenge=req.headers['x-teamroom-launch']
          const proof=issueSetup&&typeof challenge==='string'&&/^[a-f0-9-]{36}$/.test(challenge)?
            createHmac('sha256',hostKey).update(url+'/'+challenge).digest('hex'):undefined
          return send(200,{service:'Teamroom',version:1,proof})
        }
        if(path==='/list.mjs'||path==='/list.css')return await asset(resolve(import.meta.dirname,'templates/app'),path,res)
        if(path!=='/'&&!files.has(path))throw missing()
        try{return await asset(web,path==='/'?'/workspace.html':path,res)}
        catch{throw missing()}
      }
      if(req.method!=='POST'||!/^\/api\/[a-z-]+$/.test(path))throw missing()
      if(req.headers.origin!==url||req.headers['x-teamroom']!=='workspace')throw denied()
      const name=path.slice(5)
      const body=await json(req,['import-archive','preview-archive'].includes(name)?12_000_000:96_000)
      const token=req.headers.authorization?.match(/^Bearer ([-\w]{43})$/)?.[1]
      const output=await handle(name,body,token,AbortSignal.any([abort.signal,AbortSignal.timeout(75000)]))
      if(Buffer.isBuffer(output)){
        const filename=name==='candidate'?'review-candidate.bundle':'teamroom-project.bundle'
        res.writeHead(200,{'Content-Type':'application/octet-stream','Content-Disposition':'attachment; filename="'+filename+'"'})
        return res.end(output)
      }
      send(200,output)
    }catch(error){
      const failure=safeFault(error)
      send(failure.status,{error:failure.message,code:failure.code})
    }finally{
      supervisor.invalidate()
    }
  })
  server.listen(port,'127.0.0.1')
  try{await once(server,'listening')}catch(e){store.close();throw e}
  url='http://127.0.0.1:'+server.address().port
  oauth=new OAuth({store,identity,plans,origin:url,config})
  handle=application({store,identity,oauth,plans,provider:models,supervisor,connector})
  const setup=issueSetup?identity.bootstrap():null
  if(issueSetup)store.set('launch-host',hostKey)
  if(auto)supervisor.start()
  let stopping
  const stop=()=>stopping??=(async()=>{
    const close=new Promise(done=>server.close(done))
    server.closeIdleConnections()
    await close
    await supervisor.stop()
    if(issueSetup)store.run("DELETE FROM config WHERE key='launch-host' AND value=?",hostKey)
    store.close()
  })()
  return {store,identity,supervisor,plans,connector,server,url,setup,stop}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const { launch }=await import('./scripts/launch.mjs')
  await launch(startWorkspace)
}
