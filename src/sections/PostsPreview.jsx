import PostsList from "./PostsList";
import Link from "next/link";
import SectionIntro from "../Components/SectionIntro";

export default function PostsPreview() {
  return (
    <section className="grid gap-6">
      <SectionIntro
        index="05"
        eyebrow="Stories"
        title="Certificates, milestones, and moments worth keeping"
        description="A lighter section that captures progress, learning, and the story behind the work."
        action={
          <Link
            href="/posts"
            className="link-underline text-sm font-semibold text-[var(--accent)]"
          >
            View all
          </Link>
        }
      />
      <PostsList limit={2} />
    </section>
  );
}
