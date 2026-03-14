"use client";

// Flowbite timeline
import { Timeline } from "flowbite-react";
import { iconMap } from "../lib/icon-map";

export default function Education({ items = [] }) {
  return (
    <div className="grid gap-5 max-w-md">
      <h3 className="font-bold text-2xl text-zinc-900 dark:text-zinc-200">
        Education and Experience. <hr />
      </h3>
      {items.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          No education items yet. Add them from the admin dashboard.
        </p>
      ) : null}
      <Timeline>
        {items.map((item) => {
          const Icon = iconMap[item.icon_key] || null;
          return (
            <Timeline.Item key={item.id}>
              <Timeline.Point />
              <Timeline.Content>
                <Timeline.Time>{item.date_range}</Timeline.Time>
                <Timeline.Title>{item.title}</Timeline.Title>
                <Timeline.Body className="space-y-2 text-sm">
                  {item.subtitle ? (
                    <div className="text-zinc-700 dark:text-zinc-300 font-medium">
                      {item.subtitle}
                    </div>
                  ) : null}
                  {item.description ? (
                    <p className="text-zinc-600 dark:text-zinc-400">
                      {item.description}
                    </p>
                  ) : null}
                  <div className="flex items-center gap-3">
                    {Icon ? (
                      <Icon className="text-emerald-600 dark:text-emerald-400" />
                    ) : null}
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="h-10 w-10 rounded-md object-cover"
                      />
                    ) : null}
                  </div>
                </Timeline.Body>
              </Timeline.Content>
            </Timeline.Item>
          );
        })}
      </Timeline>
    </div>
  );
}
