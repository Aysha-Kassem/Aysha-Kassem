-- Adds the EventHub team project. Run in the Supabase SQL editor (owner /
-- service role), same as update_projects_2026.sql — the anon key can't write
-- (see schema.sql RLS policies).
--
-- Run this AFTER update_projects_2026.sql (or independently — it only
-- touches the EventHub row plus re-numbers "order" for the other projects
-- so EventHub lands as the #2 homepage highlight, right after the
-- Collaborative Code Editor).
--
-- Safe to re-run.

insert into public.projects (title, description, image_url, live_url, repo_url, show_on_home, "order")
select
  'EventHub',
  'Led a three-team company-training build of a luxury event-planning marketplace, spanning a Next.js frontend, a .NET Clean Architecture backend, and an AI planning assistant. Built the frontend and coordinated integration across all three sub-teams as team lead. Tech: Next.js, React, TypeScript, Tailwind CSS, Radix UI, Axios, .NET, C#.',
  '',
  'https://project-web-frontend-two.vercel.app',
  'https://github.com/Company-Training-Team2/project-web-frontend',
  true,
  2
where not exists (
  select 1 from public.projects where title = 'EventHub'
);

-- Bump everything from Creative Industry onward down by one slot, and move
-- Clothes Donation App off the homepage (still visible on /projectes) to
-- keep the homepage capped at 4 featured projects.
update public.projects set "order" = 3, show_on_home = true  where title = 'Creative Industry';
update public.projects set "order" = 4, show_on_home = true  where title = 'Fresh Cart';
update public.projects set "order" = 5, show_on_home = false where title = 'Clothes Donation App';
update public.projects set "order" = 6, show_on_home = false where title = 'NPDFS Calculator';
update public.projects set "order" = 7, show_on_home = false where title = 'Exclusive Shopping';
update public.projects set "order" = 8, show_on_home = false where title = 'Social App';
update public.projects set "order" = 9, show_on_home = false where title = 'Portfolio Website';

-- Sanity check — review before/after:
-- select title, show_on_home, "order" from public.projects order by "order";
