import PostsList from "./PostsList";
import Link from "next/link";

export default function PostsPreview() {
  return (
    <section className="grid gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-200">
          Stories & Certificates <hr />
        </h2>
        <Link
          href="/posts"
          className="text-sm font-semibold text-emerald-600 dark:text-emerald-400"
        >
          View all
        </Link>
      </div>
      <PostsList limit={4} />
    </section>
  );
}
