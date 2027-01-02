import { deliveryBoard } from './delivery-board.mjs'
import { projectDocument } from './project-board.mjs'
import { verifyBranches } from './branch-policy.mjs'
import { SignJWT } from 'jose'
import { createPrivateKey } from 'node:crypto'
import { readFileSync,lstatSync,realpathSync } from 'node:fs'
import { isAbsolute,resolve } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import { blocked,denied,requireThat,Fault,offline } from './errors.mjs'

const api='https://api.github.com'
const v='2026-03-10'
const validId=n=>Number.isSafeInteger(n)&&n>0
const handle=s=>typeof s==='string'&&/^[a-zA-Z0-9-]{1,39}$/.test(s)
const readPrivate=file=>{
  requireThat(isAbsolute(file)&&resolve(file)===realpathSync(file),'Supply an absolute, canonical private configuration path.')
  const stat=lstatSync(file)
  requireThat(stat.uid===process.getuid()&&!(stat.mode&0o077)&&stat.isFile()&&stat.size<256000,'Use an owner-only regular file for GitHub settings and credentials.')
  return readFileSync(file,'utf8')
}
export function configFile(path){
  const config=JSON.parse(readPrivate(path))
  validateConfig(config)
  requireThat(validId(config.installationId)&&typeof config.clientId==='string'&&/^[A-Za-z0-9._-]{4,100}$/.test(config.clientId),'Specify an App client ID and a single installation.')
  return config
}
export function validateConfig(c){
  requireThat(typeof c?.slug==='string'&&/^[a-zA-Z0-9-]+\/[a-zA-Z0-9_.-]+$/.test(c.slug)&&!c.slug.includes('..')&&
    validId(c.repositoryId)&&validId(c.ownerId)&&['private','public'].includes(c.visibility),'Pin one personal repository, owner and visibility.')
  requireThat(c.allowMerge===undefined||typeof c.allowMerge==='boolean','Automatic merge requires an explicit boolean.')
  requireThat(Array.isArray(c.jobs)&&c.jobs.length>0&&c.jobs.length<=32&&new Set(c.jobs).size===c.jobs.length&&
    c.jobs.every(j=>typeof j==='string'&&j.trim()===j&&/^[\w .-]{1,80}$/.test(j)),
    'Specify unique, nonempty GitHub Actions job names.')
  requireThat(/^\.github\/workflows\/[a-zA-Z0-9_-]+\.ya?ml$/.test(c.workflow)&&/^[a-f0-9]{40}$/.test(c.workflowBlob),
    'Pin the reviewed workflow file and blob ID.')
  requireThat(c.visibility==='private'||c.publicExamples===true,'Public destinations require explicit synthetic example mode.')
  if(c.project!==undefined){
    requireThat(c.visibility==='private'&&validId(c.project?.number)&&typeof c.project.node==='string'&&
      /^[A-Za-z0-9_=-]{5,160}$/.test(c.project.node)&&typeof c.project.tokenPath==='string'&&
      isAbsolute(c.project.tokenPath)&&c.project.tokenPath!==c.keyPath,
      'Pin a separate authorized personal Project, private repository and operator access file.')
  }
  const logins=new Set()
  for(const [login,reviewer] of Object.entries(c.reviewers??{})){
    requireThat(/^[\w.-]{2,40}$/.test(login)&&handle(reviewer.login)&&validId(reviewer.id)&&!logins.has(reviewer.id),'Map each reviewer to a unique verified GitHub identity.')
    logins.add(reviewer.id)
  }
  return c
}
export function assertRepo(c,r){
  requireThat(r?.id===c.repositoryId&&r.full_name===c.slug&&r.owner?.id===c.ownerId&&r.owner?.type==='User'&&
    r.owner.login===c.slug.split('/')[0]&&r.visibility===c.visibility&&!r.archived&&!r.disabled&&r.has_issues,
    'GitHub identity, owner, repository or visibility changed. Synchronization stopped.',403,'scope')
  return r
}
export function githubFailure(status,delay=0){
  if(status===404)return new Fault('The configured GitHub resource is unavailable.',404,'not-found')
  if(status===429||status===403&&delay){
    const e=new Fault('GitHub rate limit reached. Pending writes are held for retry.',503,'rate-limit')
    e.retry=Math.min(Math.max(60,delay),86400)
    return e
  }
  if([401,403].includes(status))return new Fault('GitHub permission is missing or expired. Reconcile the installation.',403,'permission')
  if(status>=500)return offline('GitHub is unavailable. The write will be reconciled before retrying.')
  return blocked('GitHub declined this operation (HTTP '+status+'). Inspect the repository before retrying.')
}
async function github(fetcher,method,path,body,token,signal){
  let r
  try{
    r=await fetcher(api+path,{method,redirect:'error',signal:AbortSignal.any([signal,AbortSignal.timeout(30000)].filter(Boolean)),
      headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','User-Agent':'Teamroom-local',
        'X-GitHub-Api-Version':v,...(body&&{'Content-Type':'application/json'})},...(body&&{body:JSON.stringify(body)})})
  }catch{
    signal?.throwIfAborted()
    throw offline('GitHub could not be reached. Reconcile before retrying.')
  }
  if(!r.ok){
    const delay=Number(r.headers.get('retry-after'))||(r.headers.get('x-ratelimit-remaining')==='0'?
      Math.ceil(Number(r.headers.get('x-ratelimit-reset'))-Date.now()/1000):0)
    await r.body?.cancel()
    throw githubFailure(r.status,delay)
  }
  if(r.status===204)return null
  try{return await r.json()}catch{throw offline('GitHub returned incomplete confirmation. Reconcile first.')}
}

