import Link from "next/link";
import { getPosts } from "../lib/data";

export default async function PostsList({ limit }) {
  const posts = await getPosts();
  const visible = typeof limit === "number" ? posts.slice(0, limit) : posts;

  return (
    <div className="grid gap-6">
      {visible.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">
          No posts yet. Add your first post to your database.
        </p>
      ) : null}
      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((post) =>
          post.slug ? (
            <article
              key={post.id}
              className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-40 overflow-hidden">
                {post.cover_image_url ? (
                  <a
                    href={post.cover_image_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={post.cover_image_url}
                      alt={post.title}
                      className="h-40 w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </a>
                ) : (
                  <div className="h-40 w-full bg-[linear-gradient(135deg,rgba(15,118,110,0.25),rgba(245,158,11,0.25))]" />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)]/70 via-transparent to-transparent" />
              </div>
              <div className="grid gap-2 p-5">
                <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  {post.category || "Story"}
                </div>
                <Link
                  href={`/posts/${post.slug}`}
                  className="text-lg font-semibold text-[var(--text)] hover:text-[var(--accent)]"
                >
                  {post.title}
                </Link>
                <p className="text-sm text-[var(--muted)] max-h-16 overflow-hidden">
                  {post.summary || post.content?.slice(0, 120)}
                </p>
                <span className="text-xs text-[var(--muted)]">
                  {post.published_at || ""}
                </span>
              </div>
            </article>
          ) : null
        )}
      </div>
    </div>
  );
}
