-- Refreshes the EventHub project card's description now that the full
-- details are in (SpaceTech training program, team-lead role, customer /
-- vendor / admin roles). Run in the Supabase SQL editor.
--
-- Safe to re-run. If you never ran update_projects_2026_02_eventhub.sql,
-- run that one first (or this UPDATE will simply match zero rows).

update public.projects
set description = 'Led a SpaceTech training program team building a luxury event-planning marketplace for customer, vendor, and admin roles, spanning a Next.js frontend, a .NET Clean Architecture backend, and an AI planning assistant. Worked as team lead: built the core frontend experience, connected the AI Planner into the frontend, and supported the backend team. Tech: Next.js, React, TypeScript, Tailwind CSS, Radix UI, Axios, .NET, C#.'
where title = 'EventHub';
