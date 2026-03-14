import { iconMap } from "../lib/icon-map";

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
      <h3 className="font-bold text-2xl text-zinc-900 dark:text-zinc-200">
        Skills. <hr />
      </h3>
      {categories.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          No skills added yet. Add your skills from the admin dashboard.
        </p>
      ) : null}
      <div className="grid gap-6">
        {categories.map((category) => (
          <div key={category} className="grid gap-3">
            <h4 className="text-zinc-700 dark:text-zinc-300 font-semibold">
              {category}
            </h4>
            <div className="flex flex-wrap gap-3">
              {grouped[category].map((skill) => {
                const Icon = iconMap[skill.icon_key] || null;
                return (
                  <div
                    key={skill.id}
                    className="p-3 w-32 h-20 flex flex-col justify-center items-center border border-zinc-200 dark:border-zinc-600 rounded-md gap-2 bg-white/70 dark:bg-zinc-900/40"
                  >
                    {Icon ? (
                      <Icon className="size-5 text-zinc-700 dark:text-zinc-300" />
                    ) : (
                      <div className="size-5 rounded-full bg-zinc-200 dark:bg-zinc-700" />
                    )}
                    <h5 className="text-zinc-600 dark:text-zinc-400 text-xs font-medium text-center">
                      {skill.title}
                    </h5>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
