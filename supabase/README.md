# Set up Our Universe

1. Run `schema.sql` in the Supabase SQL Editor.
2. Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` on the Vercel project, or in `.env.local` for development.
3. Run the private profile and timeline seed separately in the SQL Editor. Keep it outside Git. You can also fill the profile row in the Table Editor.
4. Open `/universe` and check that the profile and archive sections load without signing in.

Sign-in is currently disabled so the archive is readable by anyone with the URL. The `universe_members` table and insert policies are still in place for when member-only editing is re-enabled.
