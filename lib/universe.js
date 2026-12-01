import { cookies } from 'next/headers'

export const sections = {
  memory: 'Memories',
  journal: 'Our journal',
  letter: 'Open when…',
  plan: 'Future plans',
  milestone: 'Milestones',
}

export const cookieName = 'clarese-universe-session'

export async function supabase(path, { token, method = 'GET', body } = {}) {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) return { ok: false, status: 503 }

  try {
    const response = await fetch(new URL(path, url), {
      method,
      headers: {
        apikey: key,
        ...(token && { Authorization: 'Bearer ' + token }),
        ...(body && { 'Content-Type': 'application/json' }),
      },
      body: body && JSON.stringify(body),
      cache: 'no-store',
    })
    return {
      ok: response.ok,
      status: response.status,
      data: response.headers.get('content-type')?.includes('json') ? await response.json() : null,
    }
  } catch {
    return { ok: false, status: 503 }
  }
}

export async function membership(token) {
  const user = await supabase('/auth/v1/user', { token })
  if (!user.ok) return { unavailable: user.status >= 500 }
  const member = await supabase('/rest/v1/universe_members?select=display_name&user_id=eq.' + encodeURIComponent(user.data.id), { token })
  return { user: user.data, member: member.data?.[0], unavailable: !member.ok }
}

export async function currentSession() {
  const token = (await cookies()).get(cookieName)?.value
  return token ? { token, ...await membership(token) } : {}
}

export function ageInSouthAfrica(birthDate, now = new Date()) {
  const dateFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Johannesburg', year: 'numeric', month: '2-digit', day: '2-digit',
  })
  const today = Object.fromEntries(dateFormat.formatToParts(now).map(({ type, value }) => [type, value]))
  const [year, month, day] = birthDate.split('-')
  return Number(today.year) - Number(year) - Number(today.month + today.day < month + day)
}
