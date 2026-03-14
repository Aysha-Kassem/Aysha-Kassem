"use client";

import { useEffect, useMemo, useState } from "react";
import supabase from "../../lib/supabase/client";
import AdminCollection from "./AdminCollection";
import { slugify } from "../../lib/slugify";

const skillIconOptions = [
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "javascript", label: "JavaScript" },
  { value: "bootstrap", label: "Bootstrap" },
  { value: "tailwind", label: "Tailwind" },
  { value: "react", label: "React" },
  { value: "reactrouter", label: "React Router" },
  { value: "redux", label: "Redux" },
  { value: "git", label: "Git" },
  { value: "github", label: "GitHub" },
  { value: "mysql", label: "MySQL" },
  { value: "c", label: "C/C++" },
  { value: "java", label: "Java" },
  { value: "python", label: "Python" },
  { value: "word", label: "Word" },
  { value: "powerpoint", label: "PowerPoint" },
  { value: "excel", label: "Excel" },
];

const serviceIconOptions = [
  { value: "monitor", label: "Monitor" },
  { value: "work", label: "Work" },
  { value: "school", label: "School" },
  { value: "location", label: "Location" },
];

const educationIconOptions = [
  { value: "school", label: "School" },
  { value: "work", label: "Work" },
  { value: "location", label: "Location" },
];

