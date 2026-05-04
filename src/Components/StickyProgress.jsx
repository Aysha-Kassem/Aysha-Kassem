"use client";

import { useEffect, useState } from "react";

export default function StickyProgress({ items = [] }) {
  const [activeId, setActiveId] = useState(items[0]?.id || "");

  useEffect(() => {
    if (!items.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.2, 0.45, 0.7],
      }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  return (
    <aside className="pointer-events-none fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <div className="pointer-events-auto grid gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-4 backdrop-blur">
        {items.map((item, index) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[var(--muted)]"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full border transition ${
                  isActive
                    ? "border-[var(--accent)] bg-[var(--accent)] shadow-[0_0_0_6px_rgba(13,148,136,0.14)]"
                    : "border-[var(--border)] bg-transparent group-hover:border-[var(--accent)]"
                }`}
              />
              <span className={isActive ? "text-[var(--text)]" : ""}>
                {String(index + 1).padStart(2, "0")}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
