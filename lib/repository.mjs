import { existsSync, mkdirSync, realpathSync, mkdtempSync, rmSync, readFileSync } from 'node:fs'
import { resolve, join, dirname } from 'node:path'
import { spawnSync } from 'node:child_process'
import { requireThat, blocked, text } from './errors.mjs'
import { checkPath } from './isolated.mjs'

// A project owns one bare repository. Changes use a private index. No tool is
// ever run from a checkout controlled by a contributor or by a model.
const sha=/^[0-9a-f]{40}$/
const ref=/^(?:main|develop|(?:issue|release|proposal)\/[a-z0-9][a-z0-9-]{0,100})$/
function branch(name){
  requireThat(ref.test(name),'Invalid project branch.')
  return 'refs/heads/'+name
}
function oid(value){
  requireThat(sha.test(value),'Invalid commit ID.')
  return value
}

export class Repository {
  constructor(storage,project){
    requireThat(/^[0-9a-f-]{36}$/.test(project),'Invalid project identifier.')
    const dir=resolve(storage,'repositories')
    mkdirSync(dir,{recursive:true,mode:0o700})
    for(let p=dir; p!==dirname(p); p=dirname(p)){
      requireThat(!existsSync(join(p,'.git')),'Choose a data directory outside any existing repository.')
    }
    const location=join(dir,project+'.git')
    mkdirSync(location,{recursive:true,mode:0o700})
    requireThat(realpathSync(location)===location,'Repository directories must be private and canonical.')
    this.path=location
    if(!existsSync(join(location,'HEAD'))) this.git(['init','--bare','--initial-branch=main','--template=','.'])
  }
  git(args,options={}){
    const {input,index,mayMiss,at,author='Teamroom automation'}=options
    const stamp = at ? new Date(at).toISOString() : null
    const env = {
      PATH:'/usr/bin:/bin',LANG:'C',LC_ALL:'C',TZ:'UTC',HOME:'/nonexistent',
      GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null',GIT_TERMINAL_PROMPT:'0',
      GIT_ALLOW_PROTOCOL:'file',GIT_NO_REPLACE_OBJECTS:'1',
      GIT_AUTHOR_NAME:author,GIT_COMMITTER_NAME:'Teamroom automation',
      GIT_AUTHOR_EMAIL:'automation@teamroom.invalid',GIT_COMMITTER_EMAIL:'automation@teamroom.invalid',
      ...(stamp ? {GIT_AUTHOR_DATE:stamp,GIT_COMMITTER_DATE:stamp}:{}),
      ...(index ? {GIT_INDEX_FILE:index}:{})
    }
    const result=spawnSync('/usr/bin/git',['-c','core.hooksPath=/dev/null','-c','core.fsmonitor=false','-c','gc.auto=0',...args],
      {cwd:this.path,env,encoding:'utf8',input,timeout:12_000,maxBuffer:6_000_000})
    if(mayMiss && result.status===1)return null
    if(result.status!==0)throw blocked('Local Git could not complete '+args[0]+'. Check the project repository and available space.')
    return result.stdout
  }
  head(name){ return this.git(['rev-parse','--verify','-q',branch(name)],{mayMiss:true})?.trim()??null }
  tree(commit){ return this.git(['rev-parse',oid(commit)+'^{tree}']).trim() }
  files(commit){
    const paths=this.git(['ls-tree','-r','--name-only',oid(commit)]).trim().split('\n').filter(Boolean)
    requireThat(paths.length<=1000,'Too many project files.')
    return paths
  }
  read(commit,path){
    checkPath(path)
    return this.git(['show',oid(commit)+':'+path])
  }
  snapshot(commit,paths){
    return Object.fromEntries(paths.map(path=>[path,this.read(commit,path)]))
  }
  diff(base,head){
    return this.git(['diff','--no-ext-diff','--no-textconv','--no-renames',oid(base),oid(head),'--'])
  }
  move(name,from,to){
    if(this.head(name)===to)return to
    if(this.head(name)!==from)throw blocked('The branch has changed. Review the new base before continuing.')
    this.git(['update-ref',branch(name),oid(to),from ? oid(from) : '0'.repeat(40)])
    return to
  }
  start(seed,at){
    let head=this.head('main')
    if(!head){
      head=this.build(null,seed,{at,title:'Initialize the project workspace',bootstrap:true}).commit
      this.move('main',null,head)
    }
    if(!this.head('develop'))this.move('develop',null,head)
    return this.head('develop')
  }
  // Prepare immutable objects before publishing a result. Only a coordinator
  // holding a current lease may move the task ref after validation.
  build(base,files,{at,title,author,allowed,bootstrap=false,docs=false}){
    const paths=Object.keys(files)
    if(!bootstrap) {
      requireThat(paths.length===1 && paths[0]===allowed,'A step can change only its approved target.',409,'scope')
      if(docs)requireThat(/^docs\/[A-Za-z0-9_-]+\/[a-zA-Z0-9_.-]+\.md$/.test(allowed),'Expected an approved document path.')
      else requireThat(/^(?:src|tests)\/[a-z0-9-]+\.(?:mjs|mts|py|json)$/.test(allowed),'Invalid code target.')
    }
    const tmp=mkdtempSync(join(this.path,'private-index-'))
    const index=join(tmp,'index')
    try{
      this.git(['read-tree',...(base ? [oid(base)]:['--empty'])],{index})
      for(const path of paths){
        checkPath(path)
        const code=files[path]
        requireThat(typeof code==='string' && code.trim() && !code.includes('\0') && Buffer.byteLength(code)<=100_000,'Invalid file content.')
        const blob=this.git(['hash-object','-w','--stdin'],{input:code}).trim()
        this.git(['update-index','--add','--cacheinfo','100644',oid(blob),path],{index})
      }
      const tree=this.git(['write-tree'],{index}).trim()
      const stat=base?this.git(['diff','--numstat','--no-renames',oid(base),oid(tree),'--']).trim():''
      const lines=stat?stat.split('\n').reduce((sum,row)=>{
        const [add,remove]=row.split('\t')
        return sum+Number(add)+Number(remove)
      },0):0
      if(base)requireThat(lines>0,'A change must differ from the previous revision.',409,'unchanged')
      if(!docs&&!bootstrap) requireThat(lines<=50,'Split this change into steps of at most 50 added and deleted lines.',409,'scope')
      const message=text(title,'a commit title',240)
      const commit=this.git(['commit-tree',tree,...(base?['-p',oid(base)]:[]),'-F','-'],{input:message+'\n',at,author}).trim()
      return {commit:oid(commit),tree,lines,paths}
    }finally{rmSync(tmp,{recursive:true,force:true})}
  }
  candidate(base,head,at,title){
    const ancestor=this.git(['merge-base','--is-ancestor',oid(base),oid(head)],{mayMiss:true})
    if(ancestor===null)throw blocked('The base changed. Rebuild and verify the candidate.')
    const tree=this.tree(head)
    const result=this.git(['commit-tree',tree,'-p',base,'-p',head,'-F','-'],{at,input:title+'\n'}).trim()
    return {commit:oid(result),tree}
  }
  verify(){
    this.git(['fsck','--full','--no-dangling'])
    return {main:this.head('main'),develop:this.head('develop')}
  }
  bundle(candidate){
    const refs=candidate?[branch(candidate.name)]:['--branches','HEAD']
    if(candidate&&this.head(candidate.name)!==oid(candidate.sha))throw blocked('The candidate advanced. Refresh before downloading.')
    const folder=mkdtempSync(join(this.path,'download-'))
    const file=join(folder,'project.bundle')
    try{
      this.git(['bundle','create',file,...refs])
      if(candidate&&this.git(['bundle','list-heads',file]).trim()!==candidate.sha+' '+refs[0])
        throw blocked('The exported branch differs from the candidate.')
      this.git(['bundle','verify',file])
      return readFileSync(file)
    }finally{rmSync(folder,{recursive:true,force:true})}
  }
}
