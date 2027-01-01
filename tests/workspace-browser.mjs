import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { mkdtempSync, mkdirSync,rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium,webkit } from 'playwright-core'
import { setTimeout as wait } from 'node:timers/promises'
import { startWorkspace } from '../service.mjs'
import { fixtureProvider,sample } from './fixtures/bench.mjs'

mkdirSync('test-results/browser',{recursive:true})
const submit=(p,form)=>p.locator('form[data-form="'+form+'"] button[type=submit]').first().click()
const doIt=(p,a)=>p.locator('[data-do="'+a+'"]:visible').first().click()
const nav=(p,value)=>p.locator('.side [data-value="'+value+'"]').first().click()
const secret=()=>randomBytes(20).toString('hex')
async function waitUntil(fn){
  for(let i=0;i<300;i++){
    if(fn())return
    await wait(100)
  }
  throw Error('Workflow did not advance.')
}
async function check(engine){
  const engineName=engine.name()
  const root=mkdtempSync(join(tmpdir(),'teamroom-browser-'))
  const provider={...fixtureProvider({reject:true}),localModels:async()=>['demo:local']}
  const r=await startWorkspace({storage:root,issueSetup:true,provider,interval:120})
  const browser=await engine.launch({headless:true})
  const errors=[]
  const users=[]
  const page=async()=>{
    const ctx=await browser.newContext({viewport:{width:1440,height:940}})
    ctx.setDefaultTimeout(10000)
    const p=await ctx.newPage()
    p.on('pageerror',e=>errors.push(e.message))
    users.push(p)
    return p
  }
  const shot=async(p,name)=>{
    await p.evaluate(()=>document.fonts.ready)
    await p.screenshot({path:'test-results/browser/'+engineName+'-'+name+'.png',fullPage:true})
  }
  const register=async(p,invite,login)=>{
    await p.goto(r.url+'/#invite='+invite)
    await p.waitForFunction(()=>document.querySelector('[name=invite]')?.value.length===43)
    await p.locator('[name=label]').fill(login)
    await p.locator('[name=login]').fill(login)
    await p.locator('[name=password]').fill(secret())
    await submit(p,'register')
    await p.locator('#project').waitFor()
  }
  const sign=async(p,n)=>{
    await doIt(p,'refresh')
    await p.locator('.now').waitFor()
    await p.locator('.focus button[data-do="review"]').click()
    const form=p.locator('dialog [data-form="review"]')
    await form.waitFor()
    await form.locator('textarea').fill('Fixture reviewer confirmed the current evidence.')
    const boxes=form.locator('input[type=checkbox]')
    assert.equal(await boxes.count(),4)
    for(const box of await boxes.all())await box.check()
    assert.match(await p.locator('dialog').textContent(),new RegExp('Review '+n+' of 5'))
    if(n===3)await shot(p,'checks')
    await form.locator('[value="approve"]').click()
    await p.locator('dialog').waitFor({state:'hidden'})
  }
  async function narrow(p,name){
    await p.setViewportSize({width:390,height:844})
    await shot(p,'mobile-'+name)
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' overflows')
    await p.setViewportSize({width:1440,height:940})
  }
  try{
    const lead=await page()
    await lead.goto(r.url)
    await lead.locator('form').waitFor()
    await shot(lead,'login')
    await narrow(lead,'login')
    await register(lead,r.setup,'Lead')
    await lead.locator('.welcome-panel').waitFor()
    await shot(lead,'start')
    await narrow(lead,'start')
    await doIt(lead,'new')
    for(const k of ['name','idea','user','goal','must','limits','example']){
      await lead.locator('dialog [name='+k+']').fill(Array.isArray(sample[k])?sample[k].join('\n'):sample[k])
    }
    await lead.locator('[name=stack]').selectOption(engine===chromium?'javascript':'python')
    await submit(lead,'new')
    await lead.locator('.pipeline').waitFor()
    const pid=r.store.get('SELECT id FROM projects').id
    const get=()=>r.store.load(pid)
    await doIt(lead,'invite')
    await submit(lead,'invite')
    const invite=await lead.inputValue('#invite-code')
    await doIt(lead,'close')
    const partner=await page()
    await register(partner,invite,'Operator')
    await partner.locator('.pipeline').waitFor()
    assert.notEqual(get().routes.questions,get().owner)
    await doIt(lead,'refresh')
    await nav(lead,'team')
    await doIt(lead,'grant')
    await lead.locator('dialog [name=consent]').check()
    await submit(lead,'grant')
    await lead.locator('dialog').waitFor({state:'hidden'})
    await nav(lead,'decisions')
    const chat=lead.locator('form[data-form=chat]')
    await chat.locator('select[name=type]').selectOption('advice')
    await chat.locator('textarea').fill('Which input should we use?')
    await submit(lead,'chat')
    await waitUntil(()=>get().chat.some(e=>e.reply))
    await chat.locator('select[name=type]').selectOption('ask')
    await chat.locator('textarea').fill('Should we preserve internal spaces?')
    await submit(lead,'chat')
    await lead.locator('.choice').waitFor()
    assert.equal(await lead.locator('form[data-form=decide]').count(),0)
    await doIt(partner,'refresh')
    await nav(partner,'decisions')
    await partner.locator('form[data-form=decide] [name=note]').fill('Yes. Trim the edges only.')
    await shot(partner,'decisions')
    await submit(partner,'decide')
    await waitUntil(()=>get().decisions.length===1)
    await doIt(lead,'refresh')
    await nav(lead,'flow')
    await shot(lead,'flow')
    await narrow(lead,'flow')
    await doIt(lead,'start')
    await lead.locator('[name=ready]').check()
    await submit(lead,'confirm')
    await waitUntil(()=>get().phase==='brief-review')
    await nav(partner,'flow')
    await sign(partner,1)
    await waitUntil(()=>get().phase==='design-review')
    await sign(partner,2)
    await waitUntil(()=>get().tasks[0]?.status==='engineering')
    assert.equal(get().tasks[0].history.length,1)
    await sign(partner,3)
    await waitUntil(()=>get().tasks[0]?.status==='qa-review')
    await sign(partner,4)
    await waitUntil(()=>get().phase==='release-review')
    await doIt(partner,'refresh')
    await doIt(partner,'review')
    assert.equal(await partner.locator('form[data-form=review]').count(),0)
    await doIt(partner,'close')
    await sign(lead,5)
    await waitUntil(()=>get().phase==='done')
    await doIt(lead,'refresh')
    await nav(lead,'code')
    await lead.locator('textarea[name=input]').fill('"  Book Club "')
    await submit(lead,'preview')
    await lead.locator('#output pre').waitFor()
    assert.equal(await lead.textContent('#output pre'),'"book club"')
    await doIt(lead,'files')
    await lead.locator('#file-select').waitFor()
    await shot(lead,'code')
    await narrow(lead,'code')
    const download=lead.waitForEvent('download')
    await doIt(lead,'bundle')
    assert.equal(await (await download).failure(),null)
    for(const tab of ['team','activity','decisions','library','account']){
      await nav(lead,tab)
      await narrow(lead,tab)
    }
    await nav(lead,'library')
    await lead.locator('#search').fill('1.1.1')
    await doIt(lead,'guide')
    await lead.locator('dialog details[open]').first().waitFor()
    await doIt(lead,'close')
    await nav(lead,'account')
    await doIt(lead,'logout')
    await lead.locator('form[data-form=login]').waitFor()
    assert.deepEqual(errors,[])
    console.log(engineName,'two independent browsers passed invitation, decisions, five gated approvals, review and repair, preview, bundle and mobile checks.')
  }catch(e){
    for(const [i,p] of users.entries()){
      await shot(p,'failure-'+i).catch(()=>{})
      console.error('Session',i,(await p.locator('h1,h2,.problem:visible,#notice:visible').allTextContents()).join(' | ').slice(0,370))
    }
    console.error('Browser errors',errors)
    throw e
  }finally{
    await browser.close()
    await r.stop()
    rmSync(root,{recursive:true,force:true})
  }
}
for(const engine of [chromium,webkit])await check(engine)
