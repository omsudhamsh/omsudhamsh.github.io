import { db } from '../../../../lib/db'
export async function GET(req, { params }) {
  const { id } = await params
  const row = db().prepare('SELECT * FROM media WHERE id=?').get(id)
  if (!row) return new Response(null, { status: 404 })
  return new Response(row.data, {
    headers: {
      'Content-Type': row.mime,
      'Cache-Control': 'public,max-age=31536000,immutable',
      'Content-Security-Policy': "default-src 'none'; sandbox",
    },
  })
}
