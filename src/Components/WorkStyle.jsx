import { workStyleCards } from "../lib/site-content";
import Reveal from "./Reveal";

export default function WorkStyle() {
  return (
    <section className="grid gap-6">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Working Style
        </p>
        <h2 className="text-2xl font-semibold text-[var(--text)]">
          What it&apos;s like to work with me
        </h2>
        <p className="max-w-2xl text-sm text-[var(--muted)]">
          A simple trust section for collaborators, teams, and clients until
          formal testimonials are added.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {workStyleCards.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 90}
            className="hover-surface rounded-3xl border border-[var(--border)] bg-[var(--surface)]/92 p-6 shadow-sm"
          >
            <div className="mb-4 h-10 w-10 rounded-2xl bg-[var(--accent-soft)]" />
            <h3 className="text-lg font-semibold text-[var(--text)]">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              {item.description}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
