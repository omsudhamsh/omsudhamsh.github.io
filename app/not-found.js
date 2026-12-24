import { Title } from '../components/ui'
import Link from 'next/link'
export default function NotFound() {
  return (
    <>
      <Title title="Page not found" />
      <Link className="button" href="/blog">
        Browse articles
      </Link>
    </>
  )
}
