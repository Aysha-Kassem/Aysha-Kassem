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

  return (
    <article className="grid gap-8">
      <header className="space-y-3">
        <Link
          href="/posts"
          className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]"
        >
          ← Back to posts
        </Link>
        <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
          {post.category || "Story"}
        </div>
        <h1 className="text-3xl font-semibold text-[var(--text)]">
          {post.title}
        </h1>
        <p className="text-sm text-[var(--muted)]">{post.published_at}</p>
      </header>
      {post.cover_image_url ? (
        <a href={post.cover_image_url} target="_blank" rel="noreferrer">
          <img
            src={post.cover_image_url}
            alt={post.title}
            className="w-full max-h-[420px] object-cover rounded-2xl border border-[var(--border)]"
          />
        </a>
      ) : null}
      {post.summary ? (
        <p className="text-lg text-[var(--muted)]">
          {post.summary}
        </p>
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
    </article>
  );
}
