import Projectes from "../../sections/Projectes";
import CaseStudies from "../../Components/CaseStudies";
import Reveal from "../../Components/Reveal";

export const metadata = {
  title: "Projects",
};

export const revalidate = 60;

export default function Page() {
  return (
    <div className="grid gap-10">
      <Reveal className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/92 p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Projects
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-[var(--text)]">
          Selected work across web, mobile, AI, and connected systems
        </h1>
        <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">
          A broader look at implementation depth, technical decisions, and the
          kind of end-to-end product thinking I like bringing to real projects.
        </p>
      </Reveal>
      <Projectes />
      <CaseStudies />
    </div>
  );
}
