import Reveal from "./Reveal";

export default function AboutMe({ content = {} }) {
  const title = content.about_title || "About Me.";
  const roleLine =
    content.about_role || "I'm Aysha Kassem — Full Stack Web Developer";
  const paragraphOne =
    content.about_paragraph_1 ||
    "Hello! I'm Aysha Kassem, a Computer Engineering student and a passionate Full Stack Web Developer. I build complete web products from UI to backend, with clean, maintainable code.";
  const paragraphTwo =
    content.about_paragraph_2 ||
    "On the front end I work with HTML5, CSS3, Tailwind, JavaScript, React, and Next.js. On the back end I build APIs and services using Node.js, FastAPI (Python), PHP, MySQL, and Laravel basics, with a focus on reliable data flow and scalable architecture.";
  return (
    <Reveal className="hover-surface hover-glow grid gap-8 rounded-[32px] border border-[var(--border)] bg-[var(--surface)]/92 p-6 shadow-sm lg:grid-cols-[1.15fr_0.85fr]">
      <div className="grid gap-5">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
            About
          </p>
          <h3 className="text-3xl font-semibold text-[var(--text)]">
            {title}
          </h3>
          <p className="text-sm font-semibold text-[var(--muted)]">
            {roleLine}
          </p>
        </div>
        <div className="grid gap-3 text-sm text-[var(--muted)] leading-relaxed">
          <p>{paragraphOne}</p>
          <p>{paragraphTwo}</p>
        </div>
      </div>
      <div className="grid content-start gap-4 rounded-[28px] border border-[var(--border)] bg-[var(--surface-muted)]/80 p-5">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Summary Card
        </p>
        <p className="text-2xl font-semibold leading-snug text-[var(--text)]">
          Building web products with structure, polish, and real delivery
          thinking.
        </p>
        <p className="text-sm leading-relaxed text-[var(--muted)]">
          I enjoy work that connects clean interface decisions with dependable
          backend logic, clear product behavior, and practical collaboration.
        </p>
        <div className="grid gap-2 pt-2 text-sm text-[var(--text)]">
          <div className="rounded-2xl bg-[var(--surface)] px-4 py-3">
            Frontend clarity
          </div>
          <div className="rounded-2xl bg-[var(--surface)] px-4 py-3">
            API and system thinking
          </div>
          <div className="rounded-2xl bg-[var(--surface)] px-4 py-3">
            Product-minded iteration
          </div>
        </div>
      </div>
    </Reveal>
  );
}
