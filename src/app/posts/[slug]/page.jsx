import Link from "next/link";
import { notFound } from "next/navigation";
import { HiArrowLongRight } from "react-icons/hi2";
import { getPostBySlug } from "../../../lib/data";
import { formatDisplayDate } from "../../../lib/formatters";
import Reveal from "../../../Components/Reveal";
import { buildMetadata } from "../../../lib/seo";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return {
      title: "Post not found",
    };
  }

  return buildMetadata({
    title: post.title,
    description:
      post.summary ||
      "Developer notes, certificates, and learning updates from Aysha Kassem.",
    path: `/posts/${params.slug}`,
    type: "article",
    keywords: [
      post.title,
      post.category || "Developer Post",
      "Frontend Developer Blog",
    ],
  });
}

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
      <Reveal className="section-surface-a space-y-4 rounded-[36px] border border-[var(--border)] bg-[var(--surface)]/92 p-6 shadow-sm">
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
              {post.category || "Story"} ·{" "}
              {formatDisplayDate(post.published_at, {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </div>
          </div>
        </div>
        <h1 className="text-3xl font-semibold text-[var(--text)]">
          {post.title}
        </h1>
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/92 p-5 text-sm leading-relaxed text-[var(--muted)]">
            A journal-style entry that captures a milestone, certificate, or
            learning moment in a cleaner editorial layout.
          </div>
          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface-muted)]/90 p-5">
            <div className="grid gap-3">
              <div className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
                Reading Flow
              </div>
              <div className="h-2 w-24 rounded-full bg-[var(--text)]/10" />
              <div className="h-2 w-full rounded-full bg-[var(--text)]/10" />
              <div className="h-2 w-3/4 rounded-full bg-[var(--text)]/10" />
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                Continue through the story
                <HiArrowLongRight className="icon-shift" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {post.summary ? (
        <Reveal className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/88 p-5 text-lg text-[var(--muted)] shadow-sm">
          {post.summary}
        </Reveal>
      ) : null}

      <Reveal className="grid gap-4 rounded-[30px] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-[var(--muted)] shadow-sm">
        {paragraphs.length ? (
          paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))
        ) : (
          <p>{post.content}</p>
        )}
      </Reveal>

      {visibleImages.length ? (
        <Reveal className="grid gap-4 lg:grid-cols-2">
          {visibleImages.map((url, index) => (
            <a
              key={`${post.id}-detail-${index}`}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="hover-surface overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface-muted)]"
            >
              <img
                src={url}
                alt={`${post.title} image ${index + 1}`}
                className="w-full h-auto object-contain"
              />
            </a>
          ))}
        </Reveal>
      ) : null}
    </article>
  );
}
