import { iconMap } from "../lib/icon-map";
import { favoriteStack } from "../lib/site-content";
import Reveal from "./Reveal";

export default function Skills({ skills = [] }) {
  const grouped = skills.reduce((acc, skill) => {
    const category = skill.category || "Skills";
    if (!acc[category]) acc[category] = [];
    acc[category].push(skill);
    return acc;
  }, {});

  const categories = Object.keys(grouped);

  return (
    <div className="grid gap-6">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Skills
        </p>
        <h3 className="text-2xl font-semibold text-[var(--text)]">
          Skills and Tooling
        </h3>
        <p className="text-sm text-[var(--muted)]">
          A structured snapshot of the tools and technologies I use.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {favoriteStack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--text)]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
      {categories.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">
          No skills added yet. Add your skills to your database.
        </p>
      ) : null}
      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        {categories.map((category, index) => (
          <Reveal
            key={category}
            delay={index * 90}
            className="hover-surface rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-5 shadow-sm"
          >
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              {category}
            </h4>
            <div className="mt-4 flex flex-wrap gap-3">
              {grouped[category].map((skill) => {
                const Icon = iconMap[skill.icon_key] || null;
                return (
                  <div
                    key={skill.id}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--text)]"
                  >
                    {Icon ? (
                      <Icon className="size-4 text-[var(--accent)]" />
                    ) : (
                      <div className="size-2 rounded-full bg-[var(--accent)]" />
                    )}
                    <span>{skill.title}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
