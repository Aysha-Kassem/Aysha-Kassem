import PostsList from "../../sections/PostsList";

export const metadata = {
  title: "Posts",
};

export const revalidate = 60;

export default function Page() {
  return (
    <div className="grid gap-8">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Posts
        </p>
        <h1 className="text-3xl font-semibold text-[var(--text)]">
          Posts & Updates
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Places I visited, certificates I earned, and stories from my journey.
        </p>
      </div>
      <PostsList />
    </div>
  );
}
