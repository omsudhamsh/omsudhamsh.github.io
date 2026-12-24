import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import seed from '../data/portfolio.json'
import { schema } from './content'

import { upgrade } from './upgrade'

function initialize(sql) {
  sql.exec('BEGIN IMMEDIATE')
  try {
    if (sql.prepare('PRAGMA user_version').get().user_version < 2) {
      const current = sql.prepare('SELECT data FROM portfolio WHERE id=1').get()
      if (current) {
        const updated = schema.parse(upgrade(JSON.parse(current.data), seed))
        sql.exec('CREATE TABLE IF NOT EXISTS before_v2 AS SELECT * FROM portfolio')
        sql
          .prepare('UPDATE portfolio SET data=?,revision=revision+1 WHERE id=1')
          .run(JSON.stringify(updated))
      } else {
        sql.prepare('INSERT INTO portfolio VALUES(1,1,?)').run(JSON.stringify(schema.parse(seed)))
      }
      sql.exec('PRAGMA user_version=2')
    }
    sql.exec('COMMIT')
  } catch (error) {
    sql.exec('ROLLBACK')
    sql.close()
    throw error
  }
}
let connection
export function db() {
  if (connection) return connection
  const dir = process.env.DATA_DIR || path.join(process.cwd(), '.runtime')
  mkdirSync(dir, { recursive: true, mode: 0o700 })
  const sql = new DatabaseSync(path.join(dir, 'portfolio.sqlite'))
  sql.exec(`
    PRAGMA busy_timeout=5000;
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS portfolio (id INTEGER PRIMARY KEY, revision INTEGER, data TEXT);
    CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, mime TEXT, data BLOB);
    CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, expires INTEGER);
    CREATE TABLE IF NOT EXISTS attempts (time INTEGER);
  `)
  initialize(sql)
  connection = sql
  return sql
}
export function snapshot() {
  const r = db().prepare('SELECT * FROM portfolio WHERE id=1').get()
  return { revision: r.revision, data: JSON.parse(r.data) }
}
export function published() {
  const { data } = snapshot()
  data.posts = data.posts.filter((p) => p.published).sort((a, b) => b.date.localeCompare(a.date))
  return data
}
