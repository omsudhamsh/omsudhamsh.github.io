import seed from '../data/portfolio.json' with { type: 'json' }
import { schema } from './content'
import { supabase } from './supabase'

async function ensurePortfolio() {
  const { data: current, error } = await supabase
    .from('portfolio')
    .select('id, revision, data')
    .eq('id', 1)
    .maybeSingle()

  if (error) throw error
  if (!current) {
    const data = schema.parse(seed)
    const { error: insertError } = await supabase
      .from('portfolio')
      .insert({ id: 1, revision: 1, data })
    if (insertError) throw insertError
    return { revision: 1, data }
  }

  return { revision: current.revision, data: schema.parse(current.data) }
}

export async function snapshot() {
  return ensurePortfolio()
}

export async function published() {
  const { data, revision } = await snapshot()
  return {
    revision,
    ...data,
    posts: data.posts.filter((post) => post.published).sort((a, b) => b.date.localeCompare(a.date)),
  }
}

export async function saveContent(revision, data) {
  const { data: current, error: readError } = await supabase
    .from('portfolio')
    .select('revision')
    .eq('id', 1)
    .single()
  if (readError) throw readError
  if (current.revision !== revision) return null

  const { error: updateError } = await supabase
    .from('portfolio')
    .update({ revision: revision + 1, data })
    .eq('id', 1)
  if (updateError) throw updateError

  const { data: updated, error: verifyError } = await supabase
    .from('portfolio')
    .select('revision, data')
    .eq('id', 1)
    .single()
  if (verifyError) throw verifyError
  return updated
}

export async function findSession(id) {
  const { data, error } = await supabase
    .from('sessions')
    .select('id')
    .eq('id', id)
    .gt('expires', Date.now())
    .maybeSingle()
  if (error) throw error
  return data
}

export async function removeSession(id) {
  const { error } = await supabase.from('sessions').delete().eq('id', id)
  if (error) throw error
}

export async function clearExpiredSessions() {
  const { error } = await supabase.from('sessions').delete().lte('expires', Date.now())
  if (error) throw error
}

export async function addSession(id, expires) {
  const { error } = await supabase.from('sessions').insert({ id, expires })
  if (error) throw error
}

export async function recentAttemptCount() {
  const { count, error } = await supabase
    .from('login_attempts')
    .select('*', { count: 'exact', head: true })
    .gte('time', Date.now() - 300000)
  if (error) throw error
  return count || 0
}

export async function clearOldAttempts() {
  const { error } = await supabase.from('login_attempts').delete().lt('time', Date.now() - 300000)
  if (error) throw error
}

export async function addAttempt(time) {
  const { error } = await supabase.from('login_attempts').insert({ time })
  if (error) throw error
}
