import { readFile, realpath, stat } from 'node:fs/promises'
import { createServer as httpServer, request } from 'node:http'
import { extname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { execFile } from 'node:child_process'

const host = '127.0.0.1'
const types = new Map([
  ['.html', 'text/html'], ['.css', 'text/css'], ['.js', 'text/javascript'],
  ['.mjs', 'text/javascript'], ['.json', 'application/json'], ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'], ['.webp', 'image/webp'], ['.woff2', 'font/woff2']
])
const policy = [
  "default-src 'none'", "script-src 'self'", "style-src 'self'", "font-src 'self'",
  "connect-src 'self'", "img-src 'self' data:", "frame-ancestors 'none'",
  "base-uri 'none'", "form-action 'self'"
].join('; ')

class Problem extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(data))
}

export async function asset(root, path, res) {
  if (path === '/') path = '/index.html'
  const file = join(root, path)
  const type = types.get(extname(file))
  // Only public file names. Reject hidden files, path escapes and symlinks.
  if (type && /^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/.test(path)) {
    try {
      if (await realpath(file) === file && (await stat(file)).isFile()) {
        const content = await readFile(file)
        res.writeHead(200, { 'Content-Type': type })
        return res.end(content)
      }
    } catch {
      // Avoid exposing local paths or OS errors.
    }
  }
  throw new Problem(404, 'File not found.')
}

