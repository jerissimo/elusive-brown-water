create extension if not exists pgcrypto;

create table if not exists public.bottles (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  slug text not null unique,
  msrp_min numeric,
  msrp_max numeric,
  priority text not null check (priority in ('Low', 'Medium', 'High')),
  max_buy_price numeric,
  notes text,
  image_url text,
  found boolean not null default false,
  found_price numeric,
  found_location text,
  found_notes text
);

create table if not exists public.admin_emails (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.bottles enable row level security;
alter table public.admin_emails enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_emails
    where email = lower(auth.jwt() ->> 'email')
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists "Public can read bottles" on public.bottles;
create policy "Public can read bottles"
on public.bottles
for select
using (true);

drop policy if exists "Admins can insert bottles" on public.bottles;
create policy "Admins can insert bottles"
on public.bottles
for insert
with check (public.is_admin());

drop policy if exists "Admins can update bottles" on public.bottles;
create policy "Admins can update bottles"
on public.bottles
for update
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admins can delete bottles" on public.bottles;
create policy "Admins can delete bottles"
on public.bottles
for delete
using (public.is_admin());

drop policy if exists "Admins can read admin emails" on public.admin_emails;
create policy "Admins can read admin emails"
on public.admin_emails
for select
using (public.is_admin());

insert into public.admin_emails (email)
values ('jerissimo384@gmail.com')
on conflict (email) do nothing;

insert into public.bottles (name, slug, msrp_min, msrp_max, priority, max_buy_price, notes)
values
  ('Weller Antique 107', 'weller-antique-107', 50, 80, 'Low', 70, 'Notify me especially if you find this bottle with a round, gold sticker'),
  ('Weller 12', 'weller-12', 50, 80, 'Medium', 70, 'Notify me especially if you find this bottle with a round, gold sticker'),
  ('Weller Full Proof', 'weller-full-proof', 50, 80, 'Medium', 80, 'Notify me especially if you find this bottle with a round, gold sticker'),
  ('Weller Single Barrel', 'weller-single-barrel', 50, 80, 'Medium', 80, 'Notify me especially if you find this bottle with a round, gold sticker'),
  ('Weller CYPB', 'weller-cypb', 50, 80, 'Medium', 80, 'Notify me if you find this bottle'),
  ('Blanton''s Straight From The Barrel', 'blantons-straight-from-the-barrel', 150, 175, 'Medium', 175, null),
  ('George T. Stagg', 'george-t-stagg', 149, 175, 'High', 200, 'If seen notify me regardless of price'),
  ('William Larue Weller', 'william-larue-weller', 149, 175, 'High', 200, 'If seen notify me regardless of price'),
  ('Eagle Rare 17', 'eagle-rare-17', 149, 175, 'High', 200, 'If seen notify me regardless of price'),
  ('Van Winkle Special Reserve 12 Year Old "Lot B"', 'van-winkle-special-reserve-12-year-old-lot-b', 150, 175, 'High', 200, 'If seen notify me regardless of price'),
  ('Old Rip Van Winkle 10 year', 'old-rip-van-winkle-10-year', 150, 175, 'High', 200, 'If seen notify me regardless of price'),
  ('Pappy Van Winkle Family Reserve 15', 'pappy-van-winkle-family-reserve-15', 120, 250, 'High', 300, 'If seen notify me regardless of price'),
  ('Pappy Van Winkle Family Reserve 20', 'pappy-van-winkle-family-reserve-20', 200, 300, 'High', 400, 'If seen notify me regardless of price'),
  ('Pappy Van Winkle Family Reserve 23', 'pappy-van-winkle-family-reserve-23', 499, 600, 'High', 600, 'If seen notify me regardless of price')
on conflict (slug) do update set
  name = excluded.name,
  msrp_min = excluded.msrp_min,
  msrp_max = excluded.msrp_max,
  priority = excluded.priority,
  max_buy_price = excluded.max_buy_price,
  notes = excluded.notes;
