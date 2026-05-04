import Reveal from "./Reveal";

export default function SectionIntro({
  index,
  eyebrow,
  title,
  description,
  action,
  className = "",
}) {
  return (
    <Reveal className={`grid gap-4 ${className}`}>
      <div className="flex items-start gap-4">
        {index ? (
          <div className="hidden min-w-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-3 text-xs font-semibold tracking-[0.3em] text-[var(--accent)] md:flex">
            {index}
          </div>
        ) : null}
        <div className="grid flex-1 gap-3">
          <div className="h-px w-16 bg-[var(--accent)]/50" />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              {eyebrow ? (
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
                  {eyebrow}
                </p>
              ) : null}
              <h2 className="text-3xl font-semibold leading-tight text-[var(--text)]">
                {title}
              </h2>
              {description ? (
                <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                  {description}
                </p>
              ) : null}
            </div>
            {action ? <div>{action}</div> : null}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
