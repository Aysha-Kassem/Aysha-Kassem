export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12">
      <div className="grid gap-6">
        <div className="h-10 w-48 rounded-full bg-[var(--surface-muted)] animate-pulse" />
        <div className="h-6 w-72 rounded-full bg-[var(--surface-muted)] animate-pulse" />
        <div className="grid gap-4 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-28 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
