// Offline editorial tool. Only the immutable outlines are sent to the local model.
// New material always remains a review draft, never an approved policy.
import { guideText } from '../lib/handbook.mjs'
import { topics, guides } from '../lib/topics.mjs'
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, renameSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)),'..')
process.chdir(root)
const scratch = '.state/edition'
mkdirSync(scratch,{recursive:true})
const model = process.env.EDITOR_MODEL || 'gemma2:9b'
const file = t => scratch+'/'+t.id+'.txt'
const words = t => t.match(/[A-Za-z0-9][A-Za-z0-9'_-]*/g)?.length || 0
const actors = ['', 'Maya, product manager', 'Theo, architect', 'Jules, engineer and Iris, independent code reviewer', 'Nina, QA lead', 'Leo, release manager']
const examples = [
  'Library staff reserve a study room. Two people choose the same last slot.',
  'A reading list works offline. A person edits a saved title before reconnecting.',
  'A small event planner changes a meeting time across time zones.',
  'A field worker records a measurement when the device loses connectivity.',
  'A team moves a card between queues while another person edits it.',
  'A catalog editor imports a list containing a duplicate product code.',
  'A baker scales a recipe and needs fractional quantities to survive a reload.',
  'A user chooses a high contrast view and returns on a shared tablet.',
  'A trail guide saves a route as a draft and a colleague requests a preview.',
  'A research team archives a collection and later restores one item.',
  'A conference organizer exports a schedule for an accessible mobile view.'
]
const service = async(path,data) => {
  const response = await fetch('http://127.0.0.1:11434/api/'+path,{method:'POST',redirect:'error',signal:AbortSignal.timeout(480000), headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
  if(!response.ok)throw Error('Local model unavailable '+response.status)
  return response.json()
}
function clean(text){
  return text.trim().replace(/^---+\s*$/gm,'').replace(/^\s*#{1,6}\s*/gm,'\n').replaceAll('**','').replaceAll('; ','. ').replace(/:\s*\n+/g,'\n\n').replaceAll(': ', ' — ').replace(/\n{3,}/g,'\n\n').replace(/ +$/gm,'').trim()
}
function prompt(t,idx){
  return [
    'Write an original practical procedure for a software engineering handbook. The reader already knows the basics. Focus on this ONE topic.',
    'Chapter '+t.guide+'. Goal '+t.purpose,
    'Topic '+t.title+'. Required instruction '+t.rule,
    'Responsible role '+actors[t.phase]+'. The CTO makes formal decisions. All plans, documentation, code, reviews, tests and evidence are tracked in private GitHub issues and reviewed pull requests. Never expose credentials or private conversations. The original brief is immutable. No repository work before a human enables it, no implementation before architecture approval. Each coding task step normally changes one file with a hard limit of 50 changed lines. A third failed verification on a step stops work for a human decision. Publishing always needs separate permission. These boundaries are context only. Mention only the ones relevant to this topic.',
    'Use this as a hypothetical case for two of the paragraphs. '+examples[idx%examples.length]+' Do not invent scope for the project. State any assumptions. Keep the primary focus on the narrow subject of '+t.title+'. Explain how to verify each important claim and what to do if evidence is missing.',
    'Write six paragraphs of about 90 to 110 words each. Explain the problem, inputs and prerequisites, actions in order, a worked example with specific input and expected outcome, a plausible failure and its recovery, and the evidence a colleague can actually inspect. Explain the technical reasoning. Make this one topic actionable. Use hypothetical examples, never claims about real project results. No invented tools, links, code, email, passwords or names. Use sentences in active voice, plain English and short words. Start with a specific operational instruction. No opening or closing pleasantries, title, abstract, headings, bullet lists, generic conclusions, markdown, colons, semicolons or word counts. Aim for 580 words.'
  ].join('\n\n')
}
async function draft(t,idx){
  let best=''
  for(let attempt=0;attempt<3;attempt++){
    const messages = [{role:'user',content:prompt(t,idx)}]
    if(best && words(best)>=200){
      messages.push({role:'assistant',content:best},{role:'user',content:'Add a detailed additional worked example specific to '+t.title+' in three paragraphs, about 300 words. Describe the defect symptoms, evidence before and after recovery and a boundary case the reviewer might miss. Start directly with the example and avoid headings or repetition.'})
    }
    const result=await service('chat',{model,stream:false,keep_alive:'3m',messages, options:{num_ctx:4096,num_predict:1400,temperature:0.43,seed:9811+idx*7+attempt}})
    if(!result.done||result.done_reason==='length')continue
    const part=clean(result.message.content)
    if(/^[#|]|^\x60\x60\x60|as an AI|https?:\/\/|@[\w.]+\./im.test(part))continue
    const body = messages.length>1 ? best+'\n\n'+part:part
    if(words(body)>words(best))best=body
    if(words(best)>=405 && new Set(best.toLowerCase().split(/\s+/)).size>100)return best.replace(/  +/g,' ')
  }
  throw Error('Insufficient depth for '+t.id+' '+words(best))
}
function build(){
  const missing=topics.filter(t=>!existsSync(file(t)))
  if(missing.length)throw Error('Complete these draft topics before assembling the edition. '+missing.map(t=>t.id).join(', '))
  if(guides.some(g=>existsSync('manual/'+g.path))&&!process.argv.includes('--replace')){
    throw Error('An edition is already present. Review local changes before explicitly using --replace.')
  }
  const support=['DOC_PROTOCOL.md','protocol/index.md','protocol/definitions.md','protocol/readiness.md',
    'protocol/core.md','protocol/_driver.md','protocol/ORIGINAL_DESCRIPTION.md','protocol/process_sdlc.md',
    'protocol/tools/readiness_check.py']
  for(const name of support){
    mkdirSync(dirname('manual/'+name),{recursive:true})
    copyFileSync(name,'manual/'+name)
  }
  for(const g of guides){
    const path='manual/'+g.path
    mkdirSync(dirname(path),{recursive:true})
    const body=guideText(g,t=>readFileSync(file(t),'utf8').replace(/ +/g,' ').replace(/ +$/gm,''))
    writeFileSync(path,body)
  }
}
if(process.argv.includes('--build')) build()
else{
  const info=await service('show',{model})
  if(info.remote_host||info.remote_model||!info.model_info?.['general.architecture'])throw Error('Select an installed local model')
  let errors=0
  const count=Number(process.env.EDITOR_COUNT||400)
  for(const [i,t] of topics.slice(0,count).entries()){
    if(existsSync(file(t)))continue
    const start=Date.now()
    try{
      const result=await draft(t,i)
      writeFileSync(file(t)+'.part',result+'\n')
      renameSync(file(t)+'.part',file(t))
      console.log(i+1,t.id,words(result),'words',Math.round((Date.now()-start)/1000)+'s')
      errors=0
    }catch(e){
      console.error(t.id,e.message)
      if(++errors>=3)throw e
      await wait(2000)
    }
  }
  if(!errors&&!topics.some(t=>!existsSync(file(t))))build()
}
