import Link from "next/link";
import { caseStudyHighlights } from "../lib/site-content";
import Reveal from "./Reveal";

export default function CaseStudies() {
  return (
    <section className="grid gap-6">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Deep Dives
        </p>
        <h2 className="text-2xl font-semibold text-[var(--text)]">
          Case studies that show how I think
        </h2>
        <p className="max-w-2xl text-sm text-[var(--muted)]">
          Beyond project cards, these summaries highlight the challenge,
          engineering approach, and result behind selected work.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {caseStudyHighlights.map((item, index) => (
          <Reveal
            key={item.slug}
            delay={index * 90}
            className="hover-surface rounded-3xl border border-[var(--border)] bg-[var(--surface)]/94 p-6 shadow-sm"
          >
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
              {item.eyebrow}
            </p>
            <h3 className="mt-3 text-xl font-semibold text-[var(--text)]">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              {item.summary}
            </p>
            <div className="mt-5 grid gap-3">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-4">
                <div className="text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                  Challenge
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {item.challenge}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-4">
                <div className="text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                  Outcome
                </div>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {item.outcome}
                </p>
              </div>
            </div>
            <Link
              href={`/projectes/${item.slug}`}
              className="link-underline mt-5 inline-flex text-sm font-semibold text-[var(--accent)]"
            >
              Read the full case study
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