// The optional personal Project transport is independent of the installation.
// It accepts only a verified user and the fixed board query/mutation family.
export async function projectAccess(c,signal,valid,{fetcher=fetch,load=readPrivate,spacing=1250}={}){
  validateConfig(c)
  if(!c.project)throw denied()
  const token=load(c.project.tokenPath).trim()
  requireThat(/^gh[pou]_[a-zA-Z0-9_-]{20,1000}$/.test(token),'Check the personal Project access file.')
  const who=await github(fetcher,'GET','/user',null,token,signal)
  if(who?.type!=='User'||!who.node_id||who.id!==c.ownerId||who.login!==c.slug.split('/')[0])throw denied()
  let last=0
  const graph=async(query,variables)=>{
    if(!projectDocument(query))throw denied()
    if(query.startsWith('query TeamroomBoard(')){
      if(variables.project!==c.project.node)throw denied()
    }else{
      if(!/^mutation Teamroom(Field|Card|Value)\(/.test(query)||variables.input?.projectId!==c.project.node)throw denied()
      await wait(Math.max(0,last+spacing-Date.now()),undefined,{signal})
      if(!valid?.())throw denied()
      last=Date.now()
    }
    const result=await github(fetcher,'POST','/graphql',{query,variables},token,signal)
    if(!result?.data||result.errors?.length)throw blocked('GitHub Projects access or confirmation is missing. Check the personal Project and retry.')
    return result.data
  }
  return {who:{id:who.id,login:who.login,node_id:who.node_id,type:'User'},graph}
}

export class Installation {
  #auth=null
  #pending=null
  constructor(config,{fetcher=fetch,load=readPrivate}={}){
    this.config=validateConfig(config);this.fetcher=fetcher;this.load=load
  }
  async issue(signal){
    const c=this.config
    const now=Math.floor(Date.now()/1000)
    const key=createPrivateKey(this.load(c.keyPath))
    const jwt=await new SignJWT({}).setProtectedHeader({alg:'RS256'}).setIssuer(c.clientId)
      .setIssuedAt(now-60).setExpirationTime(now+450).sign(key)
    const installation=await github(this.fetcher,'GET','/repos/'+c.slug+'/installation',null,jwt,signal)
    if(installation.id!==c.installationId||installation.account?.id!==c.ownerId||installation.account.type!=='User'||
      installation.account.login!==c.slug.split('/')[0]||installation.suspended_at||installation.repository_selection!=='selected')throw denied()
    const permissions={contents:'write',issues:'write',pull_requests:'write',checks:'write',actions:'read',metadata:'read'}
    const r=await github(this.fetcher,'POST','/app/installations/'+installation.id+'/access_tokens',
      {repository_ids:[c.repositoryId],permissions},jwt,signal)
    const expires=Date.parse(r.expires_at)
    if(r.repositories?.length!==1||r.repositories[0].id!==c.repositoryId||typeof r.token!=='string'||!r.token||
      !Number.isFinite(expires)||expires<=Date.now()+90000||expires>Date.now()+3660000||
      Object.keys(r.permissions||{}).length!==Object.keys(permissions).length)throw denied()
    for(const [k,value] of Object.entries(permissions))if(r.permissions?.[k]!==value)throw denied()
    this.#auth={token:r.token,expires}
  }
  async call(method,path,body,signal,valid){
    if(!this.#auth||this.#auth.expires<=Date.now()+90_000){
      this.#pending??=this.issue(signal).finally(()=>{this.#pending=null})
      await this.#pending
    }
    if(method!=='GET'&&!valid?.())throw denied()
    try{return await github(this.fetcher,method,'/repos/'+this.config.slug+path,body,this.#auth.token,signal)}
    catch(e){if(e.code==='permission')this.#auth=null;throw e}
  }
}

// The connector accepts only repository-relative paths built by the coordinator.
// No credential, arbitrary URL or general GitHub operation is exposed to a worker.
export class GitHubAPI {
  constructor(config,transport,{spacing=1100,project=projectAccess}={}){
    this.project=project
    this.config=validateConfig(config)
    this.transport=transport;this.lastWrite=0;this.spacing=spacing
  }
  async request(method,path,body,signal,valid){
    if(path!==''&&(!/^\/[a-zA-Z0-9_./-]+(?:\?[^#\\]*)?$/.test(path)||path.includes('..')||path.includes('//')))throw denied()
    if(method!=='GET'){
      if(!['POST','PATCH','PUT'].includes(method)||!valid)throw denied()
      await wait(Math.max(0,this.lastWrite+this.spacing-Date.now()),undefined,{signal})
      if(!valid())throw blocked('This GitHub assignment was cancelled.')
      this.lastWrite=Date.now()
    }
    signal?.throwIfAborted()
    return this.transport.call(method,path,body,signal,valid)
  }
  client(signal,valid){
    const get=(path='')=>this.request('GET',path,null,signal)
    const write=(method,path,body)=>this.request(method,path,body,signal,valid)
    const maybe=async path=>{
      try{return await get(path)}catch(e){if(e.code==='not-found')return null;throw e}
    }
    async function list(path,collection){
      const result=[]
      for(let page=1;page<=100;page++){
        const value=await get(path+(path.includes('?')?'&':'?')+'per_page=100&page='+page)
        const rows=collection?value[collection]:value
        requireThat(Array.isArray(rows),'GitHub returned an invalid collection.')
        result.push(...rows)
        if(rows.length<100)return result
      }
      throw blocked('GitHub pagination was incomplete.')
    }
    const board=this.config.project?()=>this.project(this.config,signal,valid):undefined
    const verify=async(inspectProject=false)=>{
      const repo=assertRepo(this.config,await get())
      await verifyBranches(get,this.config)
      if(inspectProject&&board)await deliveryBoard({board},this.config,repo)
      return repo
    }
    return {get,maybe,list,write,verify,board}
  }
}
