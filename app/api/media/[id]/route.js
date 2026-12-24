import { supabase } from '../../../../lib/supabase'
export async function GET(req, { params }) {
  const { id } = await params
  const { data, error } = await supabase.storage.from('portfolio-media').download(id)
  if (error || !data) return new Response(null, { status: 404 })
  return new Response(await data.arrayBuffer(), {
    headers: {
      'Content-Type': data.type || 'application/octet-stream',
      'Cache-Control': 'public,max-age=31536000,immutable',
      'Content-Security-Policy': "default-src 'none'; sandbox",
    },
  })
}
