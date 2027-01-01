import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import { qualifyApplication } from '../lib/qualify.mjs'
import { checkPath } from '../lib/isolated.mjs'
import { requireThat } from '../lib/errors.mjs'

// Read immutable Git objects. Never follow a working-tree link or execute an
// application-supplied verifier. Each example runs in its own disposable worker.
export function readApplications(cwd,ref='HEAD'){
  requireThat(ref==='HEAD'||/^[a-f0-9]{40}$/.test(ref),'Choose a full commit ID.')
  const git=(...args)=>execFileSync('git',['-c','core.fsmonitor=false',...args],{cwd,
    encoding:'utf8',maxBuffer:5000000,timeout:12000,env:{PATH:process.env.PATH,GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null',GIT_NO_REPLACE_OBJECTS:'1'}})
  const apps=new Map()
  const lines=git('ls-tree','-rzl',ref,'--','applications').split('\0').filter(Boolean)
  let total=0
  for(const entry of lines){
    const row=/^100644 blob ([a-f0-9]{40}) +(\d+)\tapplications\/([a-f0-9]{16}-[a-f0-9]{12})\/(.+)$/.exec(entry)
    requireThat(row&&Number(row[2])<=110000&&(total+=Number(row[2]))<=12000000,'A managed path, file mode or size is outside its contract.')
    const [,sha,,key,path]=row
    if(!apps.has(key))apps.set(key,Object.create(null))
    requireThat(apps.size<=80,'Too many managed applications for one run.')
    const files=apps.get(key)
    checkPath(path)
    requireThat(!Object.hasOwn(files,path),'Duplicate application path.')
    files[path]=git('cat-file','blob',sha)
  }
  return apps
}
export async function checkApplications(cwd,options={}){
  const apps=readApplications(cwd,options.ref)
  const reports=[]
  for(const [key,files] of apps){
    const report=await qualifyApplication(files,options)
    reports.push({key,...report})
  }
  return reports
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  try{
    const reports=await checkApplications(process.cwd(),{signal:AbortSignal.timeout(1200000)})
    for(const r of reports)console.log(JSON.stringify(r))
    console.log('Managed applications verified:',reports.length)
  }catch(e){
    console.error('Managed application verification failed.',String(e.message).replace(/[\r\n]/g,' ').slice(0,300))
    process.exitCode=1
  }
}
