do $$
begin
  create type plan_type as enum ('free', 'premium');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type card_status as enum ('draft', 'published');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type rsvp_status as enum ('yes', 'no', 'maybe');
exception
  when duplicate_object then null;
end $$;

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  plan plan_type not null default 'free',
  created_at timestamptz not null default now()
);

create table if not exists public.templates (
  id text primary key,
  name text not null,
  category text not null,
  preview_url text,
  is_premium boolean not null default false
);

create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  slug text not null unique,
  title text not null,
  event_type text not null,
  template_id text not null references public.templates(id),
  custom_fields jsonb not null default '{}'::jsonb,
  status card_status not null default 'draft',
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  card_id uuid not null references public.cards(id) on delete cascade,
  guest_name text not null,
  guest_email text,
  status rsvp_status not null,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;
alter table public.cards enable row level security;
alter table public.rsvps enable row level security;
alter table public.templates enable row level security;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email)
  values (new.id, coalesce(new.email, ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_cards_updated_at on public.cards;
create trigger set_cards_updated_at
  before update on public.cards
  for each row execute function public.set_updated_at();

drop policy if exists "Users can read own profile" on public.users;
create policy "Users can read own profile"
  on public.users for select
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.users;
create policy "Users can insert own profile"
  on public.users for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.users;
create policy "Users can update own profile"
  on public.users for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Templates are readable" on public.templates;
create policy "Templates are readable"
  on public.templates for select
  using (true);

drop policy if exists "Users manage own cards" on public.cards;
create policy "Users manage own cards"
  on public.cards for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Published cards are public" on public.cards;
create policy "Published cards are public"
  on public.cards for select
  using (status = 'published');

drop policy if exists "Anyone can submit RSVP" on public.rsvps;
create policy "Anyone can submit RSVP"
  on public.rsvps for insert
  with check (true);

drop policy if exists "Card owners read RSVPs" on public.rsvps;
create policy "Card owners read RSVPs"
  on public.rsvps for select
  using (
    exists (
      select 1 from public.cards
      where cards.id = rsvps.card_id
      and cards.user_id = auth.uid()
    )
  );

insert into public.templates (id, name, category, is_premium) values
  ('wedding-floral', 'Soft Floral', 'Wedding', false),
  ('corporate-minimal', 'Executive Minimal', 'Corporate', false),
  ('birthday-pop', 'Birthday Pop', 'Birthday', false),
  ('party-bold', 'Bold Night', 'Party', false),
  ('general-neutral', 'Quiet Neutral', 'General', false)
on conflict (id) do update
set
  name = excluded.name,
  category = excluded.category,
  is_premium = excluded.is_premium;
