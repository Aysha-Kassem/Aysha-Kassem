-- Portfolio content refresh — run this in the Supabase SQL editor (logged in as
-- the project owner / service role), NOT from the app or the anon key.
-- The public site only has read access (see schema.sql RLS policies), so these
-- writes have to be applied directly in Supabase.
--
-- What this does:
--   1. Adds three projects that are on GitHub but missing from the live site:
--        - Creative Industry   (real bilingual client site — strong addition)
--        - Clothes Donation App (full-stack Node/Express/MongoDB app)
--        - NPDFS Calculator     (clinical decision-support tool)
--   2. Re-orders the homepage's "top 4" (show_on_home = true) to lead with the
--      most representative work: the collaborative editor, Creative Industry,
--      Fresh Cart, and the Clothes Donation App.
--   3. Keeps Exclusive Shopping, Social App, and the old "Portfolio Website"
--      project card visible on /projectes, just no longer on the homepage —
--      nothing is deleted.
--
-- Safe to re-run: each INSERT is guarded by a "not exists" check on the title,
-- so running this twice will not create duplicate rows.

-- 1a. Creative Industry
insert into public.projects (title, description, image_url, live_url, repo_url, show_on_home, "order")
select
  'Creative Industry',
  'Built a bilingual (Arabic/English) corporate website for Creative Industry, an Omani manufacturing and industrial packaging company, with RTL/LTR support, dark/light themes, and motion-rich UI. Tech: Next.js, React, Framer Motion, GSAP, Three.js, Nodemailer.',
  '',
  'https://creative-industry-55mg.vercel.app',
  'https://github.com/Aysha-Kassem/Creative-Industry',
  true,
  2
where not exists (
  select 1 from public.projects where title = 'Creative Industry'
);

-- 1b. Clothes Donation App
insert into public.projects (title, description, image_url, live_url, repo_url, show_on_home, "order")
select
  'Clothes Donation App',
  'Full-stack bilingual platform for donating and finding used clothes, with image uploads, category/location filtering, WhatsApp contact handoff, and an admin moderation panel. Tech: Node.js, Express, MongoDB, EJS, Tailwind CSS, Cloudinary, Multer.',
  '',
  'https://clothes-donation-app.vercel.app/donations',
  'https://github.com/Aysha-Kassem/clothes-donation-app',
  true,
  4
where not exists (
  select 1 from public.projects where title = 'Clothes Donation App'
);

-- 1c. NPDFS Calculator
insert into public.projects (title, description, image_url, live_url, repo_url, show_on_home, "order")
select
  'NPDFS Calculator',
  'Clinical decision-support tool that stratifies diabetic foot ulcer risk using a four-parameter scoring model, mapping results to outpatient, urgent-referral, or emergency care recommendations. Tech: Next.js, TypeScript, Tailwind CSS.',
  '',
  'https://npdfs-calculator.vercel.app',
  'https://github.com/Aysha-Kassem/NPDFS-Calculator',
  false,
  5
where not exists (
  select 1 from public.projects where title = 'NPDFS Calculator'
);

-- 2. Re-order and re-prioritize the existing rows.
update public.projects set "order" = 1, show_on_home = true  where title = 'Real-Time Collaborative Code Editor';
update public.projects set "order" = 3, show_on_home = true  where title = 'Fresh Cart';
update public.projects set "order" = 6, show_on_home = false where title = 'Exclusive Shopping';
update public.projects set "order" = 7, show_on_home = false where title = 'Social App';
update public.projects set "order" = 8, show_on_home = false where title = 'Portfolio Website';

-- Sanity check — review before/after:
-- select title, show_on_home, "order" from public.projects order by "order";
