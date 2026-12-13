-- Smart India Realtors — leads table
-- Run once in Supabase → SQL Editor → New query → Run.
-- Safe to run again: every step checks whether it already exists.
--
-- The website inserts with the anon (publishable) key. Row Level Security
-- lets the public INSERT only — nobody can read leads with that key.
-- Read/update leads from the Supabase dashboard (Table Editor) or a
-- signed-in staff account.

-- 1. Status type
do $$ begin
  create type public.lead_status as enum ('new', 'contacted', 'site_visit', 'negotiation', 'won', 'lost');
exception when duplicate_object then null;
end $$;

-- 2. Table
create table if not exists public.leads (
  id            uuid primary key default gen_random_uuid(),
  reference     text not null,
  full_name     text not null check (char_length(full_name) between 2 and 120),
  phone         text not null check (phone ~ '^\+91[6-9][0-9]{9}$'),
  email         text check (email is null or char_length(email) <= 254),
  project_slug  text,
  project_name  text,
  property_type text check (property_type in ('plots', 'farmhouses', 'villas', 'apartments', 'commercial')),
  budget_range  text,
  message       text check (char_length(message) <= 2000),
  status        public.lead_status not null default 'new',
  source        text not null,
  page_url      text,
  utm           jsonb,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx     on public.leads (status);
create index if not exists leads_project_idx    on public.leads (project_slug);

-- 3. Keep updated_at current when staff change a lead
create or replace function public.leads_touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists leads_touch_updated_at on public.leads;
create trigger leads_touch_updated_at
  before update on public.leads
  for each row execute function public.leads_touch_updated_at();

-- 4. Security
alter table public.leads enable row level security;

grant insert on public.leads to anon;
grant select, update on public.leads to authenticated;

-- Website visitors (anon) may only add new leads, always with status 'new'.
drop policy if exists "anon can insert leads" on public.leads;
create policy "anon can insert leads"
  on public.leads for insert
  to anon
  with check (status = 'new');

-- Signed-in staff can read and update leads.
drop policy if exists "staff can read leads" on public.leads;
create policy "staff can read leads"
  on public.leads for select
  to authenticated
  using (true);

drop policy if exists "staff can update leads" on public.leads;
create policy "staff can update leads"
  on public.leads for update
  to authenticated
  using (true);
