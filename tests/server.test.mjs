import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createServer as httpServer, request } from 'node:http'
import test from 'node:test'
import { createServer } from '../server.mjs'

async function listen(t, server) {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => {
    server.close()
    server.closeAllConnections()
  })
  return server.address().port
}

const model = 'example:3b'
const localInfo = { model_info: { 'general.architecture': 'llama' }, capabilities: ['completion'] }
const installed = {
  '/api/tags': { models: [{ name: model, size: 4_000_000_000 }] },
  '/api/show': localInfo,
  '/api/chat': { done: true, message: { content: ' draft ' } }
}

async function setup(t, routes = {}) {
  const calls = []
  const ollamaPort = await listen(t, httpServer(async (req, res) => {
    let raw = ''
    for await (const chunk of req) raw += chunk
    const data = raw ? JSON.parse(raw) : undefined
    calls.push({ url: req.url, data })
    const handler = routes[req.url] ?? installed[req.url]
    if (typeof handler === 'function') return handler(data, res)
    res.end(JSON.stringify(handler))
  }))
  const port = await listen(t, createServer({ ollamaPort }))
  const base = 'http://127.0.0.1:' + port
  const get = (path, init) => fetch(base + path, init)
  const draft = (body = { model, prompt: 'Draft my plan.' }, init = {}) => get('/api/draft', {
    method: 'POST', headers: { 'content-type': 'application/json', origin: base },
    body: JSON.stringify(body), ...init
  })
  return { calls, base, get, draft }
}

test('only public assets are served, with restrictive browser policy', async t => {
  const { get, calls } = await setup(t)
  const root = await get('/')
  assert.equal(root.status, 200)
  assert.match(await root.text(), /Teamroom/)
  const font = await get('/dmsans.woff2?version=1')
  assert.equal(font.status, 200)
  assert.equal(font.headers.get('content-type'), 'font/woff2')
  assert.match(font.headers.get('content-security-policy'), /script-src 'self'/)
  assert.equal(font.headers.get('cross-origin-resource-policy'), 'same-origin')
  await font.arrayBuffer()
  for (const path of ['/server.mjs', '/.git/config', '/%2e%2e%2fpackage.json', '/protocol/index.md']) {
    assert.equal((await get(path)).status, 404)
  }
  assert.equal(calls.length, 0)
})

test('foreign hosts, cross-origin requests and unsupported methods never reach Ollama', async t => {
  const { base, get, calls, draft } = await setup(t)
  const status = await new Promise((resolve, reject) => {
    request(base + '/api/models', { headers: { host: 'invalid.example' } }, res => {
      res.resume()
      resolve(res.statusCode)
    }).on('error', reject).end()
  })
  assert.equal(status, 403)
  for (const origin of ['null', 'https://example.org', base + '0']) {
    assert.equal((await draft(undefined, { headers: { origin, 'content-type': 'application/json' } })).status, 403)
  }
  assert.equal((await get('/api/models', { headers: { 'sec-fetch-site': 'cross-site' } })).status, 403)
  assert.equal((await get('/api/draft')).status, 405)
  assert.equal((await get('/api/models', { method: 'POST' })).status, 405)
  assert.equal(calls.length, 0)
})

test('rejects malformed and oversized prompts before inference', async t => {
  const { calls, draft } = await setup(t)
  assert.equal((await draft({}, { headers: { 'content-type': 'text/plain' } })).status, 415)
  assert.equal((await draft({}, { body: '{' })).status, 400)
  assert.equal((await draft({}, { body: ' '.repeat(150001) })).status, 413)
  for (const body of [null, {}, { model, prompt: ' ' }, { model, prompt: 'x'.repeat(24001) }]) {
    const response = await draft(body)
    assert.equal(response.status, 400)
    assert.equal(typeof (await response.json()).error, 'string')
  }
  assert.equal(calls.length, 0)
})

test('only installed local completion models are offered and authorized', async t => {
  const { get, calls, draft } = await setup(t, {
    '/api/tags': { models: [
      ...installed['/api/tags'].models,
      { name: 'other:cloud', size: 1000 },
      { name: 'alias', size: 1000, remote_host: 'remote' },
      { name: 'alias2', size: 1000 },
      { name: 'embeddings', size: 1000 },
      { name: 'unknown', size: 1000 }
    ] },
    '/api/show': ({ model: name }, res) => {
      const info = {
        alias2: { ...localInfo, remote_model: 'draft' },
        embeddings: { ...localInfo, capabilities: ['embedding'] },
        unknown: { capabilities: ['completion'] }
      }[name] ?? localInfo
      res.end(JSON.stringify(info))
    }
  })
  assert.deepEqual(await (await get('/api/models')).json(), { models: [model] })
  for (const name of ['other:cloud', 'alias', 'alias2', 'embeddings', 'unknown', 'uninstalled']) {
    assert.equal((await draft({ model: name, prompt: 'private text' })).status, 400)
  }
  assert.equal(calls.some(call => call.url === '/api/chat' || call.data?.prompt), false)
  assert.equal(calls.some(call => call.data?.model === 'other:cloud' || call.data?.model === 'alias'), false)
})

test('revalidates the selected model, bounds drafting and ignores extra options', async t => {
  const { draft, calls } = await setup(t, {
    '/api/chat': { done: true, message: { content: 'd'.repeat(12345) } }
  })
  const prompt = 'a'.repeat(24000)
  const response = await draft({ model, prompt, tools: ['ignored'], stream: true })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { text: 'd'.repeat(12000) })
  assert.deepEqual(calls.map(call => call.url), ['/api/tags', '/api/show', '/api/chat'])
  const request = calls.at(-1).data
  assert.deepEqual(request.messages, [{ role: 'user', content: prompt }])
  assert.equal(request.stream, false)
  assert.equal(request.model, model)
  assert.equal(request.tools, undefined)
  assert.equal(request.format, undefined)
  assert.ok(request.options.num_predict > 0 && request.options.num_predict <= 2048)
})

