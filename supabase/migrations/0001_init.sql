-- Medicare Hospital Mpigi: schema, row-level security, storage.
-- Run in the Supabase SQL editor (or `supabase db push`).

create extension if not exists "pgcrypto";

-- ---------- helpers ----------
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- The CMS has exactly one kind of write user: an authenticated admin.
-- Public sign-ups are disabled in Auth settings; the admin is created by hand.
create or replace function public.is_admin() returns boolean
language sql stable as $$ select auth.role() = 'authenticated' $$;

-- ---------- content tables ----------
create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  body text not null default '',
  image_url text,
  image_alt text,
  featured boolean not null default false,
  sort_order int not null default 100,
  status text not null default 'draft' check (status in ('draft','published')),
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.departments (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  summary text not null,
  body text not null default '',
  image_url text,
  image_alt text,
  sort_order int not null default 100,
  status text not null default 'draft' check (status in ('draft','published')),
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.doctors (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  role text not null,
  department text,
  bio text not null default '',
  photo_url text,
  featured boolean not null default false,
  sort_order int not null default 100,
  status text not null default 'draft' check (status in ('draft','published')),
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  body text not null default '',
  category text,
  cover_url text,
  cover_alt text,
  published_at timestamptz,
  status text not null default 'draft' check (status in ('draft','published')),
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  message text not null,
  link_url text,
  image_url text,
  starts_on date,
  ends_on date,
  status text not null default 'draft' check (status in ('draft','published')),
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- One row, id = 1: contact details, opening hours and homepage wording.
create table public.site_settings (
  id int primary key default 1 check (id = 1),
  hospital_name text not null default 'Medicare Hospital Mpigi',
  tagline text not null default '',
  hero_title text not null default '',
  hero_text text not null default '',
  hero_image_url text,
  intro_title text not null default '',
  intro_text text not null default '',
  about_text text not null default '',
  phone text not null default '',
  emergency_phone text not null default '',
  email text not null default '',
  address text not null default '',
  opening_hours text not null default '',
  map_url text,
  facebook_url text,
  is_sample boolean not null default false,
  updated_at timestamptz not null default now()
);

-- ---------- triggers ----------
do $$
declare t text;
begin
  foreach t in array array['services','departments','doctors','articles','announcements','site_settings']
  loop
    execute format('create trigger %I_updated before update on public.%I
      for each row execute function public.set_updated_at()', t, t);
  end loop;
end $$;

-- ---------- row-level security ----------
do $$
declare t text;
begin
  foreach t in array array['services','departments','doctors','articles','announcements','site_settings']
  loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

-- Visitors (anon) can read published rows only.
create policy "public reads published services" on public.services
  for select using (status = 'published');
create policy "public reads published departments" on public.departments
  for select using (status = 'published');
create policy "public reads published doctors" on public.doctors
  for select using (status = 'published');
create policy "public reads published articles" on public.articles
  for select using (status = 'published');
create policy "public reads published announcements" on public.announcements
  for select using (status = 'published');
create policy "public reads settings" on public.site_settings
  for select using (true);

-- The administrator can do everything.
do $$
declare t text;
begin
  foreach t in array array['services','departments','doctors','articles','announcements','site_settings']
  loop
    execute format('create policy "admin all %1$s" on public.%1$I for all
      using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

insert into public.site_settings (id) values (1) on conflict do nothing;

-- ---------- storage ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 8388608, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do nothing;

create policy "public reads media" on storage.objects
  for select using (bucket_id = 'media');
create policy "admin writes media" on storage.objects
  for insert with check (bucket_id = 'media' and public.is_admin());
create policy "admin updates media" on storage.objects
  for update using (bucket_id = 'media' and public.is_admin());
create policy "admin deletes media" on storage.objects
  for delete using (bucket_id = 'media' and public.is_admin());
