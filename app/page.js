import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, ArrowRight, FileText, Layers, Mail } from 'lucide-react'
import { published } from '../lib/db'
import { asset } from '../lib/content'
import { Location, Rotate } from '../components/live'
import Plane from '../components/plane'
import { Brand, Out, Arrow } from '../components/ui'

export default async function Home() {
  const { hero, about, draftr, socials, profiles, gallery } = await published()
  const socialLinks = [...socials.slice(0, 4), ...profiles]
  return (
    <>
      <Location city={about.info[1].text} />
      <div className="bento">
        <section className="card identity">
          <div className="intro">
            <img
              className="portrait"
              src={asset(hero.photo)}
              alt="Om Sudhamsh"
              fetchPriority="high"
            />
            <div>
              <small>{hero.eyebrow}</small>
              <h1>
                Om Sudhamsh <i className="star">✦</i>
              </h1>
              <Rotate words={hero.words} />
              <p>{hero.line}</p>
            </div>
          </div>
          <div className="focus">
            <div className="focusTitle">
              <div className="stamp">
                <Layers size={24} strokeWidth={1.55} />
              </div>
              <div>
                <small>{about.eyebrow}</small>
                <h2>{about.title}</h2>
              </div>
            </div>
            <p>{about.line}</p>
            <div className="actions">
              <Link className="button light" href="/work">
                View Work <ArrowRight size={15} />
              </Link>
              <Out className="button" href={asset(hero.resume)}>
                <FileText size={15} />
                Résumé
              </Out>
            </div>
          </div>
        </section>
        <section className="card community">
          <Plane />
          <div>
            <small>{draftr.eyebrow}</small>
            <Link href="/draftr">
              <h2>
                {draftr.title} <ArrowUpRight size={18} />
              </h2>
            </Link>
            <p>{draftr.line}</p>
            <Out className="button" href={draftr.url}>
              <Brand label="Draftr Channel" />
              {draftr.cta}
            </Out>
          </div>
        </section>
        {[
          ['/about', 'My Story', 'About', 'The Career'],
          ['/work', 'My Work', 'Selected', 'The Craft'],
        ].map(([href, script, label, text]) => (
          <Link href={href} key={href} className="card shortcut lift">
            <div className="signature">{script}</div>
            <div className="foot">
              <div>
                <small>{label}</small>
                <h2>{text}</h2>
              </div>
              <Arrow />
            </div>
          </Link>
        ))}
      </div>
      <div className="socials">
        {socialLinks.map((s, i) => (
          <Out href={s.url} key={i} className="network">
            <span>
              <Brand label={s.label} />
              {s.label}
            </span>
          </Out>
        ))}
      </div>
      <div className="pair">
        {[
          ['/skills', 'mesh', 'Technical range.', 'Explore My Skills'],
          ['/blog', 'book', 'Writing', 'Explore My Articles'],
        ].map(([href, art, label, title]) => (
          <Link className="card illustrated lift" key={href} href={href}>
            <div className={'art ' + art} />
            <div className="foot">
              <div>
                <small>{label}</small>
                <h2>{title}</h2>
              </div>
              <Arrow />
            </div>
          </Link>
        ))}
        <Link className="card lift moreTile" href="/gallery">
          <div className="prints">
            {gallery.slice(0, 3).map((g, i) => (
              <Image
                key={i}
                src={asset(g.image)}
                alt={g.alt}
                width={160}
                height={130}
                unoptimized={!g.image.includes('assets/images/')}
              />
            ))}
          </div>
          <div className="foot">
            <div>
              <small>Moments</small>
              <h2>Gallery</h2>
            </div>
            <Arrow />
          </div>
        </Link>
        <Link className="card lift moreTile together" href="/contact">
          <Mail size={34} strokeWidth={1.3} />
          <div className="foot">
            <div>
              <small>Get in touch</small>
              <h2>Let’s build something.</h2>
            </div>
            <Arrow />
          </div>
        </Link>
      </div>
    </>
  )
}
