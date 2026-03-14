import { iconMap } from "../lib/icon-map";

export default function Services({ services = [] }) {
  return (
    <div className="grid gap-5">
      <div className="space-y-2">
        <h3 className="font-bold text-2xl text-zinc-900 dark:text-zinc-200">
          Services. <hr />
        </h3>
        <p className="text-zinc-700 dark:text-zinc-300 text-sm">
          Crafting web experiences with a balance of aesthetics, clarity, and
          performance.
        </p>
      </div>
      {services.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          No services yet. Add them from the admin dashboard.
        </p>
      ) : null}
      <div className="grid gap-5 lg:grid-cols-2">
        {services.map((service) => {
          const Icon = iconMap[service.icon_key] || iconMap.monitor;
          return (
            <div
              key={service.id}
              className="p-5 flex flex-col gap-3 justify-center items-start border border-zinc-200 dark:border-zinc-700 text-sm rounded-xl bg-white/80 dark:bg-zinc-900/40 shadow-sm"
            >
              <Icon className="size-6 text-emerald-600 dark:text-emerald-400" />
              <h4 className="text-zinc-900 dark:text-zinc-200 font-semibold">
                {service.title}
              </h4>
              <p className="text-zinc-700 dark:text-zinc-400">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
