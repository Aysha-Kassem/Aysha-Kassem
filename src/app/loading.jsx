export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12">
      <div className="grid gap-6">
        <div className="skeleton h-10 w-48 rounded-full" />
        <div className="skeleton h-6 w-72 rounded-full" />
        <div className="grid gap-4 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-5"
            >
              <div className="skeleton h-5 w-24 rounded-full" />
              <div className="mt-4 space-y-3">
                <div className="skeleton h-4 w-full rounded-full" />
                <div className="skeleton h-4 w-5/6 rounded-full" />
                <div className="skeleton h-4 w-3/5 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
