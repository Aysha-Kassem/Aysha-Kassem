# Aysha Kassem

**Full-Stack Developer | React & Node.js | FastAPI & Real-Time Systems**
Alexandria, Egypt · Open to remote roles worldwide or on-site in Alexandria

[Portfolio](https://aysha-kassem.vercel.app) · [LinkedIn](https://www.linkedin.com/in/aysha-kassem-111827313/) · [Email](mailto:ayshakassem59@gmail.com)

## About Me

Computer Engineering graduate (Pharos University, in collaboration with KTH Royal Institute of Technology, Sweden) with 2+ years of hands-on experience building full-stack web applications using React, Next.js, FastAPI, and .NET. Currently Team Lead for two cross-functional product teams at SpaceTech (Junior Hub, EventHub), and delivered real-world projects including an AI-powered IoT healthcare platform, a bilingual production site for a manufacturing client, and a full-stack donation marketplace built outside the React ecosystem.

## Technical Skills

- **Frontend:** React.js, Next.js, TypeScript, JavaScript (ES6+), React Query, Redux Toolkit
- **UI & Styling:** Tailwind CSS, Shadcn/ui, Radix UI, Framer Motion, GSAP, Responsive Web Design
- **Backend & DB:** FastAPI, Node.js, Express.js, .NET (C#), REST APIs, Laravel, MySQL, MongoDB, Supabase, SQLAlchemy
- **DevOps & Cloud:** Git, GitHub, Oracle Cloud, PM2, Nginx, Docker, Vercel
- **Specialized:** Socket.IO, WebRTC, React Native, MQTT, BLE, TensorFlow (AI Integration)

## Experience

- **Team Lead** — SpaceTech, Alexandria · Jul 2026 – Present
  Leading two cross-functional product teams (Junior Hub, EventHub) — sprint planning, task assignment, PR review, and Git workflow, while personally building the majority of both products' frontends and a large share of the Junior Hub backend.
- **Front-End Developer Intern** — Web Master (Remote) · Jul 2024 – Aug 2024
- **Front-End Developer Intern** — CodSoft (Remote) · Oct 2024

## Featured Projects

| Project | What it is | Link |
|---|---|---|
| Junior Hub *(Team Lead)* | EdTech platform for students 11-18 — Next.js app, admin dashboard, .NET 9 backend, Python AI service | [org](https://github.com/junior-hub-eg) |
| EventHub *(Team Lead)* | Event-planning marketplace — web, backend, mobile (Flutter), AI assistant, QA | [org](https://github.com/Company-Training-Team2) |
| Fall Detection System | AI-powered IoT healthcare platform (FastAPI, React Native, TensorFlow/LSTM) | [repo](https://github.com/Aysha-Kassem/graduating-project) |
| Real-Time Collaborative Code Editor | Pair-programming platform, <200ms sync via Socket.IO + WebRTC | [repo](https://github.com/Aysha-Kassem/collaborative-code-editor) |
| ChefNear | Arabic home-food marketplace — wired real backend, admin panel, payments | [org](https://github.com/SpaceTech-Team-2) |
| Creative Industry | Bilingual (AR/EN) production site for a real Omani manufacturing client | [repo](https://github.com/Aysha-Kassem/Creative-Industry) |
| NPDFS Calculator | Clinical decision-support tool for diabetic foot risk scoring | [repo](https://github.com/Aysha-Kassem/NPDFS-Calculator) |
| Clothes Donation App | Full-stack Node/Express/MongoDB donation marketplace | [repo](https://github.com/Aysha-Kassem/clothes-donation-app) |

## Education

**B.Sc. in Computer Engineering** — Pharos University (PUA), in collaboration with KTH, Sweden · GPA 3.7/4.0 · July 2026
Advanced Tech Pathways: Front-End (Route Academy) · Full-Stack & Backend Tracks (Skills Dynamix)

## Languages

Arabic (Native) · English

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
