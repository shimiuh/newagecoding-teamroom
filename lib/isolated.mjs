import { execFile } from 'node:child_process'
import { mkdtemp, mkdir, realpath, writeFile, readFile, rm, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, dirname, posix } from 'node:path'
import { promisify } from 'node:util'
import { requireThat, blocked, id } from './errors.mjs'
const exec = promisify(execFile)

export function checkPath(path) {
  requireThat(typeof path === 'string' && path.length <= 180 && /^[\w][\w./-]*$/.test(path)
    && path.split('/').every(s => s && !s.startsWith('.') && !s.endsWith('.') && !['node_modules','vendor'].includes(s))
    && path === posix.normalize(path),'Invalid workspace path.')
  return path
}

const sandbox = '/usr/bin/sandbox-exec'
const profile = String.raw`(version 1)
(deny default)
(import "dyld-support.sb")
(allow process-exec (literal (param "RUNTIME")))
(allow file-map-executable (literal (param "RUNTIME")) (subpath "/usr/lib") (subpath "/System/Library") (subpath "/opt/homebrew/Cellar"))
(allow file-read* (subpath (param "ROOT")) (literal (param "RUNTIME"))
  (subpath "/System/Library") (subpath "/usr/lib") (subpath "/private/var/db/dyld")
  (subpath "/opt/homebrew/Cellar") (subpath "/opt/homebrew/opt")
  (literal "/opt/homebrew/etc/openssl@3/openssl.cnf")
  (literal "/dev/null") (literal "/dev/urandom") (literal "/dev/random")
  (literal "/private/etc/localtime") (subpath "/usr/share/zoneinfo"))
(allow file-read-metadata (literal "/") (literal "/private") (literal "/private/tmp") (literal "/opt") (literal "/opt/homebrew"))
(allow file-write-data (literal "/dev/null"))
(allow sysctl-read)
(allow mach-lookup (global-name "com.apple.system.logger"))
(allow signal (target self))
`

// No shell, repository hooks, project-specific executable or ambient configuration.
export const isolatedBackend = () => process.platform === 'darwin' ? 'macOS sandbox' : 'Docker'
const allowed = new Set(['check','module','test','run','python','compile'])
export async function workspace(role, files, action, signal) {
  const root = await realpath(await mkdtemp(join(process.platform==='darwin'?'/private/tmp':tmpdir(),'teamroom-work-')))
  const worker = id()
  const started = Date.now()
  let size = 0
  const recorded = []
  try {
    for (const [path,code] of Object.entries(files)) {
      signal?.throwIfAborted()
      const file = join(root,checkPath(path))
      requireThat(typeof code === 'string' && (size+=Buffer.byteLength(code))<=4_000_000,'The workspace exceeds 4 MB.')
      await mkdir(dirname(file),{recursive:true,mode:0o700})
      await writeFile(file,code,{mode:0o400,flag:'wx'})
    }
    async function run(kind, file, opts={}) {
      signal?.throwIfAborted()
      requireThat(allowed.has(kind) && Object.hasOwn(files,checkPath(file)),'Unavailable verification command.')
      const name = './'+file
      const py=kind==='python'||kind==='compile'
      requireThat(py ? name.endsWith('.py') : /\.[cm]?[jt]s$/.test(name),'Unexpected program type.')
      const command = kind==='check' ? ['--check',name] :
        kind==='test' ? ['--test','--test-isolation=none',name] :
        kind==='compile' ? ['-c','import ast,sys;ast.parse(open(sys.argv[1],encoding="utf8").read())',name] :
        kind==='module' ? ['--input-type=module','-e','await import('+JSON.stringify(name)+')'] :
        [name]
      const clock = Date.now()
      const runtime = py && process.platform==='darwin'
        ? await realpath('/opt/homebrew/bin/python3')
          .then(path=>realpath(join(dirname(path),'../Resources/Python.app/Contents/MacOS/Python')))
          .catch(()=>{throw blocked('Install Homebrew Python 3 to run Python steps.')})
        : process.execPath
      const env = {PATH:'/usr/bin:/bin',LANG:'C',TZ:'UTC',HOME:'/nonexistent',NODE_NO_WARNINGS:'1'}
      let bin, args
      const core=py?['-I','-B','-S']:['--no-addons','--disable-sigusr1','--max-old-space-size=96','--permission']
      let dockerName
      if (process.platform==='darwin'){
        await stat(sandbox).catch(()=>{throw blocked('A local macOS sandbox is required.')})
        bin=sandbox
        args=['-D','ROOT='+root,'-D','RUNTIME='+runtime,'-p',profile,runtime,...core,...(py?[]:['--allow-fs-read='+root]),...command]
      } else {
        dockerName='tr-'+id()
        bin='/usr/bin/docker'
        const pinned=py?process.env.TEAMROOM_PYTHON_IMAGE:process.env.TEAMROOM_RUNTIME_IMAGE
        requireThat(new RegExp('^'+(py?'python':'node')+'(?::[a-zA-Z0-9_.-]+)?@sha256:[0-9a-f]{64}$').test(pinned || ''),'Configure a pinned local Docker image.',409,'blocked')
        const uid=process.getuid(),gid=process.getgid()
        requireThat(uid>0 && gid>0 && !root.includes(','),'Use an unprivileged worker account.',409,'blocked')
        args=['run','--pull=never','--name',dockerName,'--rm','--network=none','--read-only','--cap-drop=ALL','--security-opt=no-new-privileges','--user',uid+':'+gid,'--pids-limit=24','--memory=320m','--cpus=1','--mount','type=bind,source='+root+',target=/work,readonly','--workdir=/work',pinned,py?'python3':'node',...core,...(py?[]:['--allow-fs-read=/work']),...command]
      }
      let stdout='',stderr='',exit=0
      try {
        const result = await exec(bin,args,{cwd:root,env,timeout:opts.timeout??12000,signal,killSignal:'SIGKILL',maxBuffer:96_000})
        stdout=result.stdout
        stderr=result.stderr
      }catch(e){
        if(dockerName) await exec(bin,['rm','-f',dockerName],{timeout:3000,env}).catch(()=>{})
        signal?.throwIfAborted()
        if(e.code==='ENOENT' || e.code==='EPERM' || e.code===125 || /sandbox-exec:/.test(e.stderr||'')) throw blocked('The isolated runner is unavailable. No unconfined execution was attempted.')
        stdout = e.stdout || ''
        stderr = e.killed ? 'Runner limit exceeded.' : e.stderr || 'The process stopped. ' + (e.signal || e.code || '')
        exit=Number.isInteger(e.code) ? e.code : 1
      }
      const audit={cmd:(py?'python3 -I -B -S ':'node ')+command.join(' '),exit,ms:Date.now()-clock,
        log:(stdout+'\n'+stderr).replaceAll(root,'<workspace>').replaceAll(process.execPath,'node').replace(/[\x00-\x08\x0b-\x1f\x7f]/g,'').trim().slice(0,2600)}
      recorded.push(audit)
      return { ...audit, stdout }
    }
    const result=await action({worker,read:async file=>{
      requireThat(Object.hasOwn(files,checkPath(file)),'Path is outside the assignment.')
      return readFile(join(root,file),'utf8')
    },run})
    return { ...result,environment:{id:worker,role,backend:isolatedBackend(),started,elapsed:Date.now()-started,commands:recorded} }
  }finally{
    await rm(root,{recursive:true,force:true})
  }
}
