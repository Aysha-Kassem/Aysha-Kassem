import Link from "next/link";
import { iconMap } from "../lib/icon-map";
import { slugify } from "../lib/slugify";

export default function Education({
  items = [],
  limit,
  showViewAll = false,
  viewAllHref = "/education",
  variant = "compact",
} = {}) {
  const pinned = items.find((item) => item.isPinned);
  const others = items.filter((item) => !item.isPinned);
  const visibleOthers =
    typeof limit === "number" ? others.slice(0, limit) : others;
  const visibleItems = pinned ? [pinned, ...visibleOthers] : visibleOthers;

  return (
    <div className="grid gap-5">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Education
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="text-2xl font-semibold text-[var(--text)]">
            Education and Experience
          </h3>
          {showViewAll ? (
            <Link
              href={viewAllHref}
              className="text-sm font-semibold text-[var(--accent)]"
            >
              View all
            </Link>
          ) : null}
        </div>
        <p className="text-sm text-[var(--muted)]">
          A feed-style layout (like a Facebook post). If an item has images,
          they will appear in a single row like Stories & Certificates.
        </p>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">
          No education items yet. Add them to your database.
        </p>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        {visibleItems.map((item) => {
          const Icon = iconMap[item.icon_key] || null;
          const images =
            item.image_urls?.length > 0
              ? item.image_urls
              : item.image_url
              ? [item.image_url]
              : [];
          const visibleImages = images.slice(0, 4);
          const remaining = images.length - visibleImages.length;
          const slug = item.slug || slugify(item.title || "");
          const description =
            variant === "compact"
              ? item.description
              : item.description || item.content;

          return (
            <article
              key={item.id}
              className="reveal-up rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-5 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  {Icon ? <Icon className="text-xl" /> : null}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
                    {item.isPinned ? (
                      <span className="rounded-full bg-[var(--accent-soft)] px-2 py-1 text-[var(--accent)]">
                        Pinned
                      </span>
                    ) : null}
                    {item.date_range ? <span>{item.date_range}</span> : null}
                  </div>
                  <h4 className="mt-1 text-base font-semibold text-[var(--text)]">
                    {item.title}
                  </h4>
                  {item.subtitle ? (
                    <p className="text-sm text-[var(--muted)]">
                      {item.subtitle}
                    </p>
                  ) : null}
                </div>
              </div>

              {description ? (
                <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed">
                  {description}
                </p>
              ) : null}

              {images.length ? (
                <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                  {visibleImages.map((url, index) => {
                    const isOverlay = index === 3 && remaining > 0;
                    if (isOverlay) {
                      return (
                        <Link
                          key={`${item.id}-img-${index}`}
                          href={`/education/${slug}`}
                          className="relative shrink-0 overflow-hidden rounded-xl border border-[var(--border)]"
                        >
                          <img
                            src={url}
                            alt={`${item.title} certificate ${index + 1}`}
                            className="h-36 w-56 object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/55 text-sm font-semibold text-white">
                            +{remaining} image{remaining === 1 ? "" : "s"}
                          </div>
                        </Link>
                      );
                    }
                    return (
                      <a
                        key={`${item.id}-img-${index}`}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="shrink-0 overflow-hidden rounded-xl border border-[var(--border)]"
                      >
                        <img
                          src={url}
                          alt={`${item.title} certificate ${index + 1}`}
                          className="h-36 w-56 object-cover"
                        />
                      </a>
                    );
                  })}
                </div>
              ) : null}

              <div className="mt-4">
                <Link
                  href={`/education/${slug}`}
                  className="text-sm font-semibold text-[var(--accent)]"
                >
                  Read more
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
