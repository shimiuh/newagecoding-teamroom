import { mkdtempSync, rmSync, realpathSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { Ledger } from '../../lib/ledger.mjs'
import { Identity } from '../../lib/identity.mjs'
import { Supervisor } from '../../lib/supervisor.mjs'
import { availableReviews } from '../../lib/state.mjs'
import { id } from '../../lib/errors.mjs'

export const sample={name:'Shelf labels',stack:'javascript',idea:'Clean a label for a library shelf.',
  user:'Library staff',goal:'Convert a pasted label into a normalized search value.',
  must:['Remove leading and trailing whitespace','Convert to lowercase','Return an empty string for blank input'],
  limits:['No cloud storage','No third-party dependencies','No logging'],
  example:'Input "  Title " becomes "title".'}

export const design={
  body:'Use one pure text normalization function without persistence. Verify whitespace and case handling.',
  tasks:[{title:'Normalize a shelf label',contract:'Trim and lowercase a string. Blank becomes an empty string.',
    acceptance:[1,2,3],depends:[],tests:[{input:'  shelf ',expected:'shelf'}],qa:[{input:'  Book ',expected:'book'},{input:'    ',expected:''}]}]
}
export function fixtureProvider({reject=false,defect=false}={}){
  let reviews=0
  const calls=[]
  return {calls,async generate({p,t,kind,fields,signal}){
    signal?.throwIfAborted()
    calls.push({project:p.id,task:t?.id,kind,fields})
    const bad=defect && kind==='code'
    const value={
      brief:{body:'Test brief. Normalize labels for staff. Compare trimmed and lowercase output.'},
      design:structuredClone(design),
      tests:{reason:'Match the specified example.',additional:[{input:' lamp ',expected:'lamp'}]},
      review:()=>({approved:!(reject&&reviews++===0),finding:'Exercise one repair cycle with a fresh reviewer.',line:1}),
      qa:{approved:true,finding:'The evidence covers the examples.'},
      release:{body:'Use the reviewed shelf label module. Keep the previous revision for recovery.'},
      advice:{body:'Use a local value.'}
    }[kind]
    const change=p.stack==='python'?'def solve(value):\n    return value.strip()'+(bad?'':'.lower()'):
      'export function solve(value'+(p.stack==='typescript'?': string':'')+') { return value.trim()'+(bad?'':'.toLowerCase()')+' }'
    return {value:typeof value==='function'?value():value??{source:(kind==='repair'?(p.stack==='python'?'# Revised\n':'// Revised\n'):'')+change,reason:'Normalize labels'},tokens:42}
  }}
}

export function bench(t,opts={}){
  const dir=realpathSync(mkdtempSync(join(tmpdir(),'tr-suite-')))
  const b={dir}
  b.open=()=>{
    b.ledger=new Ledger(dir,opts)
    b.identity=new Identity(b.ledger)
    b.runner=new Supervisor(b.ledger,opts.provider??fixtureProvider(opts),opts)
  }
  b.open()
  b.add=(login,admin=false)=>{
    const user=id()
    b.ledger.run('INSERT INTO users(id,login,label,admin,created) VALUES (?,?,?,?,?)',user,login,login,Number(admin),Date.now())
    return user
  }
  b.lead=b.add('tester',true)
  b.partner=b.add('helper')
  b.newProject=(overrides={})=>{
    const p=b.ledger.create({...sample,...overrides},b.lead)
    b.id=p.id
    b.identity.join(b.partner,b.identity.invite(b.lead,p.id,'operator'))
    b.ledger.grant(p.id,b.lead,b.current().rev,'ollama','test:local')
    return b.edit({type:'start',confirm:true})
  }
  b.current=()=>b.ledger.load(b.id,b.lead)
  b.edit=(c,actor=b.lead)=>b.ledger.edit(b.id,actor,b.current().rev,id(),c)
  b.sign=()=>{
    const r=availableReviews(b.current()).find(v=>v.ready)
    if(!r)return false
    b.edit({...r,type:'approve',note:'Synthetic human-approved test fixture.'},r.owner)
    return true
  }
  b.drive=async(limit=60)=>{
    for(let i=0;i<limit;i++){
      if(!b.sign() && !await b.runner.one())return b.current()
    }
    throw Error('Exceeded demonstration step limit.')
  }
  t.after(async()=>{
    await b.runner.stop()
    b.ledger.close()
    rmSync(dir,{recursive:true,force:true})
  })
  return b
}
