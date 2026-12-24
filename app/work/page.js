import { published } from '../../lib/db'
import { Title } from '../../components/ui'
import { Projects } from '../../components/filters'
export const metadata = { title: 'Work' }
export default async function Work() {
  return (
    <>
      <Title title="Selected Work" />
      <Projects projects={(await published()).projects} />
    </>
  )
}
