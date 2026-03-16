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
      <div className="grid gap-6">
        {visible.map((post) =>
          post.slug ? (
            <article
              key={post.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
                  AK
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[var(--text)]">
                    Aysha Kassem
                    <span className="text-xs font-normal text-[var(--muted)]">
                      · {post.published_at || "Today"}
                    </span>
                  </div>
                  <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                    {post.category || "Story"}
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <Link
                  href={`/posts/${post.slug}`}
                  className="text-lg font-semibold text-[var(--text)] hover:text-[var(--accent)]"
                >
                  {post.title}
                </Link>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {post.summary ||
                    (post.content ? `${post.content.slice(0, 240)}...` : "")}
                </p>
              </div>

              {(() => {
                const images =
                  post.image_urls?.length > 0
                    ? post.image_urls
                    : post.cover_image_url
                    ? [post.cover_image_url]
                    : [];
                const visibleImages = images.slice(0, 10);
                if (visibleImages.length === 0) return null;
                return (
                  <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleImages.map((url, index) => (
                      <a
                        key={`${post.id}-img-${index}`}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="overflow-hidden rounded-xl border border-[var(--border)]"
                      >
                        <img
                          src={url}
                          alt={`${post.title} image ${index + 1}`}
                          className="h-44 w-full object-cover"
                        />
                      </a>
                    ))}
                  </div>
                );
              })()}

              <div className="mt-4">
                <Link
                  href={`/posts/${post.slug}`}
                  className="text-sm font-semibold text-[var(--accent)]"
                >
                  Read more
                </Link>
              </div>
            </article>
          ) : null
        )}
      </div>
    </div>
  );
}
