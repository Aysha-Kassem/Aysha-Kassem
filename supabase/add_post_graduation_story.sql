-- Adds the graduation "Stories" post (Fall Detection Smart Bracelet defense day).
-- Run in the Supabase SQL editor (owner / service role) — same reason as the
-- other update_*.sql files: the public site only has read access.
--
-- The 5 photos from the LinkedIn post have been downloaded and committed to
-- this repo under public/posts/graduation-fall-detection/, so they're served
-- directly by the portfolio itself instead of depending on LinkedIn's CDN.
--
-- Safe to re-run: guarded by "not exists" on the slug.

insert into public.posts (title, slug, summary, content, cover_image_url, image_urls, category, published_at)
select
  'Graduating with the Fall Detection Smart Bracelet',
  'graduation-fall-detection-smart-bracelet',
  'After months of dedication, my team and I successfully completed and defended our graduation project — an AI-powered fall detection platform — at Pharos University.',
  E'After months of dedication, learning, and teamwork, my team and I successfully completed and defended our graduation project, "Fall Detection Smart Bracelet," at the Faculty of Engineering, Computer Engineering Department, Pharos University in Alexandria.\nThe project was more than a graduation requirement. It combined Embedded Systems, Artificial Intelligence, IoT, Backend Development, Mobile Application Development, and Dashboard Design into one connected smart healthcare platform for detecting falls in real time and improving patient safety. You can read the full technical breakdown in my Fall Detection System case study on the Projects page.\nI am grateful to my teammates, Abdelrahman Mustafa, Mohamed Kamal, Nada Etman, and Ali Tamer, for their hard work and support throughout this journey, and to our supervisor, Assoc. Prof. Dr. Wessam M. Salama, for her guidance, feedback, and encouragement from start to finish.\nThis is the beginning of a new chapter, and I am excited to keep learning, building, and taking on new opportunities.',
  '/posts/graduation-fall-detection/team-with-poster.jpg',
  array[
    '/posts/graduation-fall-detection/team-with-poster.jpg',
    '/posts/graduation-fall-detection/team-with-poster-alt.jpg',
    '/posts/graduation-fall-detection/celebration-with-flowers.jpg',
    '/posts/graduation-fall-detection/project-book-closeup.jpg',
    '/posts/graduation-fall-detection/portrait.jpg'
  ],
  'Milestone',
  '2026-07-01'
where not exists (
  select 1 from public.posts where slug = 'graduation-fall-detection-smart-bracelet'
);

-- If you already ran an earlier version of this script (with the wrong
-- July 15 date), this brings the existing row's date in line with the
-- correct July 1 date without touching anything else.
update public.posts
set published_at = '2026-07-01'
where slug = 'graduation-fall-detection-smart-bracelet';
