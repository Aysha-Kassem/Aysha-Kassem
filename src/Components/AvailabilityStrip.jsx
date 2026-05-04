import { availabilityDetails } from "../lib/site-content";
import Reveal from "./Reveal";

export default function AvailabilityStrip({ stats = [] }) {
  const details = [
    { label: "Status", value: "Available now" },
    { label: "Response", value: availabilityDetails.responseTime },
    { label: "Location", value: availabilityDetails.location },
  ];

  return (
    <section className="grid gap-4">
      <Reveal className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/92 p-5 shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
              Availability
            </p>
            <h2 className="text-2xl font-semibold text-[var(--text)]">
              Ready for thoughtful products and hands-on execution
            </h2>
            <p className="max-w-3xl text-sm text-[var(--muted)]">
              {availabilityDetails.status}
            </p>
          </div>
          <div className="grid gap-2 text-sm text-[var(--muted)] lg:max-w-sm">
            {details.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3"
              >
                <span className="mr-2 text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                  {item.label}
                </span>
                <span>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => (
          <Reveal
            key={item.label}
            delay={index * 80}
            className="hover-surface rounded-2xl border border-[var(--border)] bg-[var(--surface)]/88 p-5 shadow-sm"
          >
            <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              {item.label}
            </div>
            <div className="mt-2 text-2xl font-semibold text-[var(--text)]">
              {item.value}
            </div>
            <p className="mt-2 text-sm text-[var(--muted)]">{item.detail}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
