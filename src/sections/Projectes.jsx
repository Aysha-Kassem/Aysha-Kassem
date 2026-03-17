// ICON
import { GoProjectSymlink } from "react-icons/go";
import { FaGithub } from "react-icons/fa";
import { IoMdEye } from "react-icons/io";
import Link from "next/link";
import { getProjects } from "../lib/data";

export default async function Projectes({
  limit,
  showViewAll = false,
  showOnHomeOnly = false,
} = {}) {
  const projects = await getProjects();
  const pinned = projects.find((project) => project.isPinned);
  const others = projects.filter((project) => !project.isPinned);
  const pool = showOnHomeOnly
    ? others.filter((project) => project.show_on_home)
    : others;
  const visible = typeof limit === "number" ? pool.slice(0, limit) : pool;
  const deriveTags = (project) => {
    if (Array.isArray(project.tags) && project.tags.length) {
      return project.tags;
    }
    const text = `${project.title ?? ""} ${project.description ?? ""}`.toLowerCase();
    const tags = [];
    if (/(iot|esp32|sensor)/.test(text)) tags.push("IoT");
    if (/(ai|lstm|bigru|ml)/.test(text)) tags.push("AI");
    if (/(mobile|android|ios|app)/.test(text)) tags.push("Mobile");
    if (/(react|next|web|frontend|ui)/.test(text)) tags.push("Web");
    return tags.slice(0, 4);
  };

  return (
    <div className="grid gap-6">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Projects
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="text-3xl font-semibold text-[var(--text)] flex items-center gap-2">
            Projects <GoProjectSymlink />
          </h1>
          {showViewAll ? (
            <Link
              href="/projectes"
              className="text-sm font-semibold text-[var(--accent)]"
            >
              View all
            </Link>
          ) : null}
        </div>
        <p className="text-sm text-[var(--muted)] max-w-2xl">
          A curated selection of web, mobile, and IoT projects that showcase my
          end-to-end delivery.
        </p>
      </div>
      {projects.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">
          No projects yet. Add them to your database.
        </p>
      ) : null}
      {showOnHomeOnly && projects.length > 0 && visible.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">
          No projects selected for the homepage yet. Set `show_on_home = true`
          for up to four projects in your database.
        </p>
      ) : null}
      {pinned ? (
        <article className="reveal-up group relative rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                <span>Featured</span>
                <span className="rounded-full bg-[var(--accent-soft)] px-2 py-1 text-[0.6rem] tracking-[0.2em] text-[var(--accent)]">
                  Pinned
                </span>
              </div>
              <h4 className="text-lg font-semibold text-[var(--text)]">
                {pinned.title}
              </h4>
            </div>
            <div className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] p-2 text-[var(--accent)]">
              <GoProjectSymlink />
            </div>
          </div>
          {pinned.description ? (
            <p className="text-sm text-[var(--muted)] leading-relaxed mt-3">
              {pinned.description}
            </p>
          ) : null}
          {deriveTags(pinned).length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {deriveTags(pinned).map((tag) => (
                <span
                  key={`${pinned.id}-${tag}`}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-xs font-semibold text-[var(--text)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
          <div className="flex flex-wrap gap-2 mt-5">
            {pinned.live_url ? (
              <a
                href={pinned.live_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                aria-label={`View ${pinned.title}`}
              >
                <IoMdEye />
                Live
              </a>
            ) : null}
            {pinned.repo_url ? (
              <a
                href={pinned.repo_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                aria-label={`Open ${pinned.title} on GitHub`}
              >
                <FaGithub />
                GitHub
              </a>
            ) : null}
          </div>
        </article>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        {visible.map((project) => (
          <article
            key={project.id}
            className="reveal-up group relative rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  Featured
                </div>
                <h4 className="text-lg font-semibold text-[var(--text)]">
                  {project.title}
                </h4>
              </div>
              <div className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] p-2 text-[var(--accent)]">
                <GoProjectSymlink />
              </div>
            </div>
            {project.description ? (
              <p className="text-sm text-[var(--muted)] leading-relaxed mt-3">
                {project.description}
              </p>
            ) : null}
            {deriveTags(project).length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {deriveTags(project).map((tag) => (
                  <span
                    key={`${project.id}-${tag}`}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-xs font-semibold text-[var(--text)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
            <div className="flex flex-wrap gap-2 mt-5">
              {project.live_url ? (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  aria-label={`View ${project.title}`}
                >
                  <IoMdEye />
                  Live
                </a>
              ) : null}
              {project.repo_url ? (
                <a
                  href={project.repo_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  aria-label={`Open ${project.title} on GitHub`}
                >
                  <FaGithub />
                  GitHub
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
      <h5 className="text-[var(--muted)] text-sm flex justify-center items-center flex-col md:flex-row md:gap-3">
        <div className="inline text-center">
          I'm a collaborative team player, comfortable with GitHub{" "}
          <FaGithub className="inline" />.
        </div>
        <a
          href="https://github.com/Aysha-Kassem"
          target="_blank"
          rel="noreferrer"
          className="font-semibold border-b-2 border-[var(--text)]"
        >
          Explore my projects for yourself.
        </a>
      </h5>
    </div>
  );
}
