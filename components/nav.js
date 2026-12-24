'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Mail, Menu, X, ArrowUpRight } from 'lucide-react'
import { MotionConfig, motion, AnimatePresence } from 'motion/react'
const pages = {
  '/': 'Home',
  '/about': 'About',
  '/work': 'Work',
  '/skills': 'Skills',
  '/blog': 'Articles',
  '/gallery': 'Gallery',
  '/contact': 'Contact',
}
const aliases = {
  about: '/about',
  more: '/about#more',
  blog: '/blog',
  work: '/work',
  skills: '/skills',
  gallery: '/gallery',
  contact: '/contact',
  draftr: '/draftr',
  'coding-profiles': '/skills#coding-profiles',
}
export function Nav() {
  const path = usePathname()
  const [open, toggle] = useState(false)
  useEffect(() => {
    toggle(false)
    function follow() {
      const key = window.location.hash.slice(1)
      if (path === '/' && Object.hasOwn(aliases, key)) window.location.replace(aliases[key])
    }
    function close(e) {
      if (e.key === 'Escape') toggle(false)
    }
    follow()
    window.addEventListener('hashchange', follow)
    window.addEventListener('keydown', close)
    return () => {
      window.removeEventListener('hashchange', follow)
      window.removeEventListener('keydown', close)
    }
  }, [path])
  const links = Object.entries(pages).map(([url, name]) => (
    <Link
      key={url}
      href={url}
      onClick={() => toggle(false)}
      aria-current={
        url === path || (url === '/blog' && path.startsWith('/blog/')) ? 'page' : undefined
      }
    >
      {name}
    </Link>
  ))
  return (
    <header>
      <Link className="logo" href="/" aria-label="Om Sudhamsh home">
        <img src="/icon.svg" alt="" width="47" height="42" />
      </Link>
      <nav>{links}</nav>
      <Link href="/contact" className="button hi">
        <Mail size={17} />
        Say Hi
      </Link>
      <button
        className="menu"
        onClick={() => toggle(!open)}
        aria-label="Navigation"
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {links}
            <Link href="/draftr">Draftr</Link>
            <Link href="/admin">
              Admin <ArrowUpRight size={16} />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
// Local CSS variables keep the highlight on the hovered card without React renders.
function highlight(e) {
  if (e.pointerType !== 'mouse') return
  const card = e.target.closest('.card')
  if (
    !card ||
    !window.matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches
  )
    return
  const rect = card.getBoundingClientRect()
  card.style.setProperty('--mx', e.clientX - rect.left + 'px')
  card.style.setProperty('--my', e.clientY - rect.top + 'px')
}
export function Transition({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.main
        onPointerMove={highlight}
        initial={{ y: 14 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        {children}
      </motion.main>
    </MotionConfig>
  )
}
