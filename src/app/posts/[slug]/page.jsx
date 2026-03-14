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
        <div className="text-xs uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-400">
          {post.category || "Story"}
        </div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-200">
          {post.title}
        </h1>
        <p className="text-sm text-zinc-500">{post.published_at}</p>
      </header>
      {post.cover_image_url ? (
        <img
          src={post.cover_image_url}
          alt={post.title}
          className="w-full max-h-[420px] object-cover rounded-2xl"
        />
      ) : null}
      {post.summary ? (
        <p className="text-lg text-zinc-700 dark:text-zinc-300">
          {post.summary}
        </p>
      ) : null}
      <div className="grid gap-4 text-zinc-700 dark:text-zinc-300">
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
