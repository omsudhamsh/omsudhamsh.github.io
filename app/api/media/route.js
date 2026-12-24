import { randomUUID } from 'node:crypto'
import { safeRequest, session, fail } from '../../../lib/auth'
import { supabase } from '../../../lib/supabase'
import sharp from 'sharp'
export async function POST(req) {
  if (!safeRequest(req) || !(await session())) return fail('Sign in again to upload.', 401)
  const bytes = Buffer.from(await req.arrayBuffer())
  if (bytes.length > 12000000) return fail('Maximum file size is 12 MB.')
  const id = randomUUID()
  let mime = 'application/pdf',
    data = bytes
  if (
    req.headers.get('content-type') !== mime ||
    !bytes.subarray(0, 5).equals(Buffer.from('%PDF-'))
  ) {
    try {
      const pic = sharp(bytes, { limitInputPixels: 40000000 })
      if (!['png', 'jpeg', 'webp', 'avif', 'heif'].includes((await pic.metadata()).format))
        return fail('Unsupported image.')
      data = await pic
        .rotate()
        .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 90 })
        .toBuffer()
      mime = 'image/webp'
    } catch {
      return fail('Choose a JPG, PNG, WebP or PDF file.')
    }
  }
  const { error } = await supabase.storage.from('portfolio-media').upload(id, data, {
    contentType: mime,
    cacheControl: '31536000',
    upsert: false,
  })
  if (error) return fail('Could not store the uploaded file.', 500)
  return Response.json({ url: '/api/media/' + id })
}
