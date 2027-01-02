// Run only after reviewing the accompanying modules on a trusted machine.
import { checkRecord,RecordError } from './records.mjs'
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { runFeature } from './lib/preview.mjs'
import { randomBytes } from 'node:crypto'

const nonce=randomBytes(24).toString('base64url')
const load=name=>readFileSync(new URL('./'+name,import.meta.url))
const model=JSON.parse(load('application.json'))
const store=model.profile==='records'?(await import('./storage.mjs')).openList(model):null
let running=0
const server=createServer(async(req,res)=>{
  const origin='http://127.0.0.1:'+server.address().port
  const send=(status,data,type='application/json')=>{
    res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','Referrer-Policy':'no-referrer',
      'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'"})
    res.end(type==='application/json'?JSON.stringify(data):data)
  }
  try{
    if(req.headers.host!==origin.slice(7)||req.headers.origin&&req.headers.origin!==origin)return send(403,{})
    if(req.method==='GET'){
      if(req.url==='/')return send(200,load('index.html'),'text/html; charset=utf-8')
      if(req.url==='/main.css')return send(200,load('main.css'),'text/css')
      if(req.url==='/main.mjs')return send(200,load('main.mjs'),'text/javascript')
      if(store&&req.url==='/list.mjs')return send(200,load('list.mjs'),'text/javascript')
      if(req.url==='/list.css')return send(200,load('list.css'),'text/css')
      if(req.url==='/settings')return send(200,{...model,nonce})
    }
    const records=store&&req.url==='/records'
    if((!records&&req.url!=='/run')||req.method!=='POST'||req.headers.origin!==origin||req.headers['x-application']!==nonce||
      !/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(403,{})
    let data=''
    req.setEncoding('utf8')
    for await(const chunk of req){
      data+=chunk
      if(data.length>20000)return send(413,{error:'Choose a smaller input.'})
    }
    const op=JSON.parse(data)
    if(records){
      if(op.action==='list')return send(200,store.get())
      checkRecord(store.get(),op,model.tasks)
      if(op.action!=='save')return send(200,store.change(op,null,model.key))
    }
    const id=records?op.task:op.id
    const input=op.input
    const t=model.tasks.find(x=>x.id===id)
    if(!t||!/^src\/task-\d+\.(py|mts|mjs)$/.test(t.source))return send(400,{})
    if(running>=2)return send(429,{error:'Two features are already running. Try again in a moment.'})
    running++
    const cancel=new AbortController()
    res.once('close',()=>cancel.abort())
    try{
      const {output}=await runFeature({stack:model.stack,task:t,code:load(t.source).toString('utf8'),input,signal:cancel.signal})
      send(200,records?store.change(op,output,model.key):{output})
    }finally{running--}
  }catch(e){
    if(e instanceof RecordError)return send(e.status,{error:e.message})
    send(422,{error:'The module could not process this input. Check its contract.'})}
})
server.listen(Number(process.env.PORT||0),'127.0.0.1',()=>console.log('Open http://127.0.0.1:'+server.address().port))
