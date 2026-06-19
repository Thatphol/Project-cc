# InviteCard

Digital invitation web app prototype for creating, previewing, publishing, and sharing event invitation cards.

## Current Status

This repository now contains an MVP foundation for phases 0-4 from the original prototype plan.

Completed:

- Next.js app scaffold with App Router.
- Tailwind CSS setup and dark premium UI direction.
- Supabase client helper and database schema.
- Email login, register, and forgot password UI.
- Google sign-in button using Supabase OAuth and an `/auth/callback` route.
- Local demo auth fallback when Supabase env vars are not configured.
- User profile page with plan status.
- Five starter invitation templates.
- Template picker UI.
- Mobile-first invitation preview component.
- Card builder with live preview.
- Free-tier custom field limit of 3 fields.
- Save draft and publish actions using Supabase when signed in, with local storage fallback.
- Auto-generated readable slug.
- Public invitation route using `/[slug]` with published Supabase cards.
- Countdown timer, Google/Apple calendar actions, and Google Maps link.
- Header navigation hover/active states and Login/Create navigation actions.

Still pending or external setup:

- Google provider setup in Supabase and Google Cloud Console.
- GitHub repo creation, branch strategy, commits, and push.
- Real Vercel deployment.
- QR code/sharing tools, RSVP form/database writes, guest dashboard, Stripe upgrade flow, SEO/OG, analytics, Terms/Privacy.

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
  auth/callback/page.tsx Supabase OAuth callback handler
  profile/page.tsx      User plan status
  templates/page.tsx    Template picker
  create/page.tsx       Card builder
  [slug]/page.tsx       Public invitation page
components/
  AppShell.tsx
  EventCountdown.tsx
  InvitePreview.tsx
  PlanBadge.tsx
lib/
  cards.ts
  slug.ts
  storage.ts
  supabase.ts
  templates.ts
  types.ts
supabase/
  schema.sql
Docs/
  README.md
  Task.md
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
- `/login` - email login, register, forgot password, Google sign-in
- `/auth/callback` - Supabase OAuth callback handler
- `/profile` - user profile and plan status
- `/templates` - five starter templates
- `/create` - card builder with live preview
- `/[slug]` - public invitation page for published cards

## Supabase Setup

### Owner checklist

- [ ] Create a new project at Supabase and wait until the project is ready.
- [ ] Open **SQL Editor** in Supabase, paste the complete contents of `supabase/schema.sql`, and run it once. Run it again after pulling schema changes; the file is safe to rerun.
- [ ] Confirm that `users`, `templates`, `cards`, and `rsvps` appear under **Table Editor**.
- [ ] Confirm that the `templates` table contains the five starter template rows.
- [ ] Open **Project Settings > API** and copy the Project URL and anon/public key.
- [ ] Copy `.env.example` to `.env.local` and fill in:

```text
NEXT_PUBLIC_SUPABASE_URL=<Project URL>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon/public key>
```

- [ ] Do not put the `service_role` key in `.env.local` or expose it to the browser.
- [ ] Open **Authentication > Providers > Email** and enable Email authentication.
- [ ] Open **Authentication > Providers > Google** and enable Google authentication.
- [ ] Create a Google OAuth Client in Google Cloud Console, then paste the Client ID and Client Secret into Supabase.
- [ ] Decide whether **Confirm email** should be enabled. Keep it enabled for production; it may be disabled temporarily for local testing.
- [ ] Open **Authentication > URL Configuration** and set the local Site URL to `http://localhost:3000`.
- [ ] Add `http://localhost:3000/auth/callback` as a local OAuth redirect URL. Add the deployed Vercel callback URL later.
- [ ] Restart `npm run dev` after creating or changing `.env.local`.
- [ ] Test registration, confirmation (if enabled), login, Google sign-in, and forgot-password email from `/login`.
- [ ] When deploying to Vercel, add the same two `NEXT_PUBLIC_...` variables to the Vercel project and redeploy.

Keep the Project URL and anon/public key in the project's environment settings. If another developer needs them, share them through a secure channel rather than committing `.env.local`.

### Current Supabase notes

- Email Auth and the Google OAuth client flow are implemented in the app. Google sign-in still requires provider configuration in Supabase and Google Cloud Console.
- The Card Builder writes drafts and published cards to the Supabase `cards` table when env vars exist and the user is signed in. Local Storage remains as a fallback when Supabase is not configured.
- The public invitation route loads only cards with `status = 'published'` from Supabase.
- The SQL schema includes an `auth.users` trigger that creates the matching `public.users` profile row. Rerun `supabase/schema.sql` in Supabase if the project was created from an older schema.
- The forgot-password email can be requested, but a dedicated page for setting the new password has not been implemented yet.
- RSVP, QR sharing, guest dashboard, Stripe upgrade flow, SEO/OG, analytics, Terms, and Privacy pages are not implemented yet.

## Verification

Last verified:

- `npm run lint` passes.
- `npm run build` passes.
- Local browser/HTTP smoke testing still needs to be rerun after Supabase provider setup.

Known note:

- `npm audit --omit=dev` currently reports a moderate advisory through Next.js' internal PostCSS dependency. The suggested npm forced fix would downgrade Next.js heavily, so it was not applied.
