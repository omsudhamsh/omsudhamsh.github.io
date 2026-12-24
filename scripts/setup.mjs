import { randomBytes } from 'node:crypto'
import { writeFileSync } from 'node:fs'
const password = randomBytes(24).toString('base64url')
try {
  writeFileSync('.env.local', 'ADMIN_PASSWORD=' + password + '\n', { flag: 'wx', mode: 0o600 })
  console.log(
    'Your private /admin password is saved in .env.local. Keep it out of source control.\n' +
      password,
  )
} catch (e) {
  if (e.code !== 'EEXIST') throw e
  console.log('Existing .env.local kept. Set ADMIN_PASSWORD in that file and restart the server.')
}
