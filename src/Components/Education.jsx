import { iconMap } from "../lib/icon-map";

export default function Education({ items = [] }) {
  return (
    <div className="grid gap-5 max-w-2xl">
      <div className="space-y-1">
        <h3 className="font-bold text-2xl text-zinc-900 dark:text-zinc-200">
          Education and Experience. <hr />
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Each item is displayed separately with its certificate on the side.
        </p>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          No education items yet. Add them to your database.
        </p>
      ) : null}

      <div className="grid gap-4">
        {items.map((item) => {
          const Icon = iconMap[item.icon_key] || null;
          return (
            <article
              key={item.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/50 p-5 shadow-sm"
            >
              <div
                className={`grid gap-4 ${item.image_url ? "md:grid-cols-[1fr_140px]" : ""}`}
              >
                <div className="space-y-2">
                  <div className="text-xs uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                    {item.date_range}
                  </div>
                  <h4 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    {Icon ? (
                      <Icon className="text-emerald-600 dark:text-emerald-400" />
                    ) : null}
                    {item.title}
                  </h4>
                  {item.subtitle ? (
                    <div className="text-sm text-zinc-700 dark:text-zinc-300 font-medium">
                      {item.subtitle}
                    </div>
                  ) : null}
                  {item.description ? (
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {item.description}
                    </p>
                  ) : null}
                </div>

                {item.image_url ? (
                  <div className="flex md:justify-end">
                    <img
                      src={item.image_url}
                      alt={`${item.title} certificate`}
                      className="h-28 w-28 rounded-xl object-cover border border-zinc-200 dark:border-zinc-700 bg-white"
                    />
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
