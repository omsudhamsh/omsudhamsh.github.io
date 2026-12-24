import { snapshot } from '../../lib/db'
import { configured, session } from '../../lib/auth'
import { Login, Dashboard } from './editor'
import './admin.css'
export const metadata = { title: 'Portfolio Admin', robots: { index: false, follow: false } }
export default async function Admin() {
  return (await session()) ? (
    <Dashboard initial={await snapshot()} />
  ) : (
    <Login configured={configured()} />
  )
}
