import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { protocolFiles, verifyProtocol } from '../scripts/verify-protocol.mjs'

test('AiProtocol v3 snapshot includes the original loader, driver, library, checker and legacy templates', () => {
  const files = protocolFiles()
  assert.equal(files.size, 31)
  assert.match(files.get('protocol/_driver.md').toString(), /^- START_AUTOMATION: NO$/m)
  assert.match(files.get('protocol/_driver.md').toString(), /^- STAGE_2_APPROVED: NO$/m)
  assert.match(files.get('protocol/legacy/v2.8/DOC_PROTOCOL.md').toString(), /STATUS: FROZEN/)
  // Pin both relative paths and bytes. Refresh only after comparing a new source snapshot.
  const digest = createHash('sha256')
  for (const [path, bytes] of files) digest.update(path).update('\0').update(bytes).update('\0')
  assert.equal(digest.digest('hex'), '6ec8c8085bafc75a58ddf1248bb6eb9570f8d4d3a4fcafbbf6f3f0f0b1ad6543')
})

test('source comparison reports missing, changed and extra paths including whitespace-only edits', () => {
  const source = new Map([['loader', Buffer.from('v3')], ['seed', Buffer.from('- ')]])
  assert.equal(verifyProtocol(source, new Map(source)), 2)
  const copy = new Map([['seed', Buffer.from('-')], ['extra', Buffer.from('v3')]])
  assert.throws(() => verifyProtocol(source, copy), /Missing loader\nChanged seed\nUnexpected extra/)
})
