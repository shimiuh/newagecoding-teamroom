// One small project record plus an append-only, ordered event stream per project.
// When two tabs race, the unique sequence number rejects the stale transaction.
import { replayEvent, createProject, example } from './workflow.js'

let db
function request(op) {
  return new Promise((resolve, reject) => {
    op.onsuccess = () => resolve(op.result)
    op.onerror = () => reject(op.error)
  })
}

export async function openStore() {
  const open = indexedDB.open('teamroom', 1)
  open.onupgradeneeded = () => {
    const projects = open.result.createObjectStore('projects', { keyPath: 'id' })
    projects.createIndex('updated', 'updated')
    open.result.createObjectStore('history', { keyPath: ['id', 'seq'] })
    const p = example()
    p.id = 'example'
    projects.add(summary(p))
    p.events.forEach((event, seq) => open.transaction.objectStore('history').add({ id: p.id, seq, event }))
  }
  db = await request(open)
  db.onversionchange = () => db.close()
}

function summary(p) {
  return { id: p.id, name: p.name, brief: p.brief, sample: p.sample, updated: p.events.at(-1).at }
}

export async function projects() {
  const index = db.transaction('projects').objectStore('projects').index('updated')
  return (await request(index.getAll())).reverse()
}

export async function readProject(id) {
  const tx = db.transaction(['projects', 'history'])
  const [info, log] = await Promise.all([
    request(tx.objectStore('projects').get(id)),
    request(tx.objectStore('history').getAll(IDBKeyRange.bound([id, 0], [id, Number.MAX_SAFE_INTEGER])))
  ])
  if (!info || !log.length) throw Error('Project unavailable. Reload to see the latest projects.')
  const p = createProject(info, log[0].event.at)
  p.id = id
  return log.slice(1).reduce((state, { event }) => replayEvent(state, event), p)
}

export function save(p) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['projects', 'history'], 'readwrite')
    tx.oncomplete = () => resolve(p)
    tx.onabort = () => reject(Error(tx.error?.name === 'ConstraintError'
      ? 'Another tab updated this project. Copy any unsaved work and reload to continue.'
      : 'Could not save to this browser. Check available storage and try again.'))
    tx.objectStore('history').add({ id: p.id, seq: p.events.length - 1, event: p.events.at(-1) })
    tx.objectStore('projects').put(summary(p))
  })
}
