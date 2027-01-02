import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { runFeature } from './preview.mjs'
import { isolatedBackend } from './isolated.mjs'
import { readBoard } from './board-view.mjs'

const exec=promisify(execFile)
const probes=[
  ['JavaScript','javascript','mjs','export function solve(n) {return n+1}'],
  ['TypeScript','typescript','mts','export function solve(n:number):number {return n+1}'],
  ['Python','python','py','def solve(n):\n    return n + 1']
]
export async function inspectSetup({root,provider,google,personal=false,api,signal,execute=runFeature}){
  const rows=[]
  const add=(name,status,detail,required=false)=>rows.push({name,status,detail,required})
  const [major,minor]=process.versions.node.split('.').map(Number)
  add('Node.js',major>24||major===24&&minor>=10?'Passed':'Blocked',process.versions.node+' · 24.10 or later required.',true)
  try{
    const git=await exec('git',['--version'],{timeout:5000,signal})
    if(!git.stdout.startsWith('git version '))throw Error()
    add('Local Git','Passed','Git is installed. Each project has its own history.',true)
  }catch{add('Local Git','Blocked','Install Git and restart the workspace.',true)}
  for(const [name,stack,extension,code] of probes){
    signal?.throwIfAborted()
    try{
      const result=await execute({stack,task:{source:'src/check.'+extension},code,input:4,signal})
      if(result.output!==5)throw Error()
      add(name,'Passed',isolatedBackend()+' returned the expected value.',true)
    }catch{
      add(name,'Blocked',process.platform==='darwin'?
        'Check the macOS sandbox and the required runtime. Python uses Homebrew on Apple silicon.':
        'Check Docker access, the pinned image variables and locally available images.',true)
    }
  }
  let count=0
  try{
    const models=await provider.localModels(AbortSignal.any([signal,AbortSignal.timeout(12000)].filter(Boolean)))
    count=models.length
  }catch{}
  add('Local AI',count?'Available':'Setup needed',count?count+' local model'+(count===1?'':'s')+' detected. No prompt was sent.':'Start Ollama with an installed local model or connect an eligible personal account.')
  add('Personal AI',personal?'Connected':'Optional',personal?'This session has a connection. Confirm remaining usage before a run.':'Connect your own eligible plan under My account. No paid fallback.')
  add('Google sign-in',google?'Configured':'Optional',google?'Client settings are present. Verify with a real login.':'Use a local account or configure Google OAuth for this loopback address.')
  try{
    const board=readBoard(root)
    add('Implementation board',board?'Available':'Optional',board?board.work.length+' issues in the local snapshot.':'An operator can import the GitHub issue snapshot.')
  }catch{add('Implementation board','Check setup','Inspect the local file permissions and refresh the snapshot.')}
  if(api){
    try{
      const repo=await api.verify(true)
      if(api.board)add('GitHub Project','Verified','Verified personal owner, private Project and repository link. No board edits were made.')
      add('GitHub App','Verified',repo.visibility==='private'?'Private owner, installation and protected branches confirmed. Human sign-off still required.':
        'Public reference only. Use synthetic examples and keep client work private.')
    }catch{add('GitHub App','Blocked','Review the configured owner, installation, permissions, branch rules and any linked Project. Linked work cannot advance.')}
  }else add('GitHub App','Optional','Local Git is available without an App. Linking a project requires a selected repository installation.')
  signal?.throwIfAborted()
  return {rows,allRuntimes:rows.filter(r=>r.required).every(r=>r.status==='Passed'),ai:count>0||personal}
}
