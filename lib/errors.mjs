export class Fault extends Error {
  constructor(message, status = 400, code = 'invalid') {
    super(message)
    this.status = status
    this.code = code
  }
}
export function requireThat(ok, message, status = 400, code) {
  if (!ok) throw new Fault(message, status, code)
}
export function text(value, label='value', limit=1500) {
  requireThat(typeof value === 'string' && value.trim().length && value.length <= limit && !value.includes('\0'), 'Enter ' + label + ' (up to ' + limit + ' characters).')
  return value.trim()
}
export function integer(value, label, min, max) {
  requireThat(Number.isSafeInteger(value) && value >= min && value <= max, label + ' must be an integer from ' + min + ' to ' + max + '.')
  return value
}
export function list(value, label, min, max, convert) {
  requireThat(Array.isArray(value) && value.length >= min && value.length <= max, label + ' needs ' + min + ' to ' + max + ' entries.')
  return value.map(convert)
}
export const now = () => Date.now()
export const id = () => crypto.randomUUID()
export const copy = value => structuredClone(value)
export const invalidated = () => new Fault('This revision has changed. Reload before acting.',409,'stale')
export const unauthorized = () => new Fault('Sign in to continue.',401,'session')
export const missing = () => new Fault('Item unavailable.',404,'missing')
export const denied = () => new Fault('You do not have permission to do that.',403,'forbidden')
export const offline = (message='The service is temporarily unavailable.') => new Fault(message,503,'offline')
export const blocked = message => new Fault(message,409,'blocked')
export const safeFault = (e, message='The operation could not complete.') => e instanceof Fault ? e : new Fault(message,500,'internal')
