import { models, ollama } from '../server.mjs'
import { rolePrompt, agents } from './contracts.mjs'
import { Fault, offline, requireThat, text, blocked } from './errors.mjs'

const str={type:'string'}
const bool={type:'boolean'}
const int={type:'integer'}
const array=(items,minItems=0,maxItems=8)=>({type:'array',items,minItems,maxItems})
const record=properties=>({type:'object',properties,required:Object.keys(properties),additionalProperties:false})
const example=record({input:str,expected:str})
const issue={needsDecision:bool,question:str,options:array(str,0,3)}
export const schemas={
  brief:record({body:str,...issue}),
  design:record({body:str,tasks:array(record({title:str,contract:str,acceptance:array(int,1,10),depends:array(int),tests:array(example,1,3),qa:array(example,1,3)}),1,10),...issue}),
  tests:record({reason:str,additional:array(example,0,2)}),
  code:record({source:str,reason:str}),
  repair:record({source:str,reason:str}),
  review:record({approved:bool,finding:str,line:int}),
  qa:record({approved:bool,finding:str,line:int}),
  release:record({body:str}),
  advice:record({body:str})
}

const guidance={
  brief:'Write a concise product brief in body. Include the user, goal, each numbered requirement, exclusions, an example, success and failure criteria and remaining risk. Do not invent missing scope.',
  design:'In body specify component boundaries, data ownership and privacy, interfaces, recovery, testing and design tradeoffs. Define a small ordered set of independent deterministic feature functions. Prefer ONE function implementing all the requirements when the original idea describes one workflow. Each task implements solve(value), transforming one JSON input to a JSON output with no I/O. Specify the exact input and output shape, success and failure rules in contract. Number acceptance IDs from 1 covering ALL listed requirements. Depends lists earlier task numbers only. Use [] for the first task. Provide public tests and separate held-out QA edge cases with distinct inputs. For string inputs or results write plain strings without adding quote characters. Use simple words and spaces for text cases. Compute each expected value from its exact input. Preserve every character the contract does not say to change. Double-check punctuation, spaces and any edge example before submitting. For other JSON types use valid JSON serialized as a string.',
  tests:'Propose up to two additional unit cases that follow the accepted contract exactly. For text use plain strings without extra quote characters. Serialize other JSON values as strings. Do not reuse inputs. Return [] if the approved examples suffice. Give a reason.',
  code:'Write the complete executable solution for the approved target. Implement the contract generally. No markdown, examples hardcoded in the program, extra imports, external dependencies, console output, DOM, I/O, or testing code.',
  repair:'Return complete corrected replacement source for the one approved file. Resolve the reported failure, preserve valid behavior and keep the patch within 50 added plus deleted lines. No markdown or I/O. Never weaken the tests.',
  review:'Independently inspect the code against the contract. Look for correctness, edge cases, hardcoding, scope and unsafe effects. Reject only a specific defect. Provide a precise finding, failing example and line number if blocking. Use line 0 when approving. No code changes.',
  qa:'Independently evaluate the acceptance contract, source and observed checks. A concrete missed behavior must include a reproducible input, actual and expected values in finding. Do not invent requirements. Line is 0 when approving.',
  release:'Write release notes for the exact tested changes. Describe setup, supported behavior, evidence, rollback, known risks, monitoring, ownership and support handoff. No deployment was performed.',
  advice:'Answer the question briefly with a recommendation and one alternative. Leave the decision to the human.'
}

function programContract(stack){
  if(stack==='python')return 'Use Python 3. Define def solve(value): and return a JSON-compatible value. No top level calls.'
  if(stack==='typescript')return 'Use erasable strict TypeScript, export function solve(value: appropriateType): appropriateType. No implicit any.'
  return 'Use standard JavaScript ES modules. Define export function solve(value) returning a JSON-compatible value.'
}
export function message(p,kind,t,fields={}){
  const actor=fields.agent || ({brief:'maya',design:'theo',tests:'jules',code:'jules',repair:'jules',review:'iris',qa:'nina',release:'leo'})[kind]
  requireThat(Object.hasOwn(agents,actor) && Object.hasOwn(schemas,kind),'Unrecognized assignment.')
  const data={
    project:p.name,stack:p.stack,profile:p.profile??'utility',
    ...(!t && {idea:p.seed.idea,user:p.seed.user,success:p.seed.goal,example:p.seed.example}),
    requirements:p.seed.must.map((item,i)=>({number:i+1,item})),constraints:p.seed.limits,
    ...(kind==='design' && {approvedBrief:p.brief.body.slice(0,3400)}),
    ...(t&&{task:{title:t.title,contract:t.contract,acceptance:t.acceptance,examples:t.tests},
      ...(kind==='repair'&&{lastFinding:t.direction})}),
    decisions:p.decisions.filter(d=>!d.task||d.task===t?.id).slice(-6).map(d=>[d.question,d.answer]),
    instructions:p.feedback.filter(r=>!r.task||r.task===t?.id).slice(-2).map(f=>f.reason),
    ...fields
  }
  const system=[rolePrompt(actor),guidance[kind],
    p.profile==='records'&&'The reviewed host provides a persistent list with create, edit, search, priority, due date, notes, completion, archive, restore and JSON export. Each item keeps input and the computed output. Describe that interface in the brief and design. Implement only the requested calculation or transformation of ONE item in solve(value). The application handles storage. Never access saved records or storage from the generated module.',
    ['design','code','repair','review','qa'].includes(kind)&&programContract(p.stack),
    ['brief','design'].includes(kind)&&'Default to "needsDecision":false, "question":"" and "options":[]. Set needsDecision true only if missing information prevents this task. Never ask for optional improvements. Use the decisions already supplied to you.',
    kind==='design'&&'Return {"body":"your design","tasks":[{"title":"task name","contract":"describe input and expected output precisely","acceptance":['+p.seed.must.map((_,i)=>i+1)+'],"depends":[],"tests":[{"input":"one example","expected":"corresponding result"}],"qa":[{"input":"a DIFFERENT edge case","expected":"corresponding result"}]}],"needsDecision":false,"question":"","options":[]}. Write all the fields. Use one task if possible. Include a maximum of one example for tests and one different example for qa in each task.',
    kind==='brief'&&'Shape is {"body":"your brief","needsDecision":false,"question":"","options":[]}.',
    ['code','repair'].includes(kind)&&'Put only the module code in the source field. Never put a filename in it. The first line must begin with '+(p.stack==='python'?'def solve(value):':'export function solve('),
    kind==='repair'&&'Read lastFinding and the prior source. Identify why the actual result differs. Account for all occurrences and lengths, including repeated characters. Use a different general approach that also passes earlier examples. Never repeat the prior source or hard-code test inputs.',
    kind==='tests'&&'Shape is {"reason":"your reason","additional":[]}. Only add a case when the contract makes its result certain.',
    ['qa','review'].includes(kind)&&'The cases were executed by the runner. If the solution passes and no concrete issue exists set approved true, line 0, and summarize your reasoning in finding. If rejecting, give an exact example and show the actual result and expected result under the contract in finding. Do not reject for hypothetical extra rules.',
    fields.correction&&'A validation check failed on the previous attempt. Fix this problem on this attempt. '+fields.correction,
    'Return only a JSON object conforming to the schema.'].filter(Boolean).join('\n')
  const content=JSON.stringify(data)
  requireThat(content.length<=36_000,'The assignment exceeds the context budget. Shorten the example or break up the task.',409,'blocked')
  return [{role:'system',content:system},{role:'user',content}]
}

