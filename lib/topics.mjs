import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const read = name => readFileSync(resolve(root,name), 'utf8')
const index = read('protocol/index.md')
export const guides = Array.from(index.matchAll(/`(protocol\/phase_([1-5])_\w+\/0([1-4])_\w+\.md)`/g), ([,path,phase,number]) => {
  const raw = read(path)
  const name = raw.match(/^# Phase [\d.]+ — (.+) \(Library Document\)/)[1]
  const purpose = raw.match(/^- PURPOSE: (.+)$/m)[1]
  const id = phase + '.' + number
  const points = raw.split(/^## \d+\) /m).slice(1).map((part,k) => {
    const [title,...lines] = part.trim().split('\n')
    return { id: id + '.' + (k+1), title, rule: lines.join(' ').trim() }
  })
  if (points.length !== 20) throw Error('Invalid guide ' + id)
  return { path, phase:Number(phase), id, name, purpose, points }
})
if (guides.length !== 20) throw Error('Expected 20 guides')
export const topics = guides.flatMap(g => g.points.map(t => ({...t, guide:g.name, phase:g.phase, purpose:g.purpose})))
