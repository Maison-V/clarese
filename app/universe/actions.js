'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { cookieName, currentSession, membership, sections, supabase } from '../../lib/universe'

const field = (form, key) => String(form.get(key) ?? '').trim()

export async function signIn(form) {
  const email = field(form, 'email')
  const password = String(form.get('password') ?? '')
  if (!email || !password || email.length > 254 || password.length > 1024) redirect('/universe?status=denied')
  const auth = await supabase('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } })
  if (!auth.ok) redirect('/universe?status=' + (auth.status >= 500 ? 'unavailable' : 'denied'))
  const token = auth.data.access_token
  const access = await membership(token)
  if (!access.member) redirect('/universe?status=' + (access.unavailable ? 'unavailable' : 'denied'))

  const cookieStore = await cookies()
  cookieStore.set(cookieName, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/universe',
    maxAge: Math.min(auth.data.expires_in, 3600),
  })
  redirect('/universe')
}

export async function signOut() {
  const cookieStore = await cookies()
  cookieStore.set(cookieName, '', { path: '/universe', maxAge: 0 })
  redirect('/universe')
}

export async function saveEntry(form) {
  const { token, user, member } = await currentSession()
  if (!member) redirect('/universe?status=denied')
  const kind = field(form, 'kind')
  const title = field(form, 'title')
  const body = field(form, 'body')
  const day = field(form, 'day')
  if (!Object.hasOwn(sections, kind) || !title || !body || title.length > 100 || body.length > 5000 ||
      (day && !/^\d{4}-\d{2}-\d{2}$/.test(day))) redirect('/universe?status=invalid#add')
  const result = await supabase('/rest/v1/universe_entries', {
    method: 'POST', token, body: { kind, title, body, day: day || null, author_id: user.id },
  })
  if (!result.ok) redirect('/universe?status=save-error#add')
  redirect('/universe?status=saved#add')
}
