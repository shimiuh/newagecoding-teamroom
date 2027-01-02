import { assignment, change, chatPrompt, decisionPrompt, openQuestion, unanswered } from './workflow.js'

// All writes for a live task, including messages from the lead, pass through
// the same queue. A stale response must never become reviewable work.
export class AgentRun {
  constructor({ project, model, kind, guides, send, save, update }) {
    Object.assign(this, { project, model, kind, guides, send, save, update })
    this.controller = new AbortController()
    this.queue = Promise.resolve()
  }

  cancel() { this.controller.abort() }

  enqueue(command, snapshot) {
    const write = this.queue.then(async () => {
      if (snapshot) {
        this.controller.signal.throwIfAborted()
        const newer = this.project.events.slice(snapshot.events.length)
        if (newer.some(e => e.type === 'decide')) return false
      }
      const next = change(this.project, command)
      await this.save(next)
      this.project = next
      this.update(next)
      return true
    })
    this.queue = write.catch(() => {})
    return write
  }

  async request(prompt, mode) {
    const {signal} = this.controller
    signal.throwIfAborted()
    const result = await this.send({ model:this.model, prompt, mode }, signal)
    signal.throwIfAborted()
    return result
  }

  async execute() {
    if (this.kind === 'work') {
      const initial = this.project
      const latest = initial.events.findLast(e => !['rename','ask','reply'].includes(e.type))
      // A direct revision applies the lead's answer without asking for it again.
      if (!openQuestion(initial) && latest.type !== 'decide') {
        const { decision } = await this.request(decisionPrompt(initial), 'decision')
        if (decision) await this.enqueue({ type:'raise', model:this.model, decision }, initial)
      }
      await this.queue
      // One normal draft plus at most one revision if the human decides mid-run.
      for (let attempt = 0; attempt < 2; attempt++) {
        const snapshot = this.project
        const { text } = await this.request(assignment(snapshot, this.guides))
        if (await this.enqueue({type:'submit', model:this.model, body:text}, snapshot)) break
      }
      await this.queue
    }
    if (unanswered(this.project)) {
      this.kind = 'reply'
      const snapshot = this.project
      this.update(snapshot)
      const { text } = await this.request(chatPrompt(snapshot))
      await this.enqueue({type:'reply', model:this.model, note:text}, snapshot)
    }
    return this.project
  }
}
