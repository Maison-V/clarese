import Link from 'next/link'
import Starfield from '@/components/Starfield'
import { ageInSouthAfrica, currentSession, sections, supabase } from '../../lib/universe'
import { saveEntry, signIn, signOut } from './actions'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Our Universe · Clarese', robots: { index: false, follow: false } }

const formatDate = (value) => new Intl.DateTimeFormat('en-ZA', {
  dateStyle: 'long', timeZone: 'Africa/Johannesburg',
}).format(new Date(value))

const messages = {
  denied: 'Sign-in failed. Check that you are using one of the two authorised accounts.',
  unavailable: 'Sign-in is temporarily unavailable.',
  invalid: 'Choose a section and enter a valid title, date and note.',
  'save-error': 'The entry could not be saved. Check the date and try again.',
  saved: 'Entry saved.',
}

export default async function Universe({ searchParams }) {
  const { status } = await searchParams
  const { token, member, unavailable } = await currentSession()
  const notice = unavailable ? messages.unavailable : Object.hasOwn(messages, status) ? messages[status] : null
  if (!member) return (
    <main className="relative isolate grid min-h-svh place-items-center overflow-hidden p-6">
      <Starfield />
      <div className="aura pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />
      <div className="glass relative w-full max-w-md rounded-2xl p-7 sm:p-9">
        <Link className="font-medium text-lime-core hover:underline" href="/">Clarese</Link>
        <h1 className="font-display mb-3 mt-5 text-5xl">Our Universe</h1>
        <p>Sign in to open your private space.</p>
        {notice && <p className="my-3 text-sm text-lime-core" role="status">{notice}</p>}
        <form className="mt-5 grid gap-4" action={signIn}>
          <label className="grid gap-2 text-sm">Email<input className="rounded-lg border border-white/20 bg-void/75 px-3 py-2.5 text-base text-mist focus-visible:outline-2 focus-visible:outline-lime-core" name="email" type="email" autoComplete="username" maxLength={254} required /></label>
          <label className="grid gap-2 text-sm">Password<input className="rounded-lg border border-white/20 bg-void/75 px-3 py-2.5 text-base text-mist focus-visible:outline-2 focus-visible:outline-lime-core" name="password" type="password" autoComplete="current-password" maxLength={1024} required /></label>
          <button className="bg-accent text-void w-fit rounded-full px-5 py-2.5 font-semibold hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-core" type="submit">Sign in</button>
        </form>
      </div>
    </main>
  )

  const [profileResult, entriesResult] = await Promise.all([
    supabase('/rest/v1/universe_profile?select=*&id=eq.1', { token }),
    supabase('/rest/v1/universe_entries?select=id,kind,title,body,day,created_at&order=day.desc.nullslast,created_at.desc', { token }),
  ])
  const profile = profileResult.data?.[0]
  const entries = entriesResult.ok ? entriesResult.data : []
  return (
    <main className="relative mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-8">
      <header className="flex items-center justify-between gap-4">
        <Link className="font-medium text-lime-core hover:underline" href="/">Clarese</Link>
        <form action={signOut}><button className="rounded-full border border-white/25 px-4 py-2 text-sm font-medium text-white hover:border-lime-core" type="submit">Sign out</button></form>
      </header>
      <div className="pb-8 pt-16 sm:pt-24">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[.14em] text-lime-core">Welcome, {member.display_name}</p>
        <h1 className="font-display mb-4 text-6xl tracking-tight sm:text-8xl">Our <em className="text-accent">Universe.</em></h1>
        {profile && <p>Together since <time dateTime={profile.together_since}>{formatDate(profile.together_since)}</time></p>}
      </div>
      {(!profileResult.ok || !entriesResult.ok) && <p className="my-3 text-sm text-lime-core" role="status">Part of the archive could not be loaded. Refresh to try again.</p>}
      <nav className="mb-5 flex flex-wrap gap-3 text-sm [&_a]:rounded-full [&_a]:border [&_a]:border-white/15 [&_a]:px-4 [&_a]:py-2 [&_a:hover]:border-lime-core" aria-label="Archive sections">
        <a href="#profile">Clarese</a>
        {Object.entries(sections).map(([key, name]) => <a key={key} href={'#' + key}>{name}</a>)}
        <a href="#add">Add an entry</a>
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
      <section className="glass scroll-mt-6 rounded-2xl p-6 sm:p-8" id="add">
        <h2 className="font-display mb-3 text-3xl">Add an entry</h2>
        {notice && <p className="my-3 text-sm text-lime-core" role="status">{notice}</p>}
        <form className="mt-4 grid max-w-2xl gap-4 sm:grid-cols-2" action={saveEntry}>
          <label className="grid gap-2 text-sm">Section<select className="rounded-lg border border-white/20 bg-void/75 px-3 py-2.5 text-base text-mist focus-visible:outline-2 focus-visible:outline-lime-core" name="kind">{Object.entries(sections).map(([key, name]) => <option value={key} key={key}>{name}</option>)}</select></label>
          <label className="grid gap-2 text-sm">Date (optional)<input className="rounded-lg border border-white/20 bg-void/75 px-3 py-2.5 text-base text-mist focus-visible:outline-2 focus-visible:outline-lime-core" name="day" type="date" /></label>
          <label className="grid gap-2 text-sm sm:col-span-2">Title<input className="rounded-lg border border-white/20 bg-void/75 px-3 py-2.5 text-base text-mist focus-visible:outline-2 focus-visible:outline-lime-core" name="title" maxLength={100} required /></label>
          <label className="grid gap-2 text-sm sm:col-span-2">Note<textarea className="rounded-lg border border-white/20 bg-void/75 px-3 py-2.5 text-base text-mist focus-visible:outline-2 focus-visible:outline-lime-core" name="body" rows={4} maxLength={5000} required /></label>
          <button className="bg-accent text-void w-fit rounded-full px-5 py-2.5 font-semibold hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-core" type="submit">Save entry</button>
        </form>
      </section>
    </main>
  )
}
