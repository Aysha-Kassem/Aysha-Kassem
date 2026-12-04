-- Adds the Junior Hub project (current role, Team Lead). Run in the
-- Supabase SQL editor (owner / service role) — the anon key the live site
-- uses can only read public.projects, not write to it (see schema.sql RLS
-- policies: "Admin write projects" requires an authenticated admin session).
--
-- This is why a row added through a logged-out/anon client (or a client
-- that isn't authenticated as {{ADMIN_EMAIL}}) silently fails to persist —
-- run this in the SQL editor instead, where it executes with full
-- privileges.
--
-- Makes Junior Hub the #2 homepage highlight (right after the pinned Fall
-- Detection System), bumping EventHub/Creative Industry/Fresh Cart down one
-- slot each and moving Fresh Cart off the homepage to keep the cap at 4.
--
-- Safe to re-run.

insert into public.projects (title, description, image_url, live_url, repo_url, show_on_home, "order")
select
  'Junior Hub',
  'Team Lead for an EdTech platform helping school students (ages 11-18) discover a career track, learn through structured lessons, connect with mentors, and work in sprint-based internship squads. Leading a multi-disciplinary team (UI/UX, Frontend, .NET Backend, AI, QA, Mobile) across a Next.js web app, a separate admin dashboard, a .NET 9 Clean Architecture backend, and a Python AI service. Tech: Next.js, TypeScript, Tailwind CSS, .NET 9, C#, SignalR, EF Core, Python, FastAPI.',
  '',
  'https://junor-hub-front.vercel.app',
  'https://github.com/junior-hub-eg',
  true,
  2
where not exists (
  select 1 from public.projects where title = 'Junior Hub'
);

update public.projects set "order" = 3, show_on_home = true  where title = 'EventHub';
update public.projects set "order" = 4, show_on_home = true  where title = 'Creative Industry';
update public.projects set "order" = 5, show_on_home = false where title = 'Fresh Cart';

-- Sanity check — review before/after:
-- select title, show_on_home, "order" from public.projects order by "order";
