-- Adds the ChefNear project (frontend contributor role, not team lead).
-- Run in the Supabase SQL editor (owner / service role) — same reason as the
-- other update_*.sql files: the public site only has read access.
--
-- Kept off the homepage (show_on_home = false) since this was a smaller,
-- contributor-level role compared to the other featured projects — it's
-- still fully visible on /projectes with its own case study.
--
-- Safe to re-run.

insert into public.projects (title, description, image_url, live_url, repo_url, show_on_home, "order")
select
  'ChefNear',
  'Contributed to the frontend of ChefNear, a fully Arabic RTL home-food marketplace connecting local chefs with customers for dish ordering and catering, as part of a SpaceTech training team. Worked on the customer-facing marketplace UI and chef-facing entry points. Tech: React, TypeScript, Vite, Tailwind CSS.',
  '',
  'https://chef-near-front-end.vercel.app',
  'https://github.com/SpaceTech-Team-2/ChefNear-FrontEnd',
  false,
  10
where not exists (
  select 1 from public.projects where title = 'ChefNear'
);

-- Sanity check — review before/after:
-- select title, show_on_home, "order" from public.projects order by "order";
