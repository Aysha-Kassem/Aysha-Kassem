import { formatDateRange } from "../lib/formatters";
import Reveal from "./Reveal";

export default function JourneyTimeline({ items = [] }) {
  const visibleItems = items.slice(0, 4);

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <section className="grid gap-5">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Journey
        </p>
        <h3 className="text-2xl font-semibold text-[var(--text)]">
          A clearer timeline of growth
        </h3>
        <p className="max-w-2xl text-sm text-[var(--muted)]">
          A quick snapshot of the milestones, study, and hands-on work shaping
          my path in software engineering.
        </p>
      </div>

      <div className="grid gap-4">
        {visibleItems.map((item, index) => (
          <Reveal
            key={`${item.title}-${index}`}
            delay={index * 80}
            className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]/92 p-5 shadow-sm"
          >
            <div className="grid gap-4 md:grid-cols-[180px_1fr]">
              <div>
                <div className="inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                  {formatDateRange(item.date_range || item.sort_date || "") ||
                    "Milestone"}
                </div>
              </div>
              <div className="grid gap-2">
                <h4 className="text-lg font-semibold text-[var(--text)]">
                  {item.title}
                </h4>
                {item.subtitle ? (
                  <p className="text-sm font-medium text-[var(--text)]/85">
                    {item.subtitle}
                  </p>
                ) : null}
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  {item.description || item.content || "More details available."}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
