// Run only after reviewing the accompanying modules on a trusted machine.
import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { randomBytes } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const nonce=randomBytes(24).toString('base64url')
const load=name=>readFileSync(new URL('./'+name,import.meta.url))
const model=JSON.parse(load('application.json'))
const exec=promisify(execFile)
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
      if(req.url==='/settings')return send(200,{...model,nonce})
    }
    if(req.url!=='/run'||req.method!=='POST'||req.headers.origin!==origin||req.headers['x-application']!==nonce)return send(403,{})
    let data=''
    req.setEncoding('utf8')
    for await(const chunk of req){
      data+=chunk
      if(data.length>20000)return send(413,{error:'Choose a smaller input.'})
    }
    const {id,input}=JSON.parse(data)
    const t=model.tasks.find(x=>x.id===id)
    if(!t||!/^src\/task-\d+\.(py|mts|mjs)$/.test(t.source))return send(400,{})
    const py=t.source.endsWith('.py')
    const script=py?'import runpy,json,sys; print(json.dumps(runpy.run_path(sys.argv[1])["solve"](json.loads(sys.argv[2])),allow_nan=False))':
      'const {solve}=await import("./"+process.argv[1]);console.log(JSON.stringify(await solve(JSON.parse(process.argv[2]))))'
    const args=py?['-I','-S','-B','-c',script]:['--permission','--allow-fs-read=./src','--input-type=module','-e',script]
    const result=await exec(py?'python3':process.execPath,[...args,t.source,JSON.stringify(input)],{
      cwd:fileURLToPath(new URL('.',import.meta.url)),timeout:5000,maxBuffer:96000,killSignal:'SIGKILL',
      env:{PATH:'/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin',HOME:'/nonexistent',LANG:'C',TZ:'UTC'}
    })
    send(200,{output:JSON.parse(result.stdout)})
  }catch{send(422,{error:'The module could not process this input. Check its contract.'})}
})
server.listen(Number(process.env.PORT||0),'127.0.0.1',()=>console.log('Open http://127.0.0.1:'+server.address().port))
