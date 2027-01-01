import { mkdirSync,writeFileSync,renameSync,existsSync,realpathSync } from 'node:fs'
import { dataHome } from '../lib/recovery.mjs'
import { privateRoot } from '../lib/ledger.mjs'
import { dirname,join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { issueBoard,syncBoard } from '../lib/project-board.mjs'
import { githubClient } from '../lib/personal-github.mjs'
import { baseline,snapshotFile,projection } from '../lib/board-view.mjs'
import { requireThat } from '../lib/errors.mjs'

const [slug,number,...options]=process.argv.slice(2)
const id=Number(number),apply=options.includes('--apply')
requireThat(options.every(k=>['--projects','--apply'].includes(k))&&(!apply||options.includes('--projects')),
  'Usage: npm run board -- owner/repository numeric-id [--projects [--apply]]')
const api=githubClient()
const scope=await issueBoard({api,rows:baseline(),slug,id})
const file=snapshotFile(privateRoot(dataHome()))
const folder=dirname(file)
mkdirSync(folder,{recursive:true,mode:0o700})
requireThat(realpathSync(folder)===folder,'Choose an unlinked local storage directory.')
const local=projection(scope.board)
function save(name,data){
  const temp=name+'.'+randomUUID()
  writeFileSync(temp,JSON.stringify(data,null,2)+'\n',{flag:'wx',mode:0o600})
  renameSync(temp,name)
}
save(file,local)
console.log('Refreshed',slug,local.work.length,'issues,',local.work.filter(w=>w.state==='closed').length,'closed.')
if(options.includes('--projects')){
  const ledger=join(folder,'project-'+id+'-creation.json')
  const graph=async(query,variables)=>{
    if(query.startsWith('mutation TeamroomCreate(')){
      requireThat(!existsSync(ledger),'A board creation was already requested. Reconcile the linked project before retrying.')
      writeFileSync(ledger,JSON.stringify({slug,id,at:Date.now()}),{flag:'wx',mode:0o600})
    }
    const reply=await api('POST','graphql',{query,variables})
    requireThat(reply.data&&!reply.errors?.length,'GitHub did not confirm the board operation.')
    return reply.data
  }
  const result=await syncBoard({scope,graph,apply})
  save(join(folder,'project-'+id+(apply?'-receipt':'-preview')+'.json'),result)
  console.log(result.url||'New personal board',apply?'confirmed':'preview',result.changes.length,'changes.',result.differences.length,'existing values preserved.')
}
