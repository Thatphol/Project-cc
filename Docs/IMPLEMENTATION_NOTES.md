# InviteCard Implementation Notes

## Completed Scope

- Phase 0: Next.js app scaffold, Tailwind CSS, Vercel config, Supabase schema file.
- Phase 1: Login, register, forgot password UI with Supabase email auth path and local demo fallback.
- Phase 1: Profile page with free/premium plan status.
- Phase 2: Five starter templates and template picker UI.
- Phase 2: Mobile-first invitation preview component.
- Phase 3: Card builder form, free-tier 3-field limit, live preview, save draft, publish, readable slug generation.

## Intentionally Skipped

- Google OAuth setup.
- GitHub repo creation, branch strategy, commits, and push.
- Real Vercel deployment, because it requires your Vercel account/session.

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:3000
```

## Supabase Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Copy `.env.example` to `.env.local`.
4. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Enable email auth in Supabase Auth settings.

Google OAuth is not configured here by request.
