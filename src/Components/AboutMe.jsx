export default function AboutMe({ content = {} }) {
  const title = content.about_title || "About Me.";
  const roleLine =
    content.about_role || "I'm Aysha Kassem and Web Designer & Developer";
  const paragraphOne =
    content.about_paragraph_1 ||
    "Hello! I'm Aysha Kassem, a Computer Engineering student and a passionate Full Stack Web Developer. I love crafting interfaces that feel effortless and are built with clean, maintainable code.";
  const paragraphTwo =
    content.about_paragraph_2 ||
    "I work mainly with HTML5, CSS3, Bootstrap, Tailwind, JavaScript, and React. I collaborate closely with design and backend teams to ship fast, responsive, and elegant products.";
  return (
    <div className="grid gap-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-sm">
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
