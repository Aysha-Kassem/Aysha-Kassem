# Aysha Kassem Portfolio (Next.js)

This portfolio is built with Next.js (App Router) and Tailwind CSS.
It includes:
- A public portfolio site.
- A posts section for travel/certificates updates.

## Development

```bash
npm install
npm run dev
```

## Environment variables

Create a `.env.local` file with:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GMAIL_USER=ayshakassem59@gmail.com
GMAIL_PASS=your_gmail_app_password
CONTACT_TO_EMAIL=ayshakassem59@gmail.com
```

## Supabase setup

1. Create a Supabase project.
2. Go to SQL Editor and run `supabase/schema.sql` (replace `{{ADMIN_EMAIL}}`).
3. Enable Data API.
4. (Optional) Seed data with `supabase/seed.sql`.

## Editing content

Add or update data directly in Supabase tables:
- `skills`, `services`, `education`, `projects`, `posts`
- `content_blocks` controls editable text on the main sections.

## Contact form

The contact form posts to `/api/sendEmail` and sends to `GMAIL_USER`.
Use a Gmail App Password (not your normal password).

## Deployment

Deploy to Vercel. Add the environment variables in Vercel → Project Settings → Environment Variables.
