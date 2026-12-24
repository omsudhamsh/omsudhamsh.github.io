// Safe integration smoke tests for the Supabase-backed application.
// These checks do not modify portfolio content.
import { readFileSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { setTimeout as delay } from 'node:timers/promises'
import assert from 'node:assert/strict'

const seed = JSON.parse(readFileSync('data/portfolio.json', 'utf8'))
const envFile = readFileSync('.env.local', 'utf8')
const password = envFile.match(/^ADMIN_PASSWORD=(.*)$/m)?.[1]
const port = process.env.TEST_PORT || 3328
const base = 'http://127.0.0.1:' + port
let server

async function start() {
  server = spawn(
    process.execPath,
    ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '-p', String(port)],
    { env: { ...process.env }, stdio: 'inherit' },
  )
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) throw Error('Server failed to start')
    await delay(150)
    if (await fetch(base).then((r) => r.ok).catch(() => false)) return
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
    body: body === undefined ? undefined : JSON.stringify(body),
  })

try {
  assert.ok(password, 'ADMIN_PASSWORD is required for integration tests')
  await start()

  const work = await (await fetch(base + '/work')).text()
  for (const project of seed.projects) assert.ok(work.includes(project.title))

  const blog = await (await fetch(base + '/blog')).text()
  for (const item of [...seed.publications, ...seed.externalArticles]) assert.ok(blog.includes(item.url))

  const contact = await (await fetch(base + '/contact')).text()
  assert.ok(contact.includes('mailto:' + seed.contact.email))

  for (const post of seed.posts) {
    const response = await fetch(base + '/blog/' + post.slug)
    assert.equal(response.status, 200)
    assert.ok((await response.text()).includes(post.title))
  }

  assert.equal((await request('/api/content', 'PUT', { revision: 1, data: seed })).status, 401)
  const login = await request('/api/session', 'POST', { password })
  assert.equal(login.status, 200)
  cookie = login.headers.get('set-cookie')?.split(';')[0] || ''
  assert.ok(cookie)
  assert.equal((await fetch(base + '/admin')).status, 200)
  assert.equal((await request('/api/session', 'DELETE')).status, 200)
  assert.equal((await request('/api/content', 'PUT', { revision: 1, data: seed })).status, 401)

  console.log('Supabase routes, published content, article pages, sign-in, admin gating and sign-out passed.')
} finally {
  await stop()
}