async function readJSON(stream, maxBytes) {
  const chunks = []
  let length = 0
  for await (const chunk of stream.iterator({ destroyOnReturn: false })) {
    length += chunk.length
    if (length > maxBytes) {
      stream.resume()
      throw new Problem(413, 'Request too large.')
    }
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

// Pin the destination, bypass environment proxies, never follow redirects.
// Only API paths chosen below are reachable. No daemon errors reach the UI.
export async function ollama(port, signal, path, data) {
  try {
    const response = await new Promise((resolve, reject) => {
      const outbound = request({
        host, port, path: '/api/' + path, agent: false, signal,
        method: data ? 'POST' : 'GET',
        headers: { 'Content-Type': 'application/json' }
      }, resolve)
      outbound.on('error', reject)
      outbound.end(data && JSON.stringify(data))
    })
    if (response.statusCode !== 200) {
      response.destroy()
      throw new Problem(502, 'Ollama declined the request. Check the model and try again.')
    }
    try {
      return await readJSON(response, 4 * 1024 * 1024)
    } finally {
      response.destroy()
    }
  } catch (error) {
    if (signal.aborted) throw new Problem(504, 'The local model timed out. Try a shorter prompt.')
    if (error.status === 502) throw error
    throw new Problem(503, 'Cannot reach Ollama on this Mac. Start Ollama and try again.')
  }
}

function local(info) {
  return info && !info.remote_model && !info.remote_host && !info.remote
    && !info.details?.remote_model && !info.details?.remote_host
}

// Cloud aliases can appear in the installed list. Require local weights and
// completion metadata, and re-check the requested model before each draft.
export async function models(call, requested) {
  const tags = await call('tags')
  if (!Array.isArray(tags?.models)) throw new Problem(502, 'Ollama returned an invalid model list.')
  const list = new Set()
  for (const tag of tags.models) {
    const name = tag?.name
    if (requested && name !== requested) continue
    if (typeof name !== 'string' || !name || !local(tag) || !tag.size || /cloud/i.test(name)) continue
    let info
    try {
      info = await call('show', { model: name })
    } catch (error) {
      // An unreadable or just-deleted tag must not hide other valid models.
      if (error.status === 502 && !requested) continue
      throw error
    }
    if (local(info) && info.model_info?.['general.architecture']
      && Array.isArray(info.capabilities) && info.capabilities.includes('completion')) {
      list.add(name)
    }
  }
  return [...list]
}

async function input(req) {
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    throw new Problem(415, 'Expected a JSON request.')
  }
  let body
  try {
    // Leave room for JSON escaping of a 24,000-character prompt.
    body = await readJSON(req, 150_000)
  } catch (error) {
    if (error instanceof Problem) throw error
    throw new Problem(400, 'Invalid JSON request.')
  }
  if (typeof body?.model !== 'string' || !body.model.trim() || body.model.length > 256
    || typeof body.prompt !== 'string' || !body.prompt.trim() || body.prompt.length > 24_000) {
    throw new Problem(400, 'Choose a model and enter a prompt of 1 to 24,000 characters.')
  }
  return body
}

// The decision check is separate from drafting so the model can use a
// constrained grammar for the choice and plain text for the deliverable.
const decisionFormat = {
  type: 'object',
  properties: {
    needed: { type: 'boolean' },
    question: { type: 'string' },
    recommendation: { type: 'string' },
    alternative: { type: 'string' }
  },
  required: ['needed', 'question', 'recommendation', 'alternative'],
  additionalProperties: false
}

function decisionResult(raw) {
  const invalid = new Problem(502, 'The model returned an invalid decision. Try again or choose another model.')
  let value
  try {
    value = JSON.parse(raw)
  } catch {
    throw invalid
  }
  if (typeof value?.needed !== 'boolean' || Object.keys(value).length !== 4) throw invalid
  function field(text) {
    if (typeof text !== 'string' || text.length > 600) throw invalid
    return text.trim()
  }
  const question = field(value.question)
  const recommendation = field(value.recommendation)
  const alternative = field(value.alternative)
  if (!value.needed) return { decision: null }
  if (!question || !recommendation || !alternative || recommendation.toLowerCase() === alternative.toLowerCase()) {
    throw invalid
  }
  return { decision: { question, recommendation, alternative } }
}

// Only an explicit, offline import can replace this snapshot. No request can
// select a path, run an importer or update the source project's ledgers.
async function snapshot(directory, res) {
  async function read(name) {
    const file = join(directory, name)
    if (await realpath(file) !== file) throw new Problem(403, 'Invalid plan file.')
    return JSON.parse(await readFile(file, 'utf8'))
  }
  let plan
  try {
    plan = await read('plan.json')
  } catch (error) {
    if (error.code === 'ENOENT') return json(res, 200, { plan: null })
    throw error
  }
  const notes = await read('findings.json').catch(error => {
    if (error.code !== 'ENOENT') throw error
  })
  // Never carry an assessment across project revisions without rechecking it.
  const current = notes && notes.revision === plan.revision
  json(res, 200, { plan, findings: current ? notes.items : [], stale: Boolean(notes && !current) })
}

export function createServer({ root = join(import.meta.dirname, 'web'), ollamaPort = 11434,
  planDir = join(import.meta.dirname, '.state') } = {}) {
  let drafting = false
  return httpServer({ requestTimeout: 15_000 }, async (req, res) => {
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('Content-Security-Policy', policy)
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Referrer-Policy', 'no-referrer')
    try {
      const { host: authority, origin, 'sec-fetch-site': site } = req.headers
      const port = req.socket.localPort
      if (![host + ':' + port, 'localhost:' + port].includes(authority)
        || (origin !== undefined && origin !== 'http://' + authority)
        || (site !== undefined && !['same-origin', 'none'].includes(site))) {
        throw new Problem(403, 'Use the local Teamroom address.')
      }
      const path = req.url.split('?')[0]
      const draft = path === '/api/draft'
      if (draft ? req.method !== 'POST' : !['GET', 'HEAD'].includes(req.method)) {
        throw new Problem(405, 'Unsupported method.')
      }
      if (path === '/api/plan') {
        if (req.headers['x-teamroom'] !== 'plan') throw new Problem(403, 'Open the delivery plan in Teamroom.')
        return await snapshot(planDir, res)
      }
      if (!draft && path !== '/api/models') return await asset(root, path, res)
      const disconnect = new AbortController()
      res.on('close', () => disconnect.abort())
      const signal = AbortSignal.any([disconnect.signal, AbortSignal.timeout(draft ? 120_000 : 10_000)])
      const call = (path, payload) => ollama(ollamaPort, signal, path, payload)
      if (!draft) return json(res, 200, { models: await models(call) })

      const { prompt, model, mode } = await input(req)
      const checking = mode === 'decision'
      if (drafting) throw new Problem(409, 'A draft is already in progress. Wait or cancel it first.')
      drafting = true
      try {
        if (!(await models(call, model)).includes(model)) {
          throw new Problem(400, 'Select an installed local text model and try again.')
        }
        const result = await call('chat', {
          model, stream: false, messages: [{ role: 'user', content: prompt }],
          format: checking ? decisionFormat : undefined,
          options: checking
            ? { num_ctx: 8192, num_predict: 500, temperature: 0 }
            : { num_ctx: 8192, num_predict: 1200, temperature: 0.3 },
          keep_alive: '2m'
        })
        const text = result?.message?.content
        if (!result?.done || result.done_reason === 'length' || typeof text !== 'string' || !text.trim()) {
          throw new Problem(502, 'The model returned no finished draft. Try a shorter prompt.')
        }
        json(res, 200, checking ? decisionResult(text) : { text: text.trim().slice(0, 12_000) })
      } finally {
        drafting = false
      }
    } catch (error) {
      if (res.destroyed) return
      const issue = error instanceof Problem ? error : new Problem(500, 'Teamroom could not complete the request.')
      json(res, issue.status, { error: issue.message })
    }
  })
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const port = Number(process.env.PORT ?? 4387)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error('PORT must be an integer from 1 to 65535.')
    process.exitCode = 1
  } else {
    const server = createServer()
    server.on('error', error => {
      console.error(error.code === 'EADDRINUSE'
        ? 'Port ' + port + ' is busy. Choose another with PORT=4388 npm start.'
        : 'Cannot start Teamroom on port ' + port + '.')
      process.exitCode = 1
    })
    server.listen(port, host, () => {
      const url = 'http://' + host + ':' + port
      console.log('Teamroom is ready at ' + url + '\nPress Control-C to stop it.')
      if (process.platform === 'darwin' && process.argv.includes('--open')) {
        execFile('/usr/bin/open', [url], error => {
          if (error) console.error('Open ' + url + ' in your browser.')
        })
      }
    })
  }
}
