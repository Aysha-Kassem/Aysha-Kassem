import Education from "../../Components/Education";
import { getEducation } from "../../lib/data";
import Reveal from "../../Components/Reveal";

export const metadata = {
  title: "Education",
};

export const revalidate = 60;

export default async function Page() {
  const education = await getEducation();
  return (
    <div className="grid gap-8">
      <Reveal className="space-y-2 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/92 p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Education
        </p>
        <h1 className="text-3xl font-semibold text-[var(--text)]">
          Education and Experience
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Full list of education, courses, and experience.
        </p>
      </Reveal>
      <Education items={education} variant="compact" />
    </div>
  );
}
