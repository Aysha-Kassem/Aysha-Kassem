import PostsList from "./PostsList";
import Link from "next/link";

export default function PostsPreview() {
  return (
    <section className="grid gap-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
            Posts
          </p>
          <h2 className="text-2xl font-semibold text-[var(--text)]">
            Stories & Certificates
          </h2>
        </div>
        <Link
          href="/posts"
          className="text-sm font-semibold text-[var(--accent)]"
        >
          View all
        </Link>
      </div>
      <PostsList limit={4} />
    </section>
  );
}
