import { notFound } from "next/navigation";
import Link from "next/link";
import { slugify } from "../../../lib/slugify";
import { getEducation } from "../../../lib/data";

export const revalidate = 60;

export default async function Page({ params }) {
  const items = await getEducation();
  const item = items.find((entry) => {
    const slug = entry.slug || slugify(entry.title || "");
    return slug === params.slug;
  });

  if (!item) {
    notFound();
  }

  const images =
    item.image_urls?.length > 0
      ? item.image_urls
      : item.image_url
      ? [item.image_url]
      : [];
  const captions = Array.isArray(item.image_captions)
    ? item.image_captions
    : [];
  const paragraphs = item.content
    ? item.content.split("\n").filter(Boolean)
    : item.description
    ? [item.description]
    : [];

  return (
    <article className="grid gap-8">
      <header className="space-y-3">
        <Link
          href="/education"
          className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]"
        >
          ← Back to education
        </Link>
        <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
          {item.date_range || "Education"}
        </div>
        <h1 className="text-3xl font-semibold text-[var(--text)]">
          {item.title}
        </h1>
        {item.subtitle ? (
          <p className="text-sm text-[var(--muted)]">{item.subtitle}</p>
        ) : null}
      </header>

      {paragraphs.length ? (
        <div className="grid gap-4 text-[var(--muted)]">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      ) : null}

      {images.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {images.map((url, index) => (
            <figure
              key={`${item.id}-detail-${index}`}
              className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]"
            >
              <a href={url} target="_blank" rel="noreferrer">
                <img
                  src={url}
                  alt={`${item.title} certificate ${index + 1}`}
                  className="w-full h-auto object-contain"
                />
              </a>
              {captions[index] ? (
                <figcaption className="px-4 py-3 text-sm text-[var(--muted)]">
                  {captions[index]}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      ) : null}
    </article>
  );
}
