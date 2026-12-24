import { published } from '../../lib/db'
import { Title, Brand, Out, Arrow } from '../../components/ui'
import Plane from '../../components/plane'
export const metadata = { title: 'Contact' }
export default async function Contact() {
  const { contact, socials } = await published()
  const channels = ['X', 'LinkedIn']
    .map((label) => {
      const link = socials.find(
        (p) => p.label === label || (label === 'X' && p.label === 'Twitter / X'),
      )
      return link ? { ...link, label } : null
    })
    .filter(Boolean)
  return (
    <>
      <Title title="Let's build something." />
      <div className="contactBento">
        <a className="card lift mailTile" href={'mailto:' + contact.email}>
          <Plane />
          <div className="foot">
            <div>
              <small>Email</small>
              <h2>{contact.email}</h2>
            </div>
            <Arrow />
          </div>
        </a>
        {channels.map((s) => (
          <Out key={s.label} href={s.url} className="card lift channelTile">
            <span className="channelLogo">
              <Brand label={s.label} />
            </span>
            <div className="foot">
              <div>
                <small>{s.label}</small>
                <h2>
                  {s.label === 'X' ? '@' : '/in/'}
                  {new URL(s.url).pathname.split('/').filter(Boolean).at(-1)}
                </h2>
              </div>
              <Arrow />
            </div>
          </Out>
        ))}
      </div>
    </>
  )
}
