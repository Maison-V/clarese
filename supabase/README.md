# Set up Our Universe

1. Run `schema.sql` in the Supabase SQL Editor.
2. Create and confirm two email/password users under Authentication → Users. Use their Auth user IDs to grant app access.

   ```sql
   insert into public.universe_members (user_id, display_name)
   values ('FIRST-AUTH-USER-UUID', 'First member'),
          ('SECOND-AUTH-USER-UUID', 'Second member');
   ```

3. Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` on the Vercel project, or in `.env.local` for development.
4. Run the private profile and timeline seed separately in the SQL Editor. Keep it outside Git. You can also fill the profile row in the Table Editor.
5. Open `/universe` while signed out, then sign in as each member. Verify both members can read the profile and add a journal entry. A signed-in user outside the membership table should see the sign-in screen. Sessions expire within an hour.
