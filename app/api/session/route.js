import { randomBytes } from 'node:crypto'
import { cookies } from 'next/headers'
import {
  addAttempt,
  addSession,
  clearExpiredSessions,
  clearOldAttempts,
  recentAttemptCount,
  removeSession,
} from '../../../lib/db'
import { check, sessionKey, safeRequest, session, fail, configured } from '../../../lib/auth'

export async function POST(req) {
  if (!safeRequest(req)) return fail('Forbidden', 403)
  if (!configured()) return fail('Set an admin password before signing in.', 503)
  const { password } = (await req.json().catch(() => ({}))) || {}
  const now = Date.now()
  await clearOldAttempts()
  if ((await recentAttemptCount()) >= 12)
    return fail('Too many attempts. Wait five minutes.', 429)
  if (!check(password)) {
    await addAttempt(now)
    return fail('Incorrect password.', 401)
  }
  const token = randomBytes(32).toString('hex')
  const maxAge = 8 * 3600
  await clearExpiredSessions()
  await addSession(sessionKey(token), now + maxAge * 1000)
  const secure =
    process.env.NODE_ENV === 'production' &&
    !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.get('host'))
  ;(await cookies()).set('os_session', token, {
    maxAge,
    sameSite: 'strict',
    secure,
    httpOnly: true,
    path: '/',
  })
  return Response.json({ success: true })
}
export async function DELETE(req) {
  if (!safeRequest(req)) return fail('Forbidden', 403)
  const s = await session()
  if (s) await removeSession(s.id)
  ;(await cookies()).delete('os_session')
  return Response.json({ success: true })
}
