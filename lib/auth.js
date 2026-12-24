import { cookies } from 'next/headers'
import { createHash, timingSafeEqual } from 'node:crypto'
import { db } from './db'

export const hash = (s) => createHash('sha256').update(s).digest()
export function configured() {
  return (process.env.ADMIN_PASSWORD?.length || 0) >= 16
}
export function check(s) {
  return (
    configured() &&
    typeof s === 'string' &&
    timingSafeEqual(hash(s), hash(process.env.ADMIN_PASSWORD))
  )
}
export function sessionKey(token) {
  return hash(token + '|' + process.env.ADMIN_PASSWORD).toString('hex')
}
export async function session() {
  const token = (await cookies()).get('os_session')?.value
  if (!token || !configured()) return null
  return db()
    .prepare('SELECT id FROM sessions WHERE id=? AND expires>?')
    .get(sessionKey(token), Date.now())
}
export function safeRequest(r) {
  const origin = r.headers.get('origin')
  const host = r.headers.get('x-forwarded-host') || r.headers.get('host')
  return (
    r.headers.get('x-portfolio') === 'admin' &&
    (!origin || (URL.canParse(origin) && new URL(origin).host === host))
  )
}
export const fail = (error, status = 400) => Response.json({ error }, { status })
