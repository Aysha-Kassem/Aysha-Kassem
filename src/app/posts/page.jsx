import PostsList from "../../sections/PostsList";
import Reveal from "../../Components/Reveal";
import { buildMetadata } from "../../lib/seo";

export const metadata = buildMetadata({
  title: "Posts, Certificates, and Developer Updates",
  description:
    "Read developer updates, certificates, learning milestones, and journey notes from Aysha Kassem across frontend and full stack development.",
  path: "/posts",
  keywords: [
    "Developer Blog",
    "Frontend Learning Journey",
    "Certificates and Posts",
  ],
});

export const revalidate = 60;

export default function Page() {
  return (
    <div className="grid gap-8">
      <Reveal className="space-y-2 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/92 p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Posts
        </p>
        <h1 className="text-3xl font-semibold text-[var(--text)]">
          Posts & Updates
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Places I visited, certificates I earned, and stories from my journey.
        </p>
      </Reveal>
      <PostsList />
    </div>
  );
}
