// Integration checks use an isolated database and an unpredictable password.
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { setTimeout as delay } from 'node:timers/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'
const dir = mkdtempSync(join(tmpdir(), 'portfolio-test-'))
const password = randomBytes(24).toString('hex')
const seed = JSON.parse(readFileSync('data/portfolio.json', 'utf8'))
const port = process.env.TEST_PORT || 3328
const base = 'http://127.0.0.1:' + port
let server
async function start() {
  server = spawn(
    process.execPath,
    ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '-p', String(port)],
    { env: { ...process.env, DATA_DIR: dir, ADMIN_PASSWORD: password }, stdio: 'inherit' },
  )
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) throw Error('Server failed to start')
    await delay(150)
    if (
      await fetch(base)
        .then((r) => r.ok)
        .catch(() => false)
    )
      return
  }
  throw Error('Server failed to become ready')
}
async function stop() {
  if (server && server.exitCode === null && server.signalCode === null) {
    const closed = once(server, 'exit')
    server.kill()
    await closed
  }
}
let cookie = ''
const request = (url, method, body) =>
  fetch(base + url, {
    method,
    headers: { 'content-type': 'application/json', 'x-portfolio': 'admin', cookie, origin: base },
    body: JSON.stringify(body),
  })
const put = (revision, data) => request('/api/content', 'PUT', { revision, data })
try {
  await start()
  const work = await (await fetch(base + '/work')).text()
  for (const project of seed.projects) {
    assert.ok(work.includes(project.links[0].url))
    if (project.image && project.image.startsWith('/assets/')) {
      const r = await fetch(base + project.image)
      assert.equal(r.status, 200)
      assert.match(r.headers.get('content-type'), /^image/)
      await r.arrayBuffer()
    }
  }
  const blog = await (await fetch(base + '/blog')).text()
  for (const item of [...seed.publications, ...seed.externalArticles])
    assert.ok(blog.includes(item.url))
  const contact = await (await fetch(base + '/contact')).text()
  assert.ok(contact.includes('mailto:' + seed.contact.email))
  for (const p of seed.posts) {
    const r = await fetch(base + '/blog/?post=' + encodeURIComponent(p.slug))
    assert.equal(r.status, 200)
    assert.equal(new URL(r.url).pathname, '/blog/' + p.slug)
    assert.ok((await r.text()).includes(p.title))
  }
  assert.equal((await put(1, seed)).status, 401)
  const login = await request('/api/session', 'POST', { password })
  assert.equal(login.status, 200)
  cookie = login.headers.get('set-cookie').split(';')[0]
  const post = { ...seed.posts[0], title: 'Private test', slug: 'test-only', published: false }
  const next = { ...seed, posts: [...seed.posts, post] }
  assert.equal((await put(1, next)).status, 200)
  assert.equal((await put(1, seed)).status, 409)
  assert.equal((await fetch(base + '/blog/test-only')).status, 404)
  assert.ok(!(await (await fetch(base + '/blog')).text()).includes('Private test'))
  post.published = true
  assert.equal((await put(2, next)).status, 200)
  await stop()
  await start()
  assert.equal((await fetch(base + '/blog/test-only')).status, 200)
  assert.equal((await put(3, seed)).status, 200)
  assert.equal((await fetch(base + '/blog/test-only')).status, 404)
  assert.equal((await request('/api/session', 'DELETE')).status, 200)
  assert.equal((await put(4, seed)).status, 401)
  console.log(
    'Article routes, sign-in, draft isolation, conflicts, publishing, restart persistence, deletion and sign-out passed.',
  )
} finally {
  await stop()
  rmSync(dir, { recursive: true, force: true })
}
