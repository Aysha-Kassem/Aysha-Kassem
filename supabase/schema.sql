-- Replace {{ADMIN_EMAIL}} with your admin email before running.

create extension if not exists pgcrypto;

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text,
  icon_key text,
  "order" integer default 1,
  created_at timestamptz default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  icon_key text,
  "order" integer default 1,
  created_at timestamptz default now()
);

create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  date_range text,
  description text,
  content text,
  image_url text,
  image_urls text[],
  image_captions text[],
  slug text,
  sort_date date,
  icon_key text,
  "order" integer default 1,
  created_at timestamptz default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text,
  live_url text,
  repo_url text,
  show_on_home boolean default false,
  "order" integer default 1,
  created_at timestamptz default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique,
  summary text,
  content text,
  cover_image_url text,
  image_urls text[],
  category text,
  published_at date,
  created_at timestamptz default now()
);

create table if not exists public.content_blocks (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  value text,
  group_name text,
  "order" integer default 1,
  created_at timestamptz default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  company text,
  quote text not null,
  "order" integer default 1,
  created_at timestamptz default now()
);

alter table public.skills enable row level security;
alter table public.services enable row level security;
alter table public.education enable row level security;
alter table public.projects enable row level security;
alter table public.posts enable row level security;
alter table public.content_blocks enable row level security;
alter table public.testimonials enable row level security;

drop policy if exists "Public read skills" on public.skills;
create policy "Public read skills" on public.skills
  for select using (true);
drop policy if exists "Public read services" on public.services;
create policy "Public read services" on public.services
  for select using (true);
drop policy if exists "Public read education" on public.education;
create policy "Public read education" on public.education
  for select using (true);
drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects" on public.projects
  for select using (true);
drop policy if exists "Public read posts" on public.posts;
create policy "Public read posts" on public.posts
  for select using (true);
drop policy if exists "Public read content blocks" on public.content_blocks;
create policy "Public read content blocks" on public.content_blocks
  for select using (true);

drop policy if exists "Public read testimonials" on public.testimonials;
create policy "Public read testimonials" on public.testimonials
  for select using (true);

drop policy if exists "Admin write skills" on public.skills;
create policy "Admin write skills" on public.skills
  for all
  using (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}')
  with check (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}');

drop policy if exists "Admin write services" on public.services;
create policy "Admin write services" on public.services
  for all
  using (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}')
  with check (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}');

drop policy if exists "Admin write education" on public.education;
create policy "Admin write education" on public.education
  for all
  using (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}')
  with check (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}');

drop policy if exists "Admin write projects" on public.projects;
create policy "Admin write projects" on public.projects
  for all
  using (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}')
  with check (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}');

drop policy if exists "Admin write posts" on public.posts;
create policy "Admin write posts" on public.posts
  for all
  using (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}')
  with check (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}');

drop policy if exists "Admin write content blocks" on public.content_blocks;
create policy "Admin write content blocks" on public.content_blocks
  for all
  using (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}')
  with check (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}');

drop policy if exists "Admin write testimonials" on public.testimonials;
create policy "Admin write testimonials" on public.testimonials
  for all
  using (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}')
  with check (auth.role() = 'authenticated' and (auth.jwt() ->> 'email') = '{{ADMIN_EMAIL}}');
