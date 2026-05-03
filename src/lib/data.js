import { unstable_noStore as noStore } from "next/cache";
import { createServerClient } from "./supabase/server";

const hasSupabaseEnv =
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function prepareDatabaseRead() {
  noStore();

  if (!hasSupabaseEnv) {
    console.error(
      "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
    return null;
  }

  return createServerClient();
}

function logSupabaseError(source, error) {
  if (error) {
    console.error(`[Supabase:${source}]`, error.message);
  }
}

const safeData = (response) => (response?.data ? response.data : []);

export async function getSkills() {
  const supabase = prepareDatabaseRead();
  if (!supabase) return [];
  const response = await supabase
    .from("skills")
    .select("*")
    .order("order", { ascending: true });
  logSupabaseError("skills", response?.error);
  return safeData(response);
}

export async function getServices() {
  const supabase = prepareDatabaseRead();
  if (!supabase) return [];
  const response = await supabase
    .from("services")
    .select("*")
    .order("order", { ascending: true });
  logSupabaseError("services", response?.error);
  return safeData(response);
}

export async function getEducation() {
  const supabase = prepareDatabaseRead();
  if (!supabase) return [];
  const response = await supabase
    .from("education")
    .select("*")
    .order("sort_date", { ascending: false });
  logSupabaseError("education", response?.error);
  let items = safeData(response);
  if (response?.error || items.length === 0) {
    const fallback = await supabase
      .from("education")
      .select("*")
      .order("created_at", { ascending: false });
    logSupabaseError("education:fallback", fallback?.error);
    items = safeData(fallback);
  }
  const pinnedIndex = items.findIndex((item) =>
    (item.title || "").toLowerCase().includes("bachelor")
  );
  if (pinnedIndex === -1) {
    return items.map((item) => ({ ...item, isPinned: false }));
  }
  const pinned = { ...items[pinnedIndex], isPinned: true };
  const rest = items
    .filter((_, index) => index !== pinnedIndex)
    .map((item) => ({ ...item, isPinned: false }));
  return [pinned, ...rest];
}

export async function getProjects() {
  const supabase = prepareDatabaseRead();
  if (!supabase) return [];
  const response = await supabase
    .from("projects")
    .select("*")
    .order("order", { ascending: true })
    .order("created_at", { ascending: false });
  logSupabaseError("projects", response?.error);
  let items = safeData(response);
  if (response?.error || items.length === 0) {
    const fallback = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });
    logSupabaseError("projects:fallback", fallback?.error);
    items = safeData(fallback);
  }
  const pinnedIndex = items.findIndex((item) =>
    (item.title || "").toLowerCase().includes("fall detection system")
  );
  if (pinnedIndex === -1) {
    return items.map((item) => ({ ...item, isPinned: false }));
  }
  const pinned = { ...items[pinnedIndex], isPinned: true };
  const rest = items
    .filter((_, index) => index !== pinnedIndex)
    .map((item) => ({ ...item, isPinned: false }));
  return [pinned, ...rest];
}

export async function getPosts() {
  const supabase = prepareDatabaseRead();
  if (!supabase) return [];
  const response = await supabase
    .from("posts")
    .select("*")
    .order("published_at", { ascending: false });
  logSupabaseError("posts", response?.error);
  return safeData(response);
}

export async function getContentBlocks() {
  const supabase = prepareDatabaseRead();
  if (!supabase) return {};
  const response = await supabase
    .from("content_blocks")
    .select("*")
    .order("order", { ascending: true });
  logSupabaseError("content_blocks", response?.error);

  if (!response?.data) return {};

  return response.data.reduce((acc, item) => {
    acc[item.key] = item.value;
    return acc;
  }, {});
}

export async function getPostBySlug(slug) {
  const supabase = prepareDatabaseRead();
  if (!supabase) return null;
  const response = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single();
  logSupabaseError("posts:slug", response?.error);
  return response?.data ?? null;
}
