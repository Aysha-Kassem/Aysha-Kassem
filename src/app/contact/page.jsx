import Contact from "../../sections/Contact";
import { getContentBlocks } from "../../lib/data";
import Reveal from "../../Components/Reveal";
import { buildMetadata } from "../../lib/seo";

export const metadata = buildMetadata({
  title: "Contact Aysha Kassem",
  description:
    "Contact Aysha Kassem for frontend development, React and Next.js projects, freelance work, internships, and remote full stack opportunities.",
  path: "/contact",
  keywords: [
    "Hire Frontend Developer",
    "Contact React Developer",
    "Freelance Frontend Developer",
  ],
});

export default async function Page() {
  const content = await getContentBlocks();
  return (
    <div className="grid gap-8">
      <Reveal className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/92 p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Contact
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-[var(--text)]">
          Let&apos;s talk about the next build
        </h1>
        <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
          Reach out for freelance collaboration, product work, internships, or
          remote engineering opportunities.
        </p>
      </Reveal>
      <Contact content={content} />
    </div>
  );
}
