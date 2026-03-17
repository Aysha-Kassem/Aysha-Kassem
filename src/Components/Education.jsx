import { iconMap } from "../lib/icon-map";

import Link from "next/link";

export default function Education({
  items = [],
  limit,
  showViewAll = false,
  viewAllHref = "/education",
} = {}) {
  const pinned = items.find((item) => item.isPinned);
  const others = items.filter((item) => !item.isPinned);
  const visibleOthers = typeof limit === "number" ? others.slice(0, limit) : others;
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
          A feed-style layout (like a Facebook post). If an item has an image,
          it will be shown.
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

              {item.description ? (
                <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed">
                  {item.description}
                </p>
              ) : null}

              {item.image_url ? (
                <a
                  href={item.image_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 block overflow-hidden rounded-xl border border-[var(--border)]"
                >
                  <img
                    src={item.image_url}
                    alt={`${item.title} certificate`}
                    className="h-56 w-full object-cover"
                  />
                </a>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
