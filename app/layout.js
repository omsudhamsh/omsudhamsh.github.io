import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import '@fontsource/mrs-saint-delafield/latin-400.css'
import './style.css'
import { Nav } from '../components/nav'
import Link from 'next/link'
import { LockKeyhole } from 'lucide-react'
import { published } from '../lib/db'

export const dynamic = 'force-dynamic'
export const metadata = {
  title: { default: 'Om Sudhamsh — AI & Full-Stack Developer', template: '%s — Om Sudhamsh' },
  description:
    'Om Sudhamsh — AI & Full-Stack Developer. RAG pipelines, LLM apps, and scalable interfaces.',
}
export default async function Layout({ children }) {
  const { contact } = await published()
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <Nav />
          {children}
          <footer>
            <span>
              © {new Date().getFullYear()} Om Sudhamsh. {contact.note}
            </span>
            <Link href="/admin" prefetch={false}>
              <LockKeyhole size={13} /> Admin
            </Link>
          </footer>
        </div>
      </body>
    </html>
  )
}
