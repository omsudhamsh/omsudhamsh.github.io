import { published } from '../../lib/db'
import { Title, Out, Brand, Arrow } from '../../components/ui'
import { Tags } from '../../components/tags'
export const metadata = { title: 'Skills' }
export default async function Skills() {
  const { skills, stats, profiles } = await published()
  return (
    <>
      <Title title="Technical range." />
      <section className="card panel stats">
        {stats.map((s, i) => (
          <div key={i}>
            <h2>
              {s.value}
              {s.label.match(/^[+%]/)?.[0]}
            </h2>
            <p>{s.label.replace(/^[+%]/, '')}</p>
          </div>
        ))}
      </section>
      <div className="grid">
        {skills.map((s, i) => (
          <section className="card panel" key={i}>
            <h2>{s.label}</h2>
            <Tags items={s.items} />
          </section>
        ))}
      </div>
      <div className="heading" id="coding-profiles">
        <h2>Coding profiles.</h2>
        <p>Competitive programming spaces I actively use and keep updated.</p>
      </div>
      <div className="grid projects">
        {profiles.map((s, i) => (
          <Out href={s.url} className="card panel lift" key={i}>
            <div className="foot">
              <Brand label={s.label} />
              <Arrow />
            </div>
            <h2>{s.label}</h2>
            <p>{s.handle}</p>
          </Out>
        ))}
      </div>
    </>
  )
}
