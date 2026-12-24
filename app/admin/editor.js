'use client'
import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ArrowLeft,
  Check,
  Download,
  Eye,
  LogOut,
  LockKeyhole,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { domains } from '../../lib/domains'
import Reader from '../../components/reader'
import { asset } from '../../lib/content'

const groups = {
  posts: [
    'Articles',
    'article',
    {
      title: '',
      slug: '',
      author: 'Om Sudhamsh',
      date: '',
      excerpt: '',
      tags: [],
      readTime: '',
      body: '',
      published: false,
    },
  ],
  externalArticles: ['LinkedIn articles', 'article link', { title: '', url: '' }],
  publications: ['Writing profiles', 'profile', { title: '', label: '', url: '' }],
  projects: [
    'Work',
    'project',
    { title: '', description: '', category: 'ai', image: '', badge: '', tags: [], links: [] },
  ],
  gallery: ['Gallery', 'photo', { title: '', image: '', alt: '' }],
  hero: ['Profile'],
  about: ['About'],
  education: ['Education'],
  experience: ['Experience', 'position', { title: '', org: '', url: '' }],
  certs: ['Credentials', 'certificate', { title: '', url: '' }],
  skills: ['Skills', 'skill group', { label: '', items: [] }],
  stats: ['Stats', 'statistic', { value: 0, label: '' }],
  draftr: ['Draftr'],
  profiles: ['Coding profiles', 'profile', { label: '', handle: '', url: '' }],
  socials: ['Social links', 'link', { label: '', url: '' }],
  contact: ['Contact'],
}
const names = {
  eyebrow: 'Section label',
  line: 'Description',
  cta: 'Button label',
  items: 'Skills',
  org: 'Organization',
  tags: 'Tags',
  readTime: 'Reading time',
  words: 'Rotating phrases',
  alt: 'Image description',
  slug: 'Article URL slug',
  url: 'URL',
  updates: 'Updates',
  mark: 'Number',
  resume: 'Résumé PDF',
  image: 'Image',
  photo: 'Portrait',
  body: 'Description',
  link: 'Verification URL',
}
const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 140)
function download(name, text) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 2000)
}
async function send(url, method = 'POST', body) {
  const file = body instanceof File
  const res = await fetch('/api/' + url, {
    method,
    headers: { 'x-portfolio': 'admin', 'content-type': file ? body.type : 'application/json' },
    body: file ? body : JSON.stringify(body),
  })
  const result = await res.json().catch(() => ({ error: 'Unexpected response. Check the server.' }))
  if (!res.ok) throw Error(result.error || 'Could not save changes.')
  return result
}
export function Login({ configured }) {
  const [error, set] = useState(''),
    [busy, wait] = useState(false)
  async function login(e) {
    e.preventDefault()
    wait(true)
    set('')
    try {
      await send('session', 'POST', { password: new FormData(e.currentTarget).get('password') })
      location.reload()
    } catch (e) {
      set(e.message)
      wait(false)
    }
  }
  return (
    <form className="card panel login editor" onSubmit={login}>
      <LockKeyhole />
      <h1>Portfolio Admin</h1>
      {configured ? (
        <>
          <label>
            Admin password
            <input type="password" name="password" autoComplete="current-password" required />
          </label>
          <button className="button light" disabled={busy}>
            Sign in
          </button>
        </>
      ) : (
        <p>
          Run <code>npm run setup</code> in your project folder or set <code>ADMIN_PASSWORD</code>{' '}
          to at least 16 characters on your host. Restart the server to enable sign-in.
        </p>
      )}
      {error && <p role="alert">{error}</p>}
    </form>
  )
}
function FileButton({ accept, label, read, disabled }) {
  return (
    <label className="button">
      <Upload size={15} />
      {label}
      <input
        type="file"
        disabled={disabled}
        accept={accept}
        onChange={(e) => {
          const f = e.target.files[0]
          if (f) read(f)
          e.target.value = ''
        }}
      />
    </label>
  )
}

