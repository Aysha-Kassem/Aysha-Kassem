import Reveal from "../Components/Reveal";
import SectionIntro from "../Components/SectionIntro";

export default function Highlights({ content = {} }) {
  const highlights = [
    {
      label: content.highlight_1_label || "Full Stack Scope",
      value: content.highlight_1_value || "UI · API · Database",
      detail: content.highlight_1_detail || "End-to-end delivery mindset.",
    },
    {
      label: content.highlight_2_label || "Tech Focus",
      value: content.highlight_2_value || "React · Next · Node · FastAPI",
      detail: content.highlight_2_detail || "Modern web stack.",
    },
    {
      label: content.highlight_3_label || "Based In",
      value: content.highlight_3_value || "Alexandria · Remote",
      detail: content.highlight_3_detail || "Open to global teams.",
    },
  ];

  return (
    <section className="grid gap-6">
      <SectionIntro
        index="01"
        eyebrow="Quick Read"
        title="The shortest way to understand my focus"
        description="A few high-signal blocks that summarize what I build, how I work, and the kind of opportunities I am aiming for."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {highlights.map((item, index) => (
          <Reveal
            key={item.label}
            delay={index * 90}
            className="hover-surface hover-glow rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-5 shadow-sm"
          >
            <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              {item.label}
            </div>
            <div className="mt-2 text-lg font-semibold text-[var(--text)]">
              {item.value}
            </div>
            <p className="mt-2 text-sm text-[var(--muted)]">{item.detail}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