const decision = {
  question: 'Where should drafts be stored?',
  recommendation: 'Use local storage for privacy. Users lose cross-device sync.',
  alternative: 'Sync encrypted drafts across devices at an added hosting cost.'
}

test('a decision check returns only a validated choice or null and cannot change model settings', async t => {
  const prompt = 'Design the storage layer.'
  const check = { model, prompt, mode: 'decision', format: 'ignored', system: 'ignored', tools: ['ignored'] }
  const replies = [
    { needed: true, ...decision, question: '  ' + decision.question + '  ' },
    { needed: false, question: '', recommendation: '', alternative: '' },
    { needed: false, ...decision }
  ]
  const { draft, calls } = await setup(t, {
    '/api/chat': (_, res) => res.end(JSON.stringify({
      done: true, message: { content: JSON.stringify(replies.shift()) }
    }))
  })
  assert.deepEqual(await (await draft(check)).json(), { decision })
  const request = calls.at(-1).data
  assert.deepEqual(request.messages, [{ role: 'user', content: prompt }])
  assert.deepEqual(request.options, { num_ctx: 8192, num_predict: 500, temperature: 0 })
  assert.deepEqual(request.format, {
    type: 'object',
    properties: {
      needed: { type: 'boolean' }, question: { type: 'string' },
      recommendation: { type: 'string' }, alternative: { type: 'string' }
    },
    required: ['needed', 'question', 'recommendation', 'alternative'],
    additionalProperties: false
  })
  assert.equal(request.tools, undefined)
  assert.deepEqual(await (await draft(check)).json(), { decision: null })
  assert.deepEqual(await (await draft(check)).json(), { decision: null })
})

test('decision checks reject malformed or oversized replies without leaking model output', async t => {
  const privateText = 'private project'
  const value = { needed: true, ...decision, question: privateText }
  const { draft } = await setup(t, {
    '/api/chat': ({ messages }, res) => res.end(JSON.stringify({
      done: true, message: { content: messages.at(-1).content }
    }))
  })
  const cases = [
    privateText, null, {}, [], false, decision, { ...value, needed: 'true' },
    { ...value, needed: false, question: 123 }, { ...value, needed: false, approved: true },
    { ...value, approved: true }, { ...value, alternative: decision.recommendation.toUpperCase() },
    ...['question', 'recommendation', 'alternative'].flatMap(key => [
      { ...value, [key]: ' ' }, { ...value, [key]: undefined },
      { ...value, [key]: 'x'.repeat(601) }, { ...value, needed: false, [key]: 'x'.repeat(601) }
    ])
  ]
  for (const bad of cases) {
    const prompt = typeof bad === 'string' ? bad : JSON.stringify(bad)
    const response = await draft({ model, mode: 'decision', prompt })
    assert.equal(response.status, 502)
    assert.doesNotMatch((await response.json()).error, /private project/)
  }
  const boundary = { ...decision, question: 'q'.repeat(600) }
  const response = await draft({ model, mode: 'decision', prompt: JSON.stringify({ needed: true, ...boundary }) })
  assert.deepEqual(await response.json(), { decision: boundary })
})

test('refuses redirects and incomplete generations without disclosing daemon text', async t => {
  let counter = 0
  const { draft, calls } = await setup(t, {
    '/api/chat': (_, res) => {
      if (counter++ === 0) {
        res.writeHead(307, { Location: '/other' })
        res.end('private error')
      } else res.end(JSON.stringify({ done: counter === 3, done_reason: counter === 3 ? 'length' : 'error', message: { content: 'private error' } }))
    }
  })
  for (let i = 0; i < 3; i++) {
    const response = await draft()
    assert.equal(response.status, 502)
    assert.doesNotMatch((await response.json()).error, /private/)
  }
  assert.equal(calls.length, 9)
})

test('cancellation disconnects generation and releases the draft slot', { timeout: 5000 }, async t => {
  const started = Promise.withResolvers()
  const cancelled = Promise.withResolvers()
  let first = true
  const { draft } = await setup(t, {
    '/api/chat': (_, res) => {
      if (!first) return res.end(JSON.stringify(installed['/api/chat']))
      first = false
      res.on('close', cancelled.resolve)
      started.resolve()
    }
  })
  const controller = new AbortController()
  const response = draft(undefined, { signal: controller.signal })
  await started.promise
  assert.equal((await draft()).status, 409)
  controller.abort()
  await assert.rejects(response, { name: 'AbortError' })
  await cancelled.promise
  assert.deepEqual(await (await draft()).json(), { text: 'draft' })
})

test('a broken local tag does not hide usable models or leak daemon errors', async t => {
  const { get, draft, calls } = await setup(t, {
    '/api/tags': { models: [{ name: 'broken', size: 1000 }, ...installed['/api/tags'].models] },
    '/api/show': ({ model: name }, res) => {
      if (name === 'broken') res.writeHead(404).end('private disk path')
      else res.end(JSON.stringify(localInfo))
    }
  })
  assert.deepEqual(await (await get('/api/models')).json(), { models: [model] })
  const response = await draft({ model: 'broken', prompt: 'test' })
  assert.equal(response.status, 502)
  assert.doesNotMatch((await response.json()).error, /private/)
  assert.equal(calls.some(call => call.url === '/api/chat'), false)
})
