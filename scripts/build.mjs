import { readFile, writeFile, readdir } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { phases as roles } from '../web/workflow.js'

for (const dir of ['.', 'lib', 'web', 'scripts', 'tests', 'tests/fixtures', 'templates/app']) {
  for (const path of await readdir(dir)) {
    if (/\.m?js$/.test(path)) execFileSync(process.execPath, ['--check', dir + '/' + path])
  }
}

// Only expose indexed lesson text. Driver state and local project files stay private.
const index = await readFile('protocol/index.md', 'utf8')
const phases = []
for (const [, file, phase] of index.matchAll(/`(protocol\/phase_([1-5])_\w+\/\w+\.md)`/g)) {
  const text = await readFile(file, 'utf8')
  const title = text.match(/^# Phase [\d.]+ — (.+) \(Library Document\)/)?.[1]
  const purpose = text.match(/^- PURPOSE: (.+)$/m)?.[1]
  const steps = text.split(/^## \d+\) /m).slice(1).map(step => step.trim())
  assert.ok(title && purpose && steps.length === 20, 'Unexpected guide format in ' + file)
  const group = phases[phase - 1] ??= []
  group.push({ title, purpose, steps })
}
assert.deepEqual(phases.map(group => group.length), [4, 4, 4, 4, 4])
for (const [i, role] of roles.entries()) {
  assert.equal(role.points.length, phases[i].length)
  role.points.forEach((numbers, j) => {
    assert.ok(numbers.length && numbers.every(n => phases[i][j].steps[n - 1]), 'Missing guide point for ' + role.role)
  })
}
const definitionText = await readFile('protocol/definitions.md', 'utf8')
const terms = [...definitionText.matchAll(/^\| (\d+) \| (.+?) \| (.+?) \|$/gm)]
  .map(([, , term, definition]) => [term, definition])
assert.equal(terms.length, 100)
await writeFile('web/glossary.json', JSON.stringify(terms))
await writeFile('web/guides.json', JSON.stringify(phases))
console.log('Checked JavaScript and compiled 20 AiProtocol guides and 100 definitions.')
