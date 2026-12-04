# Aysha Kassem Portfolio
# Aysha Kassem

Full-Stack Developer (React/Next.js, FastAPI, Node.js) — AI-powered IoT healthcare platforms, real-time systems, and production client sites. Open to remote roles worldwide or on-site in Alexandria, Egypt.

[Portfolio](https://aysha-kassem.vercel.app) · [LinkedIn](https://www.linkedin.com/in/aysha-kassem-111827313/)

## Team Projects

These were built with multi-person teams under shared GitHub organizations, so they don't show up under my own repositories:

**EventHub — Event-Planning Marketplace (Team Lead)**
Led a 3-team training build (React/Next.js frontend, .NET backend, AI assistant) at SpaceTech. Built the customer marketplace, booking flow, and admin portal, and connected the AI Planner to real booking/vendor data.
Org: https://github.com/Company-Training-Team2

**ChefNear — Arabic Home-Food Marketplace (Frontend/Integration)**
Wired the customer and admin frontend to real backend endpoints — admin panel, wallets, categories, dish/ingredient management, profile and notification flows, and an in-progress Paymob payment integration.
Org: https://github.com/SpaceTech-Team-2

---

# Aysha Kassem Portfolio (this repository)

Personal portfolio showcasing projects, case studies, education, and experience with a modern Next.js frontend and Supabase-powered content.

Live site: [aysha-kassem.vercel.app](https://aysha-kassem.vercel.app)

## Overview

This project is my personal portfolio website. It highlights:

- Featured projects with dedicated detail pages
- Education and experience sections
- Posts and story-style updates
- Contact form with email delivery
- Editable content stored in Supabase

## Tech Stack

- Next.js 14
- React
- Tailwind CSS
- Supabase
- Redux Toolkit
- Nodemailer

## Features

- Responsive portfolio layout
- Project listing with full project case-study pages
- Dynamic content fetched from Supabase
- Posts section for updates and certificates
- Contact form powered by `/api/sendEmail`
- Custom metadata for SEO and social sharing

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GMAIL_USER=your_email@gmail.com
GMAIL_PASS=your_gmail_app_password
CONTACT_TO_EMAIL=your_email@gmail.com
```

## Supabase Setup

1. Create a Supabase project.
2. Open the SQL Editor.
3. Run `supabase/schema.sql` after replacing `{{ADMIN_EMAIL}}`.
4. Enable the Data API if needed.
5. Optionally run `supabase/seed.sql` to insert starter content.

## Content Management

Most site content is managed through Supabase tables:

- `skills`
- `services`
- `education`
- `projects`
- `posts`
- `content_blocks`

This makes it easy to update portfolio content without restructuring the frontend.

## Contact Form

The contact form sends email through the route:

```bash
/api/sendEmail
```

Use a Gmail App Password, not your normal Gmail password.

## Deployment

The project is ready for deployment on Vercel.

After deploying:

1. Add the same environment variables in Vercel Project Settings.
2. Redeploy the project.
3. Confirm Supabase and email configuration are working correctly.

## Repository Description

Suggested GitHub repository description:

`Personal portfolio built with Next.js, Tailwind CSS, and Supabase.`
