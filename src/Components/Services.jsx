import { iconMap } from "../lib/icon-map";
import Reveal from "./Reveal";

export default function Services({ services = [] }) {
  return (
    <div className="grid gap-5">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Services
        </p>
        <h3 className="text-2xl font-semibold text-[var(--text)]">
          How I Can Help
        </h3>
        <p className="text-sm text-[var(--muted)]">
          End-to-end web development: polished UI, reliable APIs, and solid
          backend foundations.
        </p>
      </div>
      {services.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">
          No services yet. Add them to your database.
        </p>
      ) : null}
      <div className="grid gap-5 lg:grid-cols-2">
        {services.map((service, index) => {
          const Icon = iconMap[service.icon_key] || iconMap.monitor;
          return (
            <Reveal
              key={service.id}
              delay={index * 90}
              className="hover-surface group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-sm"
            >
              <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[var(--accent-soft)]/40 blur-2xl" />
              <div className="relative grid gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-muted)] text-[var(--accent)]">
                  <Icon className="size-6" />
                </span>
                <h4 className="text-lg font-semibold text-[var(--text)]">
                  {service.title}
                </h4>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
