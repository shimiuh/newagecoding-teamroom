import { githubClient } from '../lib/personal-github.mjs'
import { readFileSync,mkdirSync,writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { readBacklog,syncBacklog } from '../lib/backlog.mjs'

const args=process.argv.slice(2)
const slug=args[0]
const id=Number(args[1])
const apply=args.includes('--apply')
const rows=readBacklog(readFileSync(new URL('../IMPLEMENTATION_BACKLOG.csv',import.meta.url),'utf8'))
if(!slug||!id||rows.length!==48)throw Error('Expected a 48 issue baseline. Usage: node scripts/sync-plan.mjs owner/repository numeric-id [--apply]')
const api=githubClient()
const result=await syncBacklog({rows,api,expected:{slug,id},apply,progress:({kind,what})=>console.log(apply?'Sync':'Would add',kind,what)})
const path=fileURLToPath(new URL('../.state',import.meta.url))
mkdirSync(path,{recursive:true,mode:0o700})
writeFileSync(path+'/backlog-'+id+(apply?'-receipt':'-preview')+'.json',JSON.stringify(result,null,2)+'\n',{mode:0o600})
console.log(result.slug,apply?'applied':'preview',result.changes.length,'changes,',Object.keys(result.items).length,'tracked issues,',result.milestones,'milestones.')
