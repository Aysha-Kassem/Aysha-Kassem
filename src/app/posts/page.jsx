import PostsList from "../../sections/PostsList";

export const metadata = {
  title: "Posts",
};

export const revalidate = 60;

export default function Page() {
  return (
    <div className="grid gap-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-200">
          Posts & Updates
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Places I visited, certificates I earned, and stories from my journey.
        </p>
      </div>
      <PostsList />
    </div>
  );
}