function Fields({ obj, change, group, upload }) {
  return Object.keys(obj)
    .filter((k) => !['id', 'icon', 'highlight', 'published'].includes(k))
    .map((k) => {
      const v = obj[k],
        name = names[k] || k.charAt(0).toUpperCase() + k.slice(1)
      const set = (value) => change({ ...obj, [k]: value })
      if (k === 'milestone')
        return (
          <fieldset key={k}>
            <legend>Milestone</legend>
            <Fields obj={v} change={set} upload={upload} />
          </fieldset>
        )
      if (k === 'info' || k === 'links')
        return (
          <fieldset key={k}>
            <legend>{k === 'info' ? 'Profile details' : 'Project links'}</legend>
            {v.map((item, i) => (
              <div className="inline" key={i}>
                {k === 'info' ? (
                  <label>
                    {['Email', 'Location', 'Degree'][i]}
                    <input
                      value={item.text}
                      onChange={(e) =>
                        set(v.map((x, j) => (i === j ? { ...item, text: e.target.value } : x)))
                      }
                    />
                  </label>
                ) : (
                  <>
                    <Fields
                      obj={item}
                      change={(next) => set(v.map((x, j) => (i === j ? next : x)))}
                    />
                    <button
                      type="button"
                      aria-label="Remove link"
                      onClick={() => set(v.filter((_, j) => i !== j))}
                    >
                      <X size={20} />
                    </button>
                  </>
                )}
              </div>
            ))}
            {k === 'links' && (
              <button
                className="button"
                type="button"
                onClick={() => set([...v, { label: v.length ? 'Live' : 'GitHub', url: '' }])}
              >
                <Plus size={16} /> Add link
              </button>
            )}
          </fieldset>
        )
      if (k === 'badge')
        return (
          <label key={k}>
            Project highlight
            <select value={v} onChange={(e) => set(e.target.value)}>
              <option value="">None</option>
              <option>Core Project</option>
              <option>Latest</option>
            </select>
          </label>
        )
      if (k === 'category')
        return (
          <label key={k}>
            Category
            <select value={v} onChange={(e) => set(e.target.value)}>
              {Object.entries(domains).map(([key, name]) => (
                <option key={key} value={key}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        )
      if (Array.isArray(v)) {
        const sep = k === 'updates' ? '\n' : ','
        return (
          <label key={k}>
            {name} · {sep === ',' ? 'comma separated' : 'one per line'}
            <textarea
              rows="2"
              value={v.join(sep)}
              onChange={(e) => set(e.target.value.split(sep))}
            />
          </label>
        )
      }
      if (['photo', 'resume', 'image'].includes(k))
        return (
          <fieldset key={k}>
            <legend>{group === 'projects' ? 'Project preview (optional)' : name}</legend>
            {v && (
              <a href={asset(v)} target="_blank" rel="noreferrer">
                {k === 'resume' ? (
                  'View résumé'
                ) : (
                  <img className="thumb" src={asset(v)} alt="Current upload" />
                )}
              </a>
            )}
            <label>
              Path or URL
              <input value={v} onChange={(e) => set(e.target.value)} />
            </label>
            <FileButton
              label="Upload file"
              accept={k === 'resume' ? 'application/pdf' : 'image/jpeg,image/png,image/webp'}
              read={(f) => upload(f, set)}
            />
          </fieldset>
        )
      if (k === 'body' && group === 'posts')
        return (
          <label key={k}>
            Markdown body
            <textarea
              className="markdown"
              rows="16"
              value={v}
              onChange={(e) => set(e.target.value)}
              required
            />
          </label>
        )
      const optional = (k === 'url' && group === 'experience') || k === 'slug' || k === 'readTime'
      const props = { value: v, required: !optional, onChange: (e) => set(e.target.value) }
      return (
        <label key={k}>
          {name}
          {optional && (k === 'url' ? ' (optional)' : ' (automatic if blank)')}
          {['body', 'excerpt', 'description', 'line'].includes(k) ? (
            <textarea rows={3} {...props} />
          ) : (
            <input
              type={
                k === 'date'
                  ? 'date'
                  : k === 'value'
                    ? 'number'
                    : k === 'email'
                      ? 'email'
                      : k === 'url' || k === 'link'
                        ? 'url'
                        : 'text'
              }
              {...props}
            />
          )}
        </label>
      )
    })
}
function markdown(p) {
  return (
    '---\n' +
    ['title', 'date', 'excerpt', 'author', 'tags', 'slug', 'readTime']
      .map((k) => k + ': ' + p[k])
      .join('\n') +
    '\n---\n\n' +
    p.body
  )
}
function importMarkdown(text, old) {
  const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
  const body = text.slice(front?.[0].length || 0)
  const data = { ...old, body, title: body.match(/^# (.+)/m)?.[1] || old.title }
  for (const line of front?.[1].split(/\r?\n/) || []) {
    const index = line.indexOf(':'),
      key = line.slice(0, index),
      val = line.slice(index + 1).trim()
    if (['title', 'date', 'excerpt', 'author', 'slug', 'readTime'].includes(key)) data[key] = val
    if (key === 'tags') data.tags = val.split(',')
  }
  return data
}

export function Dashboard({ initial }) {
  const [state, update] = useState(initial),
    { data, revision } = state
  const [group, select] = useState('posts'),
    [query, search] = useState('')
  const [index, choose] = useState(null),
    [draft, edit] = useState(null),
    [preview, show] = useState(false)
  const [busy, wait] = useState(false),
    [message, tell] = useState(''),
    [error, warn] = useState('')
  const [title, singular, blank] = groups[group],
    list = data[group],
    article = group === 'posts'
  useEffect(() => {
    if (!draft) return
    const leave = (e) => {
      e.preventDefault()
      e.returnValue = true
    }
    window.addEventListener('beforeunload', leave)
    return () => window.removeEventListener('beforeunload', leave)
  }, [draft])
  function jump() {
    window.scrollTo({ top: 0 })
  }
  function switchGroup(key) {
    select(key)
    search('')
    edit(null)
    show(false)
    warn('')
    tell('')
    jump()
  }
  function open(i) {
    const item = blank ? (i === -1 ? { ...blank } : list[i]) : list
    if (article && i === -1) item.date = new Date().toISOString().slice(0, 10)
    choose(i)
    edit(
      group === 'projects'
        ? { ...blank, ...item }
        : group === 'experience'
          ? { url: '', ...item }
          : item,
    )
    show(false)
    warn('')
    tell('')
    jump()
  }
  async function run(fn) {
    if (busy) return
    wait(true)
    warn('')
    tell('')
    try {
      await fn()
    } catch (err) {
      warn(err.message)
    } finally {
      wait(false)
    }
  }
  async function save(next, status) {
    await run(async () => {
      const fresh = await send('content', 'PUT', { revision, data: next })
      update(fresh)
      edit(null)
      show(false)
      tell(status)
      search('')
      jump()
    })
  }
  function submit(e) {
    e.preventDefault()
    const next = { ...draft }
    for (const k of ['items', 'words', 'tags', 'updates']) {
      if (next[k]) next[k] = next[k].map((s) => s.trim()).filter(Boolean)
    }
    if (article) {
      next.slug = next.slug.trim() || slugify(next.title)
      next.readTime =
        next.readTime.trim() ||
        Math.max(1, Math.ceil(next.body.trim().split(/\s+/).length / 220)) + ' min read'
      next.published = e.nativeEvent.submitter?.value === 'publish'
    }
    if (group === 'skills' && !next.id) next.id = crypto.randomUUID()
    const saved = blank
      ? index === -1
        ? [...list, next]
        : list.map((x, i) => (index === i ? next : x))
      : next
    save(
      { ...data, [group]: saved },
      article
        ? next.published
          ? 'Article published.'
          : 'Draft saved. Only you can see it.'
        : 'Changes saved.',
    )
  }
  function remove(i) {
    if (
      confirm('Delete “' + (list[i].title || list[i].label) + '”? This removes it from the site.')
    )
      save({ ...data, [group]: list.filter((_, j) => i !== j) }, 'Deleted.')
  }
  function move(i, by) {
    const copy = [...list]
    copy.splice(i + by, 0, ...copy.splice(i, 1))
    save({ ...data, [group]: copy }, 'Order updated.')
  }
  function upload(f, set) {
    run(async () => {
      if (f.size > 12000000) throw Error('Use a file under 12 MB.')
      const result = await send('media', 'POST', f)
      set(result.url)
    })
  }
  async function restore(file) {
    try {
      const parsed = JSON.parse(await file.text())
      if (!parsed.hero || !parsed.projects) throw Error('Choose a portfolio JSON backup.')
      if (
        confirm(
          'Replace current portfolio sections with this backup? Export a copy first to keep your previous version.',
        )
      )
        save({ ...data, ...parsed }, 'Backup restored.')
    } catch (e) {
      warn(e.message)
    }
  }
  const feedback = (
    <>
      {error && <p role="alert">{error}</p>}
      {message && (
        <p role="status">
          <Check size={16} /> {message}
        </p>
      )}
    </>
  )
  if (draft)
    return (
      <form className="editor editForm" onSubmit={submit}>
        <button
          type="button"
          className="back"
          onClick={() => {
            if (confirm('Discard unsaved changes?')) switchGroup(group)
          }}
        >
          <ArrowLeft size={16} /> Cancel
        </button>
        <div className="editTitle">
          <h1>
            {index === -1 ? 'New' : 'Edit'} {singular || title}
          </h1>
          {article && (
            <button type="button" className="button" onClick={() => show(!preview)}>
              {preview ? <Pencil size={15} /> : <Eye size={15} />}
              {preview ? 'Edit' : 'Preview'}
            </button>
          )}
        </div>
        {article && !preview && (
          <div className="actions">
            <FileButton
              accept=".md,.markdown"
              label="Import Markdown"
              read={(f) => run(async () => edit(importMarkdown(await f.text(), draft)))}
            />
            <button
              className="button"
              type="button"
              onClick={() => download((draft.slug || 'article') + '.md', markdown(draft))}
            >
              <Download size={15} />
              Export Markdown
            </button>
          </div>
        )}
        <fieldset className="inputs" disabled={busy} hidden={preview}>
          <Fields group={group} obj={draft} change={edit} upload={upload} />
        </fieldset>
        {preview && (
          <section className="reader">
            <h1>{draft.title}</h1>
            <p>{draft.excerpt}</p>
            <Reader body={draft.body} />
          </section>
        )}
        <div className="saveBar">
          {feedback}
          {preview ? (
            <button
              className="button light"
              type="button"
              onClick={() => {
                show(false)
                jump()
              }}
            >
              Back to editor
            </button>
          ) : (
            <div className="actions">
              {article && (
                <button className="button" disabled={busy} value="draft">
                  {draft.published ? 'Move to draft' : 'Save draft'}
                </button>
              )}
              <button className="button light" disabled={busy} value="publish">
                <Check size={16} />
                {article ? 'Publish' : 'Save changes'}
              </button>
            </div>
          )}
        </div>
      </form>
    )
  const rows = (blank ? list : [list])
    .map((item, i) => ({ item, i }))
    .filter(({ item }) => JSON.stringify(item).toLowerCase().includes(query.toLowerCase()))
  return (
    <section className="editor">
      <div className="editTitle">
        <h1>Portfolio Admin</h1>
        <button
          className="button"
          disabled={busy}
          onClick={() =>
            run(async () => {
              await send('session', 'DELETE')
              location.reload()
            })
          }
        >
          <LogOut size={16} /> Sign out
        </button>
      </div>
      <div className="dashboard">
        <aside>
          {Object.entries(groups).map(([key, [name]]) => (
            <button
              disabled={busy}
              key={key}
              aria-pressed={group === key}
              onClick={() => switchGroup(key)}
            >
              {name}
              {Array.isArray(data[key]) && <span>{data[key].length}</span>}
            </button>
          ))}
        </aside>
        <select
          className="mobileGroup"
          aria-label="Manage section"
          value={group}
          disabled={busy}
          onChange={(e) => switchGroup(e.target.value)}
        >
          {Object.entries(groups).map(([key, [name]]) => (
            <option key={key} value={key}>
              {name}
            </option>
          ))}
        </select>
        <div className="manage">
          <div className="editTitle">
            <h2>{title}</h2>
            {blank && (
              <button className="button light" disabled={busy} onClick={() => open(-1)}>
                <Plus size={17} /> New {singular}
              </button>
            )}
          </div>
          {blank && (
            <label className="search">
              <Search size={17} />
              <input
                type="search"
                value={query}
                placeholder={'Search ' + title.toLowerCase()}
                onChange={(e) => search(e.target.value)}
              />
            </label>
          )}
          {feedback}
          {!rows.length && <p>{query ? 'No matches found.' : 'No entries yet.'}</p>}
          {rows.map(({ item, i }) => (
            <div key={i} className="adminRow">
              {item.image && <img src={asset(item.image)} alt="" className="thumb" />}
              <div>
                {article && (
                  <small>
                    {item.published ? 'Published' : 'Draft'} · {item.date}
                  </small>
                )}
                <h3>{item.title || item.label || item.email || item.eyebrow || title}</h3>
                {article && item.published && (
                  <a target="_blank" rel="noreferrer" href={'/blog/' + item.slug}>
                    View article <ArrowUpRight size={14} />
                  </a>
                )}
                {!article && (
                  <p>
                    {item.handle ||
                      item.org ||
                      item.description ||
                      item.url ||
                      item.line ||
                      item.items?.join(', ') ||
                      item.value}
                  </p>
                )}
              </div>
              <div className="actions">
                {blank && !article && list.length > 1 && (
                  <>
                    <button
                      title="Move up"
                      aria-label="Move up"
                      disabled={busy || i === 0}
                      onClick={() => move(i, -1)}
                    >
                      <ArrowUp size={17} />
                    </button>
                    <button
                      title="Move down"
                      aria-label="Move down"
                      disabled={busy || i === list.length - 1}
                      onClick={() => move(i, 1)}
                    >
                      <ArrowDown size={17} />
                    </button>
                  </>
                )}
                <button className="button" disabled={busy} onClick={() => open(i)}>
                  <Pencil size={14} /> Edit
                </button>
                {blank && (
                  <button
                    className="button delete"
                    aria-label="Delete"
                    title="Delete"
                    disabled={busy}
                    onClick={() => remove(i)}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          ))}
          <div className="backup">
            <h3>Content backup</h3>
            <p>
              The JSON includes drafts and file links. Back up the SQLite database separately to
              keep uploaded files.
            </p>
            <div className="actions">
              <button
                className="button"
                onClick={() => download('portfolio.json', JSON.stringify(data, null, 2))}
              >
                <Download size={16} /> Export JSON
              </button>
              <FileButton accept=".json" label="Import JSON" read={restore} disabled={busy} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
