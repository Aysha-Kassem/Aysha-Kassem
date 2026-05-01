// ICON
import { GoProjectSymlink } from "react-icons/go";
import { FaGithub } from "react-icons/fa";
import { IoMdEye } from "react-icons/io";
import Link from "next/link";
import { getProjects } from "../lib/data";
import {
  getProjectSlug,
  getProjectSummary,
  getProjectTechStack,
} from "../lib/project-details";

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
    return getProjectTechStack(project);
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
              <Link
                href={`/projectes/${getProjectSlug(pinned)}`}
                className="text-lg font-semibold text-[var(--text)] hover:text-[var(--accent)]"
              >
                {pinned.title}
              </Link>
            </div>
            <Link
              href={`/projectes/${getProjectSlug(pinned)}`}
              className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] p-2 text-[var(--accent)] transition hover:border-[var(--accent)]"
              aria-label={`Open details for ${pinned.title}`}
            >
              <GoProjectSymlink />
            </Link>
          </div>
          {getProjectSummary(pinned) ? (
            <p className="text-sm text-[var(--muted)] leading-relaxed mt-3">
              {getProjectSummary(pinned)}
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
          <Link
            href={`/projectes/${getProjectSlug(pinned)}`}
            className="mt-5 inline-flex text-sm font-semibold text-[var(--accent)]"
          >
            Read full case study
          </Link>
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
                <Link
                  href={`/projectes/${getProjectSlug(project)}`}
                  className="text-lg font-semibold text-[var(--text)] hover:text-[var(--accent)]"
                >
                  {project.title}
                </Link>
              </div>
              <Link
                href={`/projectes/${getProjectSlug(project)}`}
                className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] p-2 text-[var(--accent)] transition hover:border-[var(--accent)]"
                aria-label={`Open details for ${project.title}`}
              >
                <GoProjectSymlink />
              </Link>
            </div>
            {getProjectSummary(project) ? (
              <p className="text-sm text-[var(--muted)] leading-relaxed mt-3">
                {getProjectSummary(project)}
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
            <Link
              href={`/projectes/${getProjectSlug(project)}`}
              className="mt-5 inline-flex text-sm font-semibold text-[var(--accent)]"
            >
              Read full case study
            </Link>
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