export default function AdminDashboard() {
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
  const hasSupabaseEnv =
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let subscription;

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecking(false);
    });

    const { data } = supabase.auth.onAuthStateChange((_, nextSession) => {
      setSession(nextSession);
    });

    subscription = data.subscription;

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/admin`,
      },
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const isAuthorized = useMemo(() => {
    if (!session?.user?.email || !adminEmail) return false;
    return session.user.email.toLowerCase() === adminEmail.toLowerCase();
  }, [session, adminEmail]);

  if (!hasSupabaseEnv) {
    return (
      <div className="text-sm text-zinc-600">
        Missing Supabase environment variables. Please set
        `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
      </div>
    );
  }

  if (!adminEmail) {
    return (
      <div className="text-sm text-zinc-600">
        Missing `NEXT_PUBLIC_ADMIN_EMAIL`. Add your admin email to enable
        dashboard access.
      </div>
    );
  }

  if (checking) {
    return <div className="text-sm text-zinc-500">Checking session...</div>;
  }

  if (!session) {
    return (
      <div className="grid gap-4 max-w-xl">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-sm text-zinc-600">
          Sign in with your Google account to manage your portfolio content.
        </p>
        <button
          onClick={handleLogin}
          className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 w-fit"
        >
          Sign in with Google
        </button>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="grid gap-4 max-w-xl">
        <h1 className="text-2xl font-bold">Access denied</h1>
        <p className="text-sm text-zinc-600">
          You are signed in as {session.user.email}, but this email is not
          authorized.
        </p>
        <button
          onClick={handleLogout}
          className="px-4 py-2 rounded-lg border border-zinc-200 w-fit"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-8">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            Admin Dashboard
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Signed in as {session.user.email}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700"
        >
          Sign out
        </button>
      </header>

      <AdminCollection
        title="Skills"
        description="Add skills and group them by category (e.g., Web, Languages, Tools)."
        table="skills"
        displayField="title"
        subtitleField="category"
        beforeSave={(payload, { items }) => ({
          ...payload,
          order: payload.order || items.length + 1,
        })}
        fields={[
          { name: "title", label: "Skill title" },
          { name: "category", label: "Category" },
          {
            name: "icon_key",
            label: "Icon",
            type: "select",
            options: skillIconOptions,
          },
          { name: "order", label: "Order", type: "number" },
        ]}
        defaultValues={{
          title: "",
          category: "Web",
          icon_key: "react",
          order: 1,
        }}
      />

      <AdminCollection
        title="Services"
        description="Show what you can help clients with."
        table="services"
        displayField="title"
        beforeSave={(payload, { items }) => ({
          ...payload,
          order: payload.order || items.length + 1,
        })}
        fields={[
          { name: "title", label: "Service title" },
          { name: "description", label: "Description", type: "textarea" },
          {
            name: "icon_key",
            label: "Icon",
            type: "select",
            options: serviceIconOptions,
          },
          { name: "order", label: "Order", type: "number" },
        ]}
        defaultValues={{
          title: "",
          description: "",
          icon_key: "monitor",
          order: 1,
        }}
      />

      <AdminCollection
        title="Education & Experience"
        description="Add studies, courses, or work experiences."
        table="education"
        displayField="title"
        subtitleField="date_range"
        beforeSave={(payload, { items }) => ({
          ...payload,
          order: payload.order || items.length + 1,
        })}
        fields={[
          { name: "title", label: "Title" },
          { name: "subtitle", label: "Subtitle / Institution" },
          { name: "date_range", label: "Date range" },
          { name: "description", label: "Description", type: "textarea" },
          { name: "image_url", label: "Image URL" },
          {
            name: "icon_key",
            label: "Icon",
            type: "select",
            options: educationIconOptions,
          },
          { name: "order", label: "Order", type: "number" },
        ]}
        defaultValues={{
          title: "",
          subtitle: "",
          date_range: "",
          description: "",
          image_url: "",
          icon_key: "school",
          order: 1,
        }}
      />

      <AdminCollection
        title="Projects"
        description="Keep your portfolio projects up to date."
        table="projects"
        displayField="title"
        subtitleField="live_url"
        beforeSave={(payload, { items }) => ({
          ...payload,
          order: payload.order || items.length + 1,
        })}
        fields={[
          { name: "title", label: "Title" },
          { name: "description", label: "Description", type: "textarea" },
          { name: "image_url", label: "Image URL" },
          { name: "live_url", label: "Live URL" },
          { name: "repo_url", label: "GitHub URL" },
          { name: "order", label: "Order", type: "number" },
        ]}
        defaultValues={{
          title: "",
          description: "",
          image_url: "",
          live_url: "",
          repo_url: "",
          order: 1,
        }}
      />

      <AdminCollection
        title="Posts"
        description="Share travel stories, certificates, and personal updates."
        table="posts"
        displayField="title"
        subtitleField="published_at"
        sortBy={{ column: "published_at", ascending: false }}
        fields={[
          { name: "title", label: "Title" },
          { name: "slug", label: "Slug" },
          { name: "summary", label: "Summary", type: "textarea" },
          { name: "content", label: "Content", type: "textarea", rows: 6 },
          { name: "category", label: "Category" },
          { name: "cover_image_url", label: "Cover image URL" },
          { name: "published_at", label: "Published date", type: "date" },
        ]}
        defaultValues={{
          title: "",
          slug: "",
          summary: "",
          content: "",
          category: "",
          cover_image_url: "",
          published_at: "",
        }}
        beforeSave={(payload) => {
          const nextPayload = { ...payload };
          if (!nextPayload.slug && nextPayload.title) {
            nextPayload.slug = slugify(nextPayload.title);
          }
          if (!nextPayload.published_at) {
            nextPayload.published_at = new Date().toISOString().slice(0, 10);
          }
          return nextPayload;
        }}
      />

      <AdminCollection
        title="Page Text"
        description="Edit the main page text by key (e.g., hero_title, about_paragraph_1)."
        table="content_blocks"
        displayField="key"
        subtitleField="group_name"
        sortBy={{ column: "order", ascending: true }}
        fields={[
          { name: "key", label: "Key" },
          { name: "value", label: "Value", type: "textarea", rows: 3 },
          { name: "group_name", label: "Group" },
          { name: "order", label: "Order", type: "number" },
        ]}
        defaultValues={{
          key: "",
          value: "",
          group_name: "home",
          order: 1,
        }}
        beforeSave={(payload, { items }) => ({
          ...payload,
          order: payload.order || items.length + 1,
        })}
      />
    </div>
  );
}
