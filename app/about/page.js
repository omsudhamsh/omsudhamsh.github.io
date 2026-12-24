import { published } from '../../lib/db'
import { asset } from '../../lib/content'
import { Title, Out } from '../../components/ui'
import { Award, Mail, MapPin, GraduationCap, ArrowUpRight, Trophy, FileText } from 'lucide-react'
export const metadata = { title: 'About' }
export default async function About() {
  const { hero, about, certs, education, experience } = await published()
  const { milestone: m } = about
  return (
    <>
      <Title title="My Story" sub={hero.line} />
      <div className="grid">
        <section className="card panel bio">
          <div className="intro">
            <img className="portrait" src={asset(hero.photo)} alt="Om Sudhamsh" />
            <div>
              <small>{hero.eyebrow}</small>
              <h2>Om Sudhamsh</h2>
              <Out className="button" href={asset(hero.resume)}>
                <FileText size={15} /> Résumé
              </Out>
            </div>
          </div>
          {about.info.map(({ text }, i) => {
            const Icon = [Mail, MapPin, GraduationCap][i]
            return (
              <div className="row" key={i}>
                <Icon size={18} />
                {text}
              </div>
            )
          })}
        </section>
        <section className="card panel">
          <small>{about.eyebrow}</small>
          <h2>{about.title}</h2>
          <p>{about.line}</p>
          <Out href={m.link} className="entry">
            <Trophy />
            <div>
              <small>{m.mark}</small>
              <h3>{m.title}</h3>
              <p>{m.org}</p>
            </div>
            <span>
              Verify <ArrowUpRight size={17} />
            </span>
          </Out>
        </section>
        <section className="card panel" id="more">
          <small>Credentials</small>
          <h2>Certs &amp; experience.</h2>
          {certs.map((c, i) => (
            <Out className="entry" href={c.url} key={i}>
              <Award size={19} />
              {c.title}
              <ArrowUpRight size={17} />
            </Out>
          ))}
        </section>
        <section className="card panel">
          <h2>Experience</h2>
          {experience.map((e, i) => (
            <div key={i} className="entry">
              <div>
                <h3>{e.title}</h3>
                <p>{e.org}</p>
              </div>
              {e.url && (
                <Out href={e.url}>
                  Verify <ArrowUpRight size={15} />
                </Out>
              )}
            </div>
          ))}
          <h2>Education</h2>
          <h3>{education.title}</h3>
          <p>{education.org}</p>
        </section>
      </div>
    </>
  )
}
