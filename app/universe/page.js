import Link from 'next/link'
import { ageInSouthAfrica, sections, supabase } from '../../lib/universe'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Our Universe · Clarese', robots: { index: false, follow: false } }

const formatDate = (value) => new Intl.DateTimeFormat('en-ZA', {
  dateStyle: 'long', timeZone: 'Africa/Johannesburg',
}).format(new Date(value))

export default async function Universe() {
  const [profileResult, entriesResult] = await Promise.all([
    supabase('/rest/v1/universe_profile?select=*&id=eq.1'),
    supabase('/rest/v1/universe_entries?select=id,kind,title,body,day,created_at&order=day.desc.nullslast,created_at.desc'),
  ])
  const profile = profileResult.data?.[0]
  const entries = entriesResult.ok ? entriesResult.data : []
  return (
    <main className="relative mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-8">
      <header className="flex items-center justify-between gap-4">
        <Link className="font-medium text-lime-core hover:underline" href="/">Clarese</Link>
      </header>
      <div className="pb-8 pt-16 sm:pt-24">
        <h1 className="font-display mb-4 text-6xl tracking-tight sm:text-8xl">Our <em className="text-accent">Universe.</em></h1>
        {profile && <p>Together since <time dateTime={profile.together_since}>{formatDate(profile.together_since)}</time></p>}
      </div>
      {(!profileResult.ok || !entriesResult.ok) && <p className="my-3 text-sm text-lime-core" role="status">Part of the archive could not be loaded. Refresh to try again.</p>}
      <nav className="mb-5 flex flex-wrap gap-3 text-sm [&_a]:rounded-full [&_a]:border [&_a]:border-white/15 [&_a]:px-4 [&_a]:py-2 [&_a:hover]:border-lime-core" aria-label="Archive sections">
        <a href="#profile">Clarese</a>
        {Object.entries(sections).map(([key, name]) => <a key={key} href={'#' + key}>{name}</a>)}
      </nav>
      <section className="glass scroll-mt-6 rounded-2xl p-6 sm:p-8" id="profile">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[.14em] text-lime-core">Her profile</p>
        {profile ? <>
          <h2 className="font-display mb-3 text-3xl">{profile.name}</h2>
          <p>{profile.note}</p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [&_dt]:text-sm [&_dt]:text-white/60">
            <div><dt>Birthday</dt><dd> {formatDate(profile.birth_date).replace(/\s+\d{4}$/, '')}</dd></div>
            <div><dt>Age</dt><dd>{ageInSouthAfrica(profile.birth_date)}</dd></div>
            <div><dt>Nicknames</dt><dd>{profile.nicknames.join(' · ')}</dd></div>
            <div><dt>Her name for him</dt><dd>{profile.partner_nickname}</dd></div>
          </dl>
        </> : <p>Add the private profile to see it here.</p>}
      </section>
      <div className="my-4 grid gap-4 sm:grid-cols-2">
        {Object.entries(sections).map(([key, name]) => {
          const group = entries.filter(entry => entry.kind === key)
          return <section className="glass scroll-mt-6 rounded-2xl p-6 sm:p-8" id={key} key={key}>
            <h2 className="font-display mb-3 text-3xl">{name}</h2>
            {entriesResult.ok && (group.length ? group.map(entry => <article className="mt-4 border-t border-white/10 pt-4" key={entry.id}>
              {(entry.day || entry.created_at) && <time className="text-sm text-white/60" dateTime={entry.day || entry.created_at}>{formatDate(entry.day || entry.created_at)}</time>}
              <h3 className="text-lg font-semibold">{entry.title}</h3><p className="mt-2 whitespace-pre-wrap break-words leading-relaxed text-white/70">{entry.body}</p>
            </article>) : <p>Nothing here yet.</p>)}
          </section>
        })}
      </div>
    </main>
  )
}
