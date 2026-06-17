# InviteCard

Digital invitation web app prototype for creating, previewing, publishing, and sharing event invitation cards.

## Current Status

This repository now contains an MVP foundation for phases 0-3 from the original prototype plan.

Completed:

- Next.js app scaffold with App Router.
- Tailwind CSS setup and dark premium UI direction.
- Supabase client helper and database schema.
- Email login, register, and forgot password UI.
- Local demo auth fallback when Supabase env vars are not configured.
- User profile page with plan status.
- Five starter invitation templates.
- Template picker UI.
- Mobile-first invitation preview component.
- Card builder with live preview.
- Free-tier custom field limit of 3 fields.
- Save draft and publish actions using local storage.
- Auto-generated readable slug.
- Public invitation preview route using `/[slug]`.

Intentionally skipped for now:

- Google OAuth setup.
- GitHub repo creation, branch strategy, commits, and push.
- Real Vercel deployment.

## Tech Stack

- Frontend: Next.js 16, React 19, TypeScript
- Styling: Tailwind CSS
- Icons: lucide-react
- Backend-ready: Supabase Auth and Postgres schema
- Hosting-ready: Vercel config

## Project Structure

```text
app/
  page.tsx              Home / product overview
  login/page.tsx        Login, register, forgot password
  profile/page.tsx      User plan status
  templates/page.tsx    Template picker
  create/page.tsx       Card builder
  [slug]/page.tsx       Public invite preview stub
components/
  AppShell.tsx
  InvitePreview.tsx
  PlanBadge.tsx
lib/
  slug.ts
  storage.ts
  supabase.ts
  templates.ts
  types.ts
supabase/
  schema.sql
Docs/
  README.md
  INVITE_APP_README.md
  IMPLEMENTATION_NOTES.md
```

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:3000
```

## Available Routes

- `/` - product overview and quick CTA
- `/login` - email login, register, forgot password
- `/profile` - user profile and plan status
- `/templates` - five starter templates
- `/create` - card builder with live preview
- `/[slug]` - public invitation preview stub

## Supabase Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Copy `.env.example` to `.env.local`.
4. Fill in:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

5. Enable email auth in Supabase Auth settings.

Google OAuth is intentionally not configured yet.

## Verification

Last verified:

- `npm run lint` passes.
- `npm run build` passes.
- Local routes return HTTP 200.

Known note:

- `npm audit --omit=dev` currently reports a moderate advisory through Next.js' internal PostCSS dependency. The suggested npm forced fix would downgrade Next.js heavily, so it was not applied.
