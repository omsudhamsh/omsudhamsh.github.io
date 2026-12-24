import { db } from '../../../lib/db'
import { safeRequest, session, fail } from '../../../lib/auth'
import { schema } from '../../../lib/content'
export async function PUT(req) {
  if (!safeRequest(req) || !(await session()))
    return fail('Sign in again to save your changes.', 401)
  const { revision, data } = (await req.json().catch(() => ({}))) || {}
  const validated = schema.safeParse(data)
  if (!validated.success) {
    const issue = validated.error.issues[0]
    return fail(issue.path.join(' · ') + ' — ' + issue.message)
  }
  if (!Number.isSafeInteger(revision)) return fail('Missing revision.')
  const text = JSON.stringify(validated.data)
  if (Buffer.byteLength(text) > 8000000) return fail('Content exceeds 8 MB.')
  const result = db()
    .prepare('UPDATE portfolio SET revision=revision+1,data=? WHERE id=1 AND revision=?')
    .run(text, revision)
  if (!result.changes)
    return fail('Changes were saved in another tab. Reload before editing again.', 409)
  return Response.json({ revision: revision + 1, data: validated.data })
}
