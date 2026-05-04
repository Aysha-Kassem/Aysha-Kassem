"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FaBriefcase, FaGraduationCap, FaLayerGroup } from "react-icons/fa6";
import { HiMiniAcademicCap } from "react-icons/hi2";
import { formatDateRange } from "../lib/formatters";
import { iconMap } from "../lib/icon-map";
import { slugify } from "../lib/slugify";
import Reveal from "./Reveal";

const FILTERS = [
  { key: "all", label: "All", icon: FaLayerGroup },
  { key: "education", label: "Education", icon: FaGraduationCap },
  {
    key: "training",
    label: "Training & Certifications",
    icon: HiMiniAcademicCap,
  },
  { key: "work", label: "Work Experience", icon: FaBriefcase },
];

const FILTER_STYLES = {
  education: {
    label: "Education",
    badgeClass:
      "bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300",
    iconWrapClass:
      "bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300",
    buttonClass:
      "border-sky-200 bg-sky-50 text-sky-700 hover:border-sky-300 dark:border-sky-900 dark:bg-sky-950/50 dark:text-sky-300",
  },
  training: {
    label: "Training & Certifications",
    badgeClass:
      "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    iconWrapClass:
      "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    buttonClass:
      "border-amber-200 bg-amber-50 text-amber-700 hover:border-amber-300 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300",
  },
  work: {
    label: "Work Experience",
    badgeClass:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    iconWrapClass:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    buttonClass:
      "border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300",
  },
};

function classifyEducationItem(item) {
  const haystack = [
    item.title,
    item.subtitle,
    item.description,
    item.content,
    item.icon_key,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (
    haystack.includes("intern") ||
    haystack.includes("work experience") ||
    haystack.includes("remote") ||
    haystack.includes("developer")
  ) {
    return "work";
  }

  if (
    haystack.includes("training") ||
    haystack.includes("certification") ||
    haystack.includes("track") ||
    haystack.includes("academy") ||
    haystack.includes("course")
  ) {
    return "training";
  }

  return "education";
}

export default function Education({
  items = [],
  limit,
  showViewAll = false,
  viewAllHref = "/education",
  variant = "compact",
  showFilters = true,
} = {}) {
  const [activeFilter, setActiveFilter] = useState("all");

  const normalizedItems = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        filterType: classifyEducationItem(item),
      })),
    [items]
  );

  const filteredItems = useMemo(() => {
    const pool =
      activeFilter === "all"
        ? normalizedItems
        : normalizedItems.filter((item) => item.filterType === activeFilter);

    const pinned = pool.find((item) => item.isPinned);
    const others = pool.filter((item) => !item.isPinned);
    const visibleOthers =
      typeof limit === "number" ? others.slice(0, limit) : others;

    return pinned ? [pinned, ...visibleOthers] : visibleOthers;
  }, [activeFilter, limit, normalizedItems]);

  const filterCounts = useMemo(() => {
    return FILTERS.reduce((acc, filter) => {
      acc[filter.key] =
        filter.key === "all"
          ? normalizedItems.length
          : normalizedItems.filter((item) => item.filterType === filter.key)
              .length;
      return acc;
    }, {});
  }, [normalizedItems]);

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

      {showFilters ? (
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => (
            (() => {
              const FilterIcon = filter.icon;
              const style =
                filter.key === "all"
                  ? null
                  : FILTER_STYLES[filter.key] || FILTER_STYLES.education;

              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    activeFilter === filter.key
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                      : style
                      ? style.buttonClass
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  }`}
                >
                  <FilterIcon className="text-sm" />
                  {filter.label}
                  <span className="ml-2 text-xs opacity-80">
                    {filterCounts[filter.key] ?? 0}
                  </span>
                </button>
              );
            })()
          ))}
        </div>
      ) : null}

      {items.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">
          No education items yet. Add them to your database.
        </p>
      ) : null}

      {items.length > 0 && filteredItems.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">
          No items match this filter yet.
        </p>
      ) : null}

      <div
        key={activeFilter}
        className="reveal-in grid gap-4 lg:grid-cols-2 lg:items-start"
      >
        {filteredItems.map((item, index) => {
          const Icon = iconMap[item.icon_key] || null;
          const filterStyle =
            FILTER_STYLES[item.filterType] || FILTER_STYLES.education;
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
            <Reveal
              as="article"
              key={item.id}
              delay={index * 90}
              className="hover-surface rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-5 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${filterStyle.iconWrapClass}`}
                >
                  {Icon ? <Icon className="text-xl" /> : null}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
                    <span
                      className={`rounded-full px-2.5 py-1 font-semibold ${filterStyle.badgeClass}`}
                    >
                      {filterStyle.label}
                    </span>
                    {item.isPinned ? (
                      <span className="rounded-full bg-[var(--accent-soft)] px-2 py-1 text-[var(--accent)]">
                        Pinned
                      </span>
                    ) : null}
                    {item.date_range ? (
                      <span>{formatDateRange(item.date_range)}</span>
                    ) : null}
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
                            className="h-36 w-56 object-cover transition duration-500 hover:scale-105"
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
                          className="h-36 w-56 object-cover transition duration-500 hover:scale-105"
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
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
