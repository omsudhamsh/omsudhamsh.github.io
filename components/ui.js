import Link from 'next/link'
import { ArrowUpRight, ArrowLeft, Globe } from 'lucide-react'
import {
  siGithub,
  siGoogle,
  siMedium,
  siX,
  siCodechef,
  siCodeforces,
  siLeetcode,
  siWhatsapp,
} from 'simple-icons'
const brands = {
  GitHub: siGithub,
  Medium: siMedium,
  X: siX,
  'Twitter / X': siX,
  'Google Skills': siGoogle,
  CodeChef: siCodechef,
  Codeforces: siCodeforces,
  LeetCode: siLeetcode,
  'Draftr Channel': siWhatsapp,
}
export function Brand({ label }) {
  if (label === 'LinkedIn') return <b className="linkedin">in</b>
  const icon = brands[label]
  return icon?.path ? (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d={icon.path} />
    </svg>
  ) : (
    <Globe size={18} />
  )
}
export function Out({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  )
}
export function Arrow() {
  return (
    <span className="circle">
      <ArrowUpRight size={20} strokeWidth={1.5} />
    </span>
  )
}
export function Title({ title, sub, back = '/', label = 'Home' }) {
  return (
    <div className="heading">
      <Link className="back" href={back}>
        <ArrowLeft size={16} />
        {label}
      </Link>
      <h1>
        {title}
        <i className="star">✦</i>
      </h1>
      {sub && <p>{sub}</p>}
    </div>
  )
}
