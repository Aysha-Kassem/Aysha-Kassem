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
    <div className="reveal-up grid gap-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-sm">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          About
        </p>
        <h3 className="text-3xl font-semibold text-[var(--text)]">{title}</h3>
        <p className="text-sm font-semibold text-[var(--muted)]">{roleLine}</p>
      </div>
      <div className="grid gap-3 text-sm text-[var(--muted)] leading-relaxed">
        <p>{paragraphOne}</p>
        <p>{paragraphTwo}</p>
      </div>
    </div>
  );
}
