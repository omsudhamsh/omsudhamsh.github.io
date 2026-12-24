import { published } from '../../../lib/db'
import { dateLabel } from '../../../lib/content'
import { Tags } from '../../../components/tags'
import { Title } from '../../../components/ui'
import Reader from '../../../components/reader'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
async function get(params) {
  const { slug } = await params
  return (await published()).posts.find((p) => p.slug.toLowerCase() === slug.toLowerCase())
}
export async function generateMetadata({ params }) {
  const p = await get(params)
  return p ? { title: p.title, description: p.excerpt } : {}
}
export default async function Article({ params }) {
  const p = await get(params)
  if (!p) notFound()
  // Some older Markdown files embed their title and date in the article itself.
  const body = p.body.startsWith('# ' + p.title + '\n')
    ? p.body.slice(p.title.length + 3).replace(/^\s*\*By [^\n]+\*\s*/, '')
    : p.body
  return (
    <article className="reader">
      <Title title={p.title} sub={p.excerpt} label="Back to blog" back="/blog" />
      <small>
        {p.author} · {dateLabel(p.date)} · {p.readTime}
      </small>
      <Tags items={p.tags} />
      <Reader body={body} />
      <Link className="button" href="/blog">
        <ArrowLeft size={16} />
        Back to blog
      </Link>
    </article>
  )
}
