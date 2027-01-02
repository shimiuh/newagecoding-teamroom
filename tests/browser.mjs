import assert from 'node:assert/strict'
import { once } from 'node:events'
import { readFile } from 'node:fs/promises'
import { chromium, webkit } from 'playwright-core'
import { createServer } from '../server.mjs'
import { phases } from '../web/workflow.js'

const server = createServer().listen(0, '127.0.0.1')
await once(server, 'listening')
const url = 'http://127.0.0.1:' + server.address().port

async function check(browser, engine) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 920 } })
  const page = await context.newPage()
  context.setDefaultTimeout(6000)
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
  let prompt, modelAvailable = false, pendingDraft, plannedQuestion
  await context.route('**/api/models', route => route.fulfill({ json: { models: modelAvailable ? ['test:local'] : [] } }))
  await context.route('**/api/draft', route => {
    const data = route.request().postDataJSON()
    if (data.mode === 'decision') return route.fulfill({ json: { decision: plannedQuestion || null } })
    prompt = data.prompt
    if (prompt.includes('You are in a decision chat')) {
      return route.fulfill({ json: { text:'A local copy is lost with the phone.' } })
    }
    if (pendingDraft) {
      const waiting = pendingDraft
      pendingDraft = null
      waiting.resolve(route)
      return
    }
    return route.fulfill({ json: { text: 'Read the project brief. <script>alert(1)</script>' } })
  })
  const click = (action, id) => page.locator('[data-action="' + action + '"]' + (id !== undefined ? '[data-id="' + id + '"]' : '')).first().click()
  const submit = async () => {
    await page.locator('dialog [type=submit]').click()
    await page.locator('dialog').waitFor({ state:'hidden' })
  }
  const manual = async body => {
    await click('manual')
    await page.locator('textarea[name=body]').fill(body)
    await submit()
  }
  const confirmChecks = async (target = page) => {
    const boxes = target.locator('dialog [name=checks]')
    assert.equal(await boxes.count(),4)
    for (const box of await boxes.all()) await box.check()
  }
  const approve = async proof => {
    await click('review')
    await confirmChecks()
    if (proof) await page.locator('textarea[name=proof]').fill(proof)
    await submit()
  }
  await page.goto(url)
  await page.locator('.focus').waitFor()
  for (const width of [1440, 1152, 1024, 860, 768, 490, 390, 320]) {
    await page.setViewportSize({width, height:860})
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),true, 'overflow at ' + width)
    // WebKit capture injects an inline style the app disallows. Keep both
    // browser journeys under the same CSP and capture previews in Chromium.
    if (engine === 'chromium' && process.env.CAPTURE && [1440,390].includes(width)) {
      await page.screenshot({path:'test-results/' + engine + width + '.png',fullPage:true,caret:'initial'})
    }
  }
  await page.locator('header [data-action=menu]').click()
  await click('profile',1)
  await page.getByText('Systems architect', { exact:true }).first().waitFor({state:'attached'})
  await page.keyboard.press('Escape')
  await click('chat')
  await page.getByText('Recommended', {exact:true}).waitFor()
  for (const width of [320,390,1400]) {
    await page.setViewportSize({width,height:width === 390 ? 844 : 900})
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),true)
    if (engine === 'chromium' && process.env.CAPTURE && width !== 320) {
      await page.screenshot({path:'test-results/chat'+width+'.png',caret:'initial'})
    }
  }
  await click('review')
  assert.equal(await page.locator('dialog [data-task=approve]').count(),0)
  await click('close')
  await page.locator('.choice.recommendation').click()
  assert.match(await page.inputValue('#message'), /seven days/)
  await page.getByRole('button',{name:'Save decision'}).click()
  await page.locator('.message.self').waitFor()
  await click('nav','room')
  await manual('Retain recordings for seven days after publication.')
  await click('review')
  await page.getByText('Approve for implementation').click()
  assert.equal(await page.locator('dialog [name=checks]:invalid').count(),4)
  await confirmChecks()
  await page.getByText('Approve for implementation').click()
  await page.locator('.focus').getByText('Implementation handoff').waitFor()
  await page.setViewportSize({width:1250, height:850})
  await click('new')
  const name = 'Test <img src=bad>'
  await page.fill('[name=name]',name)
  await page.fill('[name=brief]','Keep reading lists private.')
  await submit()
  assert.equal(await page.locator('h1').innerText(),name)
  await click('profile',0)
  await click('rename')
  await page.fill('[name=name]','Mia Brooks')
  await submit()
  await click('draft')
  await page.getByText(/No local text model/).waitFor()
  await click('direct')
  await page.fill('[name=note]','Support a shared device.')
  await submit()
  modelAvailable = true
  await click('draft')
  await page.getByText('Generate draft').click()
  await click('review')
  assert.match(prompt, /Mia Brooks/)
  assert.match(prompt, /Support a shared device/)
  assert.match(await page.locator('dialog .prose').innerText(), /<script>/)
  assert.equal(await page.locator('dialog script').count(),0)
  await click('close')

  const second = await context.newPage()
  await second.goto(url)
  await second.locator('[data-action=review]').click()
  for (let i = 1; i <= 3; i++) {
    if (i > 1) await manual('Revision ' + i)
    await click('revise')
    await page.fill('[name=note]','Adjust scope ' + i)
    await submit()
  }
  await confirmChecks(second)
  await second.locator('dialog [type=submit]').click()
  await second.getByText(/Another tab/).waitFor()
  await second.close()
  await page.reload()
  await click('unblock')
  await page.fill('[name=note]','New scope')
  await submit()
  for (const [i,a] of phases.entries()) {
    await manual(a.title + ' content')
    if (a.proof) {
      await click('review')
      await confirmChecks()
      await page.locator('dialog [type=submit]').click()
      assert.equal(await page.locator('[name=proof]:invalid').count(),1)
      await click('close')
    }
    await approve(a.proof ? 'Example proof for ' + a.phase : '')
    await page.reload()
    await page.locator('main').waitFor()
  }
  await page.getByText('Handoff complete').waitFor()
  const downloading = page.waitForEvent('download')
  await click('export')
  const content = await readFile(await (await downloading).path(), 'utf8')
  assert.match(content,/Example proof for Verification/)
  assert.match(content,/New scope/)
  assert.match(content,/Handoff signed off/)
  await click('nav','files')
  await click('phase',1)
  await click('reopen')
  await page.fill('[name=note]','Rework data boundary')
  await submit()
  await page.reload()
  await page.getByText('Rework data boundary',{exact:true}).waitFor()
  // Leave work running, discuss the question separately, then revise.
  plannedQuestion = {question:'Where should we store the lists?',recommendation:'Device only',alternative:'Shared cloud'}
  pendingDraft = Promise.withResolvers()
  const draftStarted = pendingDraft.promise
  await click('draft')
  await page.getByText('Generate draft').click()
  const route = await draftStarted
  await click('nav','chat')
  await page.locator('.choice').first().waitFor()
  await page.fill('#message','What if I lose the phone?')
  await page.getByText('Ask next',{exact:true}).click()
  await page.getByText('What if I lose the phone?', {exact:true}).waitFor()
  await route.fulfill({ json:{text:'Independent draft'} })
  await page.getByText('A local copy is lost with the phone.').waitFor()
  await page.reload()
  await click('chat')
  assert.equal(await page.locator('.thread .message').count(),3)
  await page.fill('#message','Use local storage with encrypted backups.')
  await page.getByRole('button',{name:'Decide & resume'}).click()
  await page.getByText('Review proposal',{exact:true}).waitFor()
  assert.match(prompt,/Use local storage with encrypted backups/)
  assert.match(prompt,/Independent draft/)
  assert.doesNotMatch(prompt,/What if I lose the phone/)
  await click('review')
  assert.match(await page.locator('.lead-choice').innerText(),/encrypted backups/)
  await click('close')
  await click('nav','room')
  assert.equal(await page.locator('.timeline').getByText('What if I lose the phone?').count(),0)
  await click('nav','guide')
  assert.equal(await page.locator('details').count(),20)
  assert.equal(await page.locator('details li').count(),400)
  await click('glossary')
  await page.locator('dialog #term').waitFor()
  assert.equal(await page.locator('dialog dt').count(),100)
  await page.fill('dialog #term','invocation')
  assert.ok(await page.locator('dialog dt:visible').count() > 0)
  assert.ok(await page.locator('dialog dt:visible').count() < 100)
  await page.fill('dialog #term','no such glossary entry')
  await page.locator('#no-terms').waitFor()
  await click('close')
  await click('nav','flow')
  assert.equal(await page.locator('details.stage').count(),5)
  assert.equal(await page.locator('.stage li').count(),20)
  assert.match(await page.locator('.stage[open]').innerText(),/Systems architect/)
  assert.match(page.url(),/#flow$/)
  await page.reload()
  await page.locator('.page-flow').waitFor()
  const rulesDownload = page.waitForEvent('download')
  await click('rules')
  const rules = await readFile(await (await rulesDownload).path(), 'utf8')
  assert.equal(rules.match(/^- \[ \] /gm).length,20)
  for (const agent of phases) {
    assert.ok(rules.includes(agent.name) && rules.includes(agent.limit))
    for (const check of agent.checks) assert.ok(rules.includes(check))
  }
  assert.doesNotMatch(rules,/Mia Brooks|lists private|encrypted backups|Example proof/)
  for (const width of [1400,390,320]) {
    await page.setViewportSize({width,height:900})
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),true, 'flow overflow at ' + width)
    if (engine === 'chromium' && process.env.CAPTURE) {
      await page.screenshot({path:'test-results/flow'+width+'.png',caret:'initial'})
    }
  }
  await page.setViewportSize({width:1400,height:900})
  await click('switch')
  await click('select','example')
  await page.locator('.focus').getByText('Implementation handoff').waitFor()
  assert.equal(await page.locator('h1').innerText(),'Fieldnotes')
  await click('nav','chat')
  assert.doesNotMatch(await page.locator('.thread').innerText(),/encrypted backups/)
  assert.match(await page.locator('.thread').innerText(), /seven days/)
  assert.deepEqual(errors,[])
  await context.close()
}

