import About from "../../sections/About";
import { getContentBlocks } from "../../lib/data";
import Reveal from "../../Components/Reveal";
import { buildMetadata } from "../../lib/seo";

export const metadata = buildMetadata({
  title: "About Aysha Kassem",
  description:
    "Learn more about Aysha Kassem, a Frontend and Full Stack Web Developer focused on responsive interfaces, clean architecture, and end-to-end product delivery.",
  path: "/about",
  keywords: [
    "About Frontend Developer",
    "About Full Stack Developer",
    "React Developer Egypt",
  ],
});

export const revalidate = 60;

export default async function Page() {
  const content = await getContentBlocks();
  return (
    <div className="grid gap-8">
      <Reveal className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/92 p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          About
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-[var(--text)]">
          Builder mindset, cross-stack execution, and steady product thinking
        </h1>
        <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
          A closer look at how I build, what I focus on, and the milestones
          shaping my path in software engineering.
        </p>
      </Reveal>
      <About content={content} />
    </div>
  );
}
