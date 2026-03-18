import Education from "../../Components/Education";
import { getEducation } from "../../lib/data";

export const metadata = {
  title: "Education",
};

export const revalidate = 60;

export default async function Page() {
  const education = await getEducation();
  return (
    <div className="grid gap-8">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Education
        </p>
        <h1 className="text-3xl font-semibold text-[var(--text)]">
          Education and Experience
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Full list of education, courses, and experience.
        </p>
      </div>
      <Education items={education} variant="compact" />
    </div>
  );
}
