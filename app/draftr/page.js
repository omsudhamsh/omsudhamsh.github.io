import { published } from '../../lib/db'
import { Title, Brand, Out } from '../../components/ui'
import Plane from '../../components/plane'
export const metadata = { title: 'Draftr' }
export default async function Draftr() {
  const d = (await published()).draftr
  return (
    <>
      <Title title={d.title} sub={d.line} />
      <section className="card community feature">
        <Plane />
        <div>
          <small>{d.eyebrow}</small>
          <h2>{d.heading}</h2>
          <p>{d.body}</p>
          <Out className="button" href={d.url}>
            <Brand label="Draftr Channel" />
            {d.cta}
          </Out>
        </div>
      </section>
      {d.updates.map((u, i) => (
        <p className="entry" key={i}>
          {u}
        </p>
      ))}
    </>
  )
}
