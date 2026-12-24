import { published } from '../../lib/db'
import { Title } from '../../components/ui'
import Gallery from './gallery'
export const metadata = { title: 'Gallery' }
export default async function Page() {
  return (
    <>
      <Title
        title="Gallery"
        sub="A few frames from hackathons, talks, and community days. Hover for color."
      />
      <Gallery photos={(await published()).gallery} />
    </>
  )
}
