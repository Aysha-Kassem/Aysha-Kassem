import { createServerClient } from "./supabase/server";

const hasSupabaseEnv =
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const safeData = (response) => (response?.data ? response.data : []);

export async function getSkills() {
  if (!hasSupabaseEnv) return [];
  const supabase = createServerClient();
  const response = await supabase
    .from("skills")
    .select("*")
    .order("order", { ascending: true });
  return safeData(response);
}

export async function getServices() {
  if (!hasSupabaseEnv) return [];
  const supabase = createServerClient();
  const response = await supabase
    .from("services")
    .select("*")
    .order("order", { ascending: true });
  return safeData(response);
}

export async function getEducation() {
  if (!hasSupabaseEnv) return [];
  const supabase = createServerClient();
  const response = await supabase
    .from("education")
    .select("*")
    .order("sort_date", { ascending: false });
  let items = safeData(response);
  if (response?.error || items.length === 0) {
    const fallback = await supabase
      .from("education")
      .select("*")
      .order("created_at", { ascending: false });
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
  if (!hasSupabaseEnv) return [];
  const supabase = createServerClient();
  const response = await supabase
    .from("projects")
    .select("*")
    .order("order", { ascending: true })
    .order("created_at", { ascending: false });
  let items = safeData(response);
  if (response?.error || items.length === 0) {
    const fallback = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });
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
  if (!hasSupabaseEnv) return [];
  const supabase = createServerClient();
  const response = await supabase
    .from("posts")
    .select("*")
    .order("published_at", { ascending: false });
  return safeData(response);
}

export async function getContentBlocks() {
  if (!hasSupabaseEnv) return {};
  const supabase = createServerClient();
  const response = await supabase
    .from("content_blocks")
    .select("*")
    .order("order", { ascending: true });

  if (!response?.data) return {};

  return response.data.reduce((acc, item) => {
    acc[item.key] = item.value;
    return acc;
  }, {});
}

export async function getPostBySlug(slug) {
  if (!hasSupabaseEnv) return null;
  const supabase = createServerClient();
  const response = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single();
  return response?.data ?? null;
}
