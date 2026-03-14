# Aysha Kassem Portfolio (Next.js)

This portfolio is built with Next.js (App Router) and Tailwind CSS.
It includes:
- A public portfolio site.
- A posts section for travel/certificates updates.
- An admin dashboard to edit skills, services, education, projects, and posts.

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
NEXT_PUBLIC_ADMIN_EMAIL=ayshakassem59@gmail.com
GMAIL_USER=ayshakassem59@gmail.com
GMAIL_PASS=your_gmail_app_password
CONTACT_TO_EMAIL=ayshakassem59@gmail.com
```

## Supabase setup

1. Create a Supabase project.
2. Go to SQL Editor and run `supabase/schema.sql` (replace `{{ADMIN_EMAIL}}`).
3. Enable Google provider in Authentication → Providers.
4. Set redirect URLs to:
   - `http://localhost:3000/admin`
   - Your Vercel production URL + `/admin`

## Admin dashboard

Visit `/admin` and sign in with Google.
Only the email in `NEXT_PUBLIC_ADMIN_EMAIL` can edit data.

### Page text keys
You can edit the main page text in the `Page Text` section of the admin panel.
Recommended keys:
- `hero_kicker`, `hero_name`, `hero_subtitle`
- `hero_badge_1`, `hero_badge_2`, `hero_badge_3`
- `about_title`, `about_role`
- `about_paragraph_1`, `about_paragraph_2`
- `contact_heading`, `contact_subheading`, `contact_intro`, `contact_body`
- `contact_email`, `contact_phone`

## Contact form

The contact form posts to `/api/sendEmail` and sends to `GMAIL_USER`.
Use a Gmail App Password (not your normal password).

## Deployment

Deploy to Vercel. Add the environment variables in Vercel → Project Settings → Environment Variables.
