import { published } from '../../lib/db'
import { Title } from '../../components/ui'
import { Projects } from '../../components/filters'
export const metadata = { title: 'Work' }
export default function Work() {
  return (
    <>
      <Title title="Selected Work" />
      <Projects projects={published().projects} />
    </>
  )
}
