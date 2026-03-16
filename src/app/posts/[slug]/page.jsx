import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "../../../lib/data";

export const revalidate = 60;

export default async function Page({ params }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const paragraphs = post.content
    ? post.content.split("\n").filter(Boolean)
    : [];

  const images =
    post.image_urls?.length > 0
      ? post.image_urls
      : post.cover_image_url
      ? [post.cover_image_url]
      : [];
  const visibleImages = images.slice(0, 10);

  return (
    <article className="grid gap-8">
      <header className="space-y-3">
        <Link
          href="/posts"
          className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]"
        >
          ← Back to posts
        </Link>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
            AK
          </div>
          <div>
            <div className="text-sm font-semibold text-[var(--text)]">
              Aysha Kassem
            </div>
            <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              {post.category || "Story"} · {post.published_at}
            </div>
          </div>
        </div>
        <h1 className="text-3xl font-semibold text-[var(--text)]">
          {post.title}
        </h1>
      </header>

      {post.summary ? (
        <p className="text-lg text-[var(--muted)]">{post.summary}</p>
      ) : null}

      <div className="grid gap-4 text-[var(--muted)]">
        {paragraphs.length ? (
          paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))
        ) : (
          <p>{post.content}</p>
        )}
      </div>

      {visibleImages.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {visibleImages.map((url, index) => (
            <a
              key={`${post.id}-detail-${index}`}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]"
            >
              <img
                src={url}
                alt={`${post.title} image ${index + 1}`}
                className="w-full h-auto object-contain"
              />
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}
