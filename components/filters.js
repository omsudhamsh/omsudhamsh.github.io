'use client'
import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowUpRight,
  ScanText,
  Hand,
  MessagesSquare,
  Workflow,
  Code2,
  Search,
  Maximize2,
  X,
  Users,
} from 'lucide-react'
import { dateLabel, asset } from '../lib/content'
import { domains } from '../lib/domains'
import Link from 'next/link'
import { Tags } from './tags'

function Artwork({ project }) {
  const designs = {
    'Captcha Recognition Using CNN': [ScanText, '186 207 255'],
    'Multi Agent System': [Workflow, '209 183 255'],
    'Silent Link': [Hand, '141 229 219'],
    'RAG Chatbot Application': [MessagesSquare, '255 194 157'],
  }
  const [Icon, tone] = Object.hasOwn(designs, project.title)
    ? designs[project.title]
    : [Code2, '210 210 210']
  return (
    <div className="projectArt" style={{ '--tone': tone }} aria-hidden>
      <svg viewBox="0 0 560 226" preserveAspectRatio="none" fill="none">
        {Icon === Workflow
          ? Array.from({ length: 16 }, (_, i) => (
              <ellipse
                key={i}
                cx="280"
                cy="113"
                rx={202 - i * 3}
                ry={32 + i * 2}
                transform={`rotate(${i * 7 - 52} 280 113)`}
                stroke="currentColor"
                strokeWidth=".6"
              />
            ))
          : Icon === ScanText
            ? Array.from({ length: 23 }, (_, i) => (
                <rect
                  key={i}
                  x={235 - i * 10}
                  y={78 - i * 3.1}
                  width={90 + i * 20}
                  height={70 + i * 6.2}
                  rx={16 + i}
                  transform={`rotate(${i * 0.96} 280 113)`}
                  stroke="currentColor"
                  strokeOpacity={1 - i * 0.035}
                  strokeWidth=".8"
                />
              ))
            : Icon === MessagesSquare
              ? Array.from({ length: 18 }, (_, i) => (
                  <g key={i} stroke="currentColor" strokeWidth=".6">
                    <ellipse cx="200" cy="113" rx={28 + i * 6} ry={20 + i * 4.5} />
                    <ellipse cx="360" cy="113" rx={28 + i * 6} ry={20 + i * 4.5} />
                  </g>
                ))
              : Array.from({ length: 28 }, (_, i) => (
                  <path
                    key={i}
                    d={`M-5 ${60 + 4 * i} C135 ${-110 + 14 * i} 115 ${340 - 9 * i} 278 115 S460 ${-160 + 18 * i} 565 ${160 - i * 3}`}
                    stroke="currentColor"
                    strokeWidth=".65"
                  />
                ))}
      </svg>
      <span>
        <Icon size={48} strokeWidth={1.25} />
      </span>
    </div>
  )
}
function Preview({ project, onOpen }) {
  if (!project.image) return <Artwork project={project} />
  return (
    <button
      className="projectShot"
      aria-label={'Expand preview of ' + project.title}
      onClick={() => onOpen(project)}
    >
      <img
        src={asset(project.image)}
        alt={project.title + ' preview'}
        loading={project.badge ? 'eager' : 'lazy'}
      />
      <span>
        <Maximize2 size={16} />
      </span>
    </button>
  )
}
export function Projects({ projects }) {
  const [group, set] = useState('all')
  const [preview, select] = useState(null)
  const dialog = useRef()
  function show(project) {
    select(project)
    dialog.current.showModal()
  }
  const visible = projects.filter((p) => group === 'all' || p.category === group)
  const options = Object.entries({ all: 'All', ...domains }).filter(
    ([v]) => v === 'all' || projects.some((p) => p.category === v),
  )
  return (
    <>
      <div className="filters domainFilters" aria-label="Filter by domain" role="group">
        {options.map(([v, text]) => (
          <button key={v} aria-pressed={group === v} onClick={() => set(v)}>
            {text}
            <span>
              {v === 'all' ? projects.length : projects.filter((p) => p.category === v).length}
            </span>
          </button>
        ))}
      </div>
      <div className="grid portfolioGrid">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((p) => {
            const featured = p.badge === 'Core Project'
            return (
              <motion.article
                layout="position"
                key={projects.indexOf(p)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, ease: [0.2, 0.7, 0.3, 1] }}
                className={'card project' + (featured ? ' core' : '')}
              >
                <Preview project={p} onOpen={show} />
                <div className="projectBody">
                  <div className="row">
                    {p.badge && <small className="projectBadge">{p.badge}</small>}
                    <small>{domains[p.category]}</small>
                  </div>
                  <h2>{p.title}</h2>
                  <p>{p.description}</p>
                  <Tags items={p.tags} />
                  <div className="actions">
                    {p.links.map((l, i) => (
                      <a
                        key={i}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className={'button ' + (l.label === 'Live' ? 'light' : '')}
                      >
                        {l.label.startsWith('With ') && <Users size={15} />}
                        {l.label === 'Live' ? 'Live demo' : l.label} <ArrowUpRight size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </AnimatePresence>
      </div>
      {!visible.length && <p>No projects in this category.</p>}
      <dialog
        className="showcase"
        ref={dialog}
        aria-label="Project preview"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
        onClose={() => select(null)}
      >
        <button
          className="close button"
          aria-label="Close preview"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        {preview && <img src={asset(preview.image)} alt={preview.title + ' full preview'} />}
      </dialog>
    </>
  )
}

export function Articles({ posts, external }) {
  const [q, set] = useState('')
  const query = q.trim().toLowerCase()
  const results = posts.filter((p) =>
    [p.title, p.excerpt, ...p.tags].join(' ').toLowerCase().includes(query),
  )
  const outside = external.filter((p) => (p.title + ' LinkedIn').toLowerCase().includes(query))
  return (
    <>
      <label className="search">
        <Search size={18} />
        <input
          type="search"
          value={q}
          placeholder="Search articles or tags"
          aria-label="Search articles or tags"
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <div className="reading">
        {results.map((p) => (
          <Link key={p.slug} className="card panel lift localPost" href={'/blog/' + p.slug}>
            <div className="foot">
              <small>
                {dateLabel(p.date)} · {p.readTime}
              </small>
              <ArrowUpRight size={20} />
            </div>
            <h2>{p.title}</h2>
            <p>{p.excerpt}</p>
            <Tags items={p.tags} />
          </Link>
        ))}
        {outside.length > 0 && (
          <section>
            <div className="row publishedHeading">
              <h2>On LinkedIn</h2>
              <small>
                {outside.length} {outside.length === 1 ? 'article' : 'articles'}
              </small>
            </div>
            {outside.map((p, i) => (
              <a
                key={p.url + i}
                className="articleRow"
                href={p.url}
                target="_blank"
                rel="noreferrer"
              >
                <small>{String(external.indexOf(p) + 1).padStart(2, '0')}</small>
                <h3>{p.title}</h3>
                <span className="circle">
                  <ArrowUpRight size={18} />
                </span>
              </a>
            ))}
          </section>
        )}
        {!outside.length && !results.length && (
          <p role="status">
            {q ? 'No matching articles. Try another search.' : 'No articles published yet.'}
          </p>
        )}
      </div>
    </>
  )
}
