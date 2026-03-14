import Link from "next/link";
import { getPosts } from "../lib/data";

export default async function PostsList({ limit }) {
  const posts = await getPosts();
  const visible = typeof limit === "number" ? posts.slice(0, limit) : posts;

  return (
    <div className="grid gap-6">
      {visible.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          No posts yet. Add your first post from the admin dashboard.
        </p>
      ) : null}
      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((post) =>
          post.slug ? (
            <Link
              key={post.id}
              href={`/posts/${post.slug}`}
              className="group rounded-2xl border border-zinc-200 dark:border-zinc-700 overflow-hidden bg-white/80 dark:bg-zinc-900/50 shadow-sm"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src={post.cover_image_url || "/icon.png"}
                  alt={post.title}
                  className="h-40 w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5 grid gap-2">
                <div className="text-xs uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                  {post.category || "Story"}
                </div>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {post.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 max-h-16 overflow-hidden">
                  {post.summary || post.content?.slice(0, 120)}
                </p>
                <span className="text-xs text-zinc-500">
                  {post.published_at || ""}
                </span>
              </div>
            </Link>
          ) : null
        )}
      </div>
    </div>
  );
}
