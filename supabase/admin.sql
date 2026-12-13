-- Smart India Realtors — admin dashboard access
-- Run in Supabase → SQL Editor AFTER schema.sql. Safe to run again.
--
-- Only people listed in public.admins can read or change leads.
-- Being "signed in" is not enough, so a stranger who creates an
-- account still sees nothing.

-- 1. Admin list (one row per staff login)
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

drop policy if exists "admins can see themselves" on public.admins;
create policy "admins can see themselves"
  on public.admins for select
  to authenticated
  using (user_id = auth.uid());

grant select on public.admins to authenticated;

-- Helper used by the policies below
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- 2. Internal notes on each lead
alter table public.leads add column if not exists notes text check (char_length(notes) <= 4000);

-- 3. Replace "any signed-in user" policies with admin-only ones
drop policy if exists "staff can read leads"   on public.leads;
drop policy if exists "staff can update leads" on public.leads;

drop policy if exists "admins can read leads" on public.leads;
create policy "admins can read leads"
  on public.leads for select
  to authenticated
  using (public.is_admin());

drop policy if exists "admins can update leads" on public.leads;
create policy "admins can update leads"
  on public.leads for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "admins can delete leads" on public.leads;
create policy "admins can delete leads"
  on public.leads for delete
  to authenticated
  using (public.is_admin());

grant select, update, delete on public.leads to authenticated;

-- 4. Make a staff login an admin.
--    First create the user in Authentication → Users → Add user,
--    then run this with their email:
--
--    insert into public.admins (user_id, email)
--    select id, email from auth.users where email = 'staff@example.com'
--    on conflict (user_id) do nothing;
