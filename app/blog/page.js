import { published } from '../../lib/db'
import { Title, Out, Brand, Arrow } from '../../components/ui'
import { Articles } from '../../components/filters'
import { redirect } from 'next/navigation'
export const metadata = { title: 'Articles' }
export default async function Blog({ searchParams }) {
  const { post } = await searchParams
  if (typeof post === 'string' && /^[\w-]+$/.test(post)) redirect('/blog/' + post)
  const { posts, externalArticles, publications } = await published()
  return (
    <>
      <Title title="Articles" />
      <div className="grid writingProfiles">
        {publications.map((p, i) => (
          <Out className="card lift profileTile" key={i} href={p.url}>
            <div className="profileMark">
              <Brand label={p.title.includes('LinkedIn') ? 'LinkedIn' : p.title} />
            </div>
            <div>
              <small>{p.title}</small>
              <h2>{p.label}</h2>
            </div>
            <Arrow />
          </Out>
        ))}
      </div>
      <Articles posts={posts.map(({ body, ...meta }) => meta)} external={externalArticles} />
    </>
  )
}
