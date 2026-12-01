begin;

create table public.universe_members (
  user_id uuid primary key references auth.users on delete cascade,
  display_name text not null
);

create table public.universe_profile (
  id integer primary key check (id = 1),
  name text not null,
  birth_date date not null,
  together_since date not null,
  nicknames text[] not null,
  partner_nickname text not null,
  note text not null
);

create table public.universe_entries (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('memory', 'journal', 'letter', 'plan', 'milestone')),
  title text not null check (char_length(title) between 1 and 100),
  body text not null check (char_length(body) between 1 and 5000),
  day date,
  created_at timestamptz not null default now(),
  author_id uuid references auth.users on delete set null
);

alter table public.universe_members enable row level security;
alter table public.universe_profile enable row level security;
alter table public.universe_entries enable row level security;

revoke all on public.universe_members, public.universe_profile, public.universe_entries from anon, authenticated;
grant select on public.universe_members, public.universe_profile, public.universe_entries to authenticated;
grant insert (kind, title, body, day, author_id) on public.universe_entries to authenticated;

create policy "Members read own membership"
  on public.universe_members for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Members read profile"
  on public.universe_profile for select to authenticated
  using (exists (select 1 from public.universe_members where user_id = (select auth.uid())));

create policy "Members read archive"
  on public.universe_entries for select to authenticated
  using (exists (select 1 from public.universe_members where user_id = (select auth.uid())));

create policy "Members add their own archive entries"
  on public.universe_entries for insert to authenticated
  with check (
    author_id = (select auth.uid())
    and exists (select 1 from public.universe_members where user_id = (select auth.uid()))
  );

commit;