async function checkPlan(browser, engine) {
  const ctx = await browser.newContext({viewport:{width:1400,height:980}})
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  ctx.setDefaultTimeout(5000)
  const click = selector => page.locator(selector).first().click()
  const text = selector => page.locator(selector).innerText()
  const noOverflow = async width => {
    await page.setViewportSize({width,height:910})
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
      [...document.querySelectorAll('dialog[open]')].every(d => d.scrollWidth <= d.clientWidth)),true,'Plan overflow at ' + width)
    if (engine === 'chromium' && process.env.CAPTURE && [1400,390].includes(width)) {
      await page.screenshot({path:'test-results/plan'+width+'.png',caret:'initial'})
    }
  }
  await page.goto(url + '/plan.html')
  await page.locator('#list, .notice a').first().waitFor()
  assert.doesNotMatch(await text('body'),/Cannot open the local plan/)
  if (await page.locator('#list').count()) {
    // Only read the operator's snapshot in an isolated temporary browser.
    assert.equal(await page.locator('#list button').count(),245)
    for (const width of [1400,1100,860,768,390,320]) await noOverflow(width)
    await page.selectOption('#sections','C')
    assert.equal(await page.locator('#list button').count(),22)
    assert.equal(await page.locator('#list .unverified').count(),22)
    await click('#list button')
    await noOverflow(320)
    await click('#dismiss')
    await page.selectOption('#sections','tasks')
    if (await page.locator('[data-urgent]').count()) {
      await click('[data-urgent]')
      await page.reload()
      await page.locator('#list button').first().waitFor()
      assert.equal(await page.inputValue('#sections'),'cases')
      assert.equal(await page.inputValue('#filter'),'P0')
      assert.equal(await page.locator('#list .missing').count(),await page.locator('#list button').count())
      await click('#list button')
      await click('dialog [data-record^="tasks/"]')
      assert.match(await text('dialog'),/Missing Feature checks/)
      await click('#dismiss')
    }
  }
  const fake = {
    name:'Local example', revision:'a'.repeat(40), importedAt:'2027-01-01',
    tasks:[{id:'C90.1',stage:'B1',title:'Verify <img src=x>',status:'unverified',pre:[],parents:[],
      work:'Fictional order',ref:'UC-03',test:'Verify totals'}],
    cases:[],inputs:[],parents:[],sync:[],google:[],render:[],gates:[],
    evidence:{internal:{rows:[]},routes:{rows:[]},capabilities:{rows:[]}}
  }
  await ctx.route('**/api/plan', route => route.fulfill({json:{plan:fake}}))
  await page.setViewportSize({width:1340,height:900})
  await page.goto(url + '/plan.html')
  await click('[data-view="B1"]')
  await page.fill('#search','C90.1')
  await click('#list button')
  assert.equal(await page.locator('dialog img').count(),0)
  await click('#review')
  await page.selectOption('#mark select','missing')
  await page.fill('#mark textarea','Manual check <script> needed')
  await click('#mark [type=submit]')
  assert.match(await text('dialog'), /My mark · Missing/)
  await page.reload()
  await page.locator('#review').waitFor()
  assert.match(await text('dialog'), /Manual check <script> needed/)
  assert.equal(await text('dialog .badge'),'Unverified')
  await click('#dismiss')
  await page.selectOption('#filter','my-missing')
  assert.equal(await page.locator('#list button').count(),1)
  await click('#list button')
  await click('#review')
  await click('#clear-mark')
  assert.equal(await page.locator('#list button').count(),0)
  await click('dialog .primary')
  await page.locator('dialog [name=brief]').waitFor()
  assert.match(await page.inputValue('dialog [name=brief]'),/Verify totals/)
  assert.equal(await text('h1'),'Fieldnotes')
  await click('dialog [data-action=close]')
  assert.equal(await page.locator('.plan-link').getAttribute('href'),'plan.html')
  assert.deepEqual(errors,[])
  await ctx.close()
}

try {
  for (const engine of [chromium,webkit]) {
    const browser = await engine.launch({ headless:true })
    try {
      await check(browser,engine.name())
      await checkPlan(browser,engine.name())
      console.log(engine.name() + ' lifecycle, storage, layout and error tests passed.')
    } finally { await browser.close() }
  }
} finally {
  server.close()
  server.closeAllConnections()
}