export function parsePayload(kind,raw){
  try{
    const data=typeof raw==='string'?JSON.parse(raw):structuredClone(raw)
    requireThat(data&&typeof data==='object'&&!Array.isArray(data),'Expected an object.')
    if((data.needsDecision===true || data.needsDecision===undefined&&data.question?.trim())&&['brief','design'].includes(kind))return {question:text(data.question,'the choice',900),options:Array.isArray(data.options)?data.options.slice(0,3).filter(s=>typeof s==='string'&&s.trim()):[]}
    if(kind==='code'||kind==='repair'){
      const source=text(data.source,'source',16000).replace(/^```(?:js|ts|javascript|typescript|python)?\s*\n/i,'').replace(/\n```$/,'')
      return {source,reason:String(data.reason||'').slice(0,400)}
    }
    if(kind==='review'||kind==='qa'){
      requireThat(typeof data.approved==='boolean','Expected review disposition.')
      const finding=data.approved&&data.finding===''?'No blocking finding reported.':text(data.finding,'a finding',1600)
      return {approved:data.approved,finding,line:Number.isInteger(data.line)&&data.line>0?data.line:0}
    }
    function json(value){
      if(typeof value!=='string')return value
      try{return JSON.parse(value)}catch{return value}
    }
    const parse=example=>({input:json(example.input),expected:json(example.expected)})
    if(kind==='tests')return {reason:text(data.reason,'test rationale',1400),additional:data.additional.map(parse)}
    const body=text(data.body,'the deliverable',14000)
    if(kind==='design')return {body,tasks:data.tasks.map(t=>({...t,tests:t.tests.map(parse),qa:t.qa.map(parse)}))}
    return {body}
  }catch{
    throw new Fault('The agent returned an incomplete '+kind+' result. Adjust the direction or model and retry.',409,'model-output')
  }
}

export class Providers {
  constructor({port=11434,personal}={}){this.port=port;this.personal=personal}
  async localModels(signal=AbortSignal.timeout(12000),requested){
    try{return await models((path,body)=>ollama(this.port,signal,path,body),requested)}
    catch{throw offline('Local Ollama is unavailable. Check the service and retry.')}
  }
  async generate({p,t,kind,fields,connection,signal,measure}){
    const messages=message(p,kind,t,fields)
    const format=schemas[kind]
    const model=connection.model
    signal?.throwIfAborted()
    if(connection.type==='personal'){
      if(!this.personal)throw blocked('Connect the authorized individual AI account again.')
      const response=await this.personal.generate({connection,messages,format,signal})
      measure?.(response.tokens)
      return {value:parsePayload(kind,response.text),tokens:response.tokens}
    }
    requireThat(connection.type==='ollama','Unsupported model provider.',409,'blocked')
    if(!(await this.localModels(signal,model)).includes(model))throw blocked('The authorized local model is unavailable.')
    let raw
    try{
      raw=await ollama(this.port,signal,'chat',{model,messages,stream:false,format,keep_alive:'3m',
        options:{num_ctx:12288,num_predict:kind==='design'?3000:1700,temperature:0.1}})
    }catch{
      signal?.throwIfAborted()
      throw offline('The local model did not reply. Retry when it is available.')
    }
    const n=raw.prompt_eval_count+raw.eval_count
    measure?.(Number.isSafeInteger(n)?n:null)
    if(!raw.done||raw.done_reason==='length')throw blocked('The result is incomplete. Try a more concise request.')
    return {value:parsePayload(kind,raw.message?.content),tokens:Number.isSafeInteger(n)?n:null}
  }
}
