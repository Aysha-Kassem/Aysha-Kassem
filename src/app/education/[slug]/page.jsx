import { notFound } from "next/navigation";
import Link from "next/link";
import { HiArrowLongRight } from "react-icons/hi2";
import { formatDateRange } from "../../../lib/formatters";
import { slugify } from "../../../lib/slugify";
import { getEducation } from "../../../lib/data";
import Reveal from "../../../Components/Reveal";
import { buildMetadata } from "../../../lib/seo";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const items = await getEducation();
  const item = items.find((entry) => {
    const slug = entry.slug || slugify(entry.title || "");
    return slug === params.slug;
  });

  if (!item) {
    return {
      title: "Entry not found",
    };
  }

  return buildMetadata({
    title: item.title,
    description:
      item.description ||
      item.subtitle ||
      "Education, certification, or work experience entry from Aysha Kassem.",
    path: `/education/${params.slug}`,
    keywords: [
      item.title,
      item.subtitle || "Education",
      "Software Engineering",
    ],
  });
}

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
      <Reveal className="section-surface-b space-y-4 rounded-[36px] border border-[var(--border)] bg-[var(--surface)]/92 p-6 shadow-sm">
        <Link
          href="/education"
          className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]"
        >
          ← Back to education
        </Link>
        <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
          {formatDateRange(item.date_range) || "Education"}
        </div>
        <h1 className="text-3xl font-semibold text-[var(--text)]">
          {item.title}
        </h1>
        {item.subtitle ? (
          <p className="text-sm text-[var(--muted)]">{item.subtitle}</p>
        ) : null}
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/92 p-5 text-sm leading-relaxed text-[var(--muted)]">
            A structured detail view for education, training, and work
            milestones with a calmer editorial presentation.
          </div>
          <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface-muted)]/90 p-5">
            <div className="grid gap-3">
              <div className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
                Milestone View
              </div>
              <div className="h-2 w-20 rounded-full bg-[var(--text)]/10" />
              <div className="h-2 w-4/5 rounded-full bg-[var(--text)]/10" />
              <div className="h-2 w-full rounded-full bg-[var(--text)]/10" />
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                Review the full entry
                <HiArrowLongRight className="icon-shift" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {paragraphs.length ? (
        <Reveal className="grid gap-4 rounded-[30px] border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-[var(--muted)] shadow-sm">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </Reveal>
      ) : null}

      {images.length ? (
        <Reveal className="grid gap-4 lg:grid-cols-2">
          {images.map((url, index) => (
            <figure
              key={`${item.id}-detail-${index}`}
              className="hover-surface overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface-muted)]"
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
        </Reveal>
      ) : null}
    </article>
  );
}
