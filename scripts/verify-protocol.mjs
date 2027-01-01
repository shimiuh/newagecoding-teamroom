import { lstatSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const repo = resolve(import.meta.dirname, '..')

// Include only the protocol and its bootstrap loader. Never follow symlinks into
// another project or evaluate instructions in the source checkout.
export function protocolFiles(root = repo) {
  const files = new Map()
  function visit(path) {
    const fullPath = join(root, path)
    const entry = lstatSync(fullPath)
    if (entry.isFile()) files.set(path, readFileSync(fullPath))
    else if (entry.isDirectory()) {
      for (const name of readdirSync(fullPath).sort()) {
        if (/^(?:\.DS_Store|__pycache__|\.pytest_cache|\.cache)$|(?:\.py[co]|\.tmp|\.swp|~)$/.test(name)) continue
        visit(path + '/' + name)
      }
    } else throw Error('Unsupported file or link ' + path)
  }
  visit('DOC_PROTOCOL.md')
  visit('protocol')
  return files
}

export function verifyProtocol(source, copy = protocolFiles()) {
  const problems = []
  for (const [path, bytes] of source) {
    if (!copy.has(path)) problems.push('Missing ' + path)
    else if (!bytes.equals(copy.get(path))) problems.push('Changed ' + path)
  }
  for (const path of copy.keys()) {
    if (!source.has(path)) problems.push('Unexpected ' + path)
  }
  if (problems.length) throw Error(problems.join('\n'))
  return source.size
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    if (process.argv.length !== 3) throw Error('Run node scripts/verify-protocol.mjs /path/to/AiProtocol')
    const count = verifyProtocol(protocolFiles(process.argv[2]))
    console.log('All ' + count + ' protocol paths and file contents match the source.')
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
