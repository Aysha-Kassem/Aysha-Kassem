// ICON
import { GoProjectSymlink } from "react-icons/go";
import { FaGithub } from "react-icons/fa";
import { IoMdEye } from "react-icons/io";
import { getProjects } from "../lib/data";

export default async function Projectes() {
  const projects = await getProjects();

  return (
    <div className="grid gap-6">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Projects
        </p>
        <h1 className="text-3xl font-semibold text-[var(--text)] flex items-center gap-2">
          Projects <GoProjectSymlink />
        </h1>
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
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group relative rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  <span>Featured</span>
                  {project.isPinned ? (
                    <span className="rounded-full bg-[var(--accent-soft)] px-2 py-1 text-[0.6rem] tracking-[0.2em] text-[var(--accent)]">
                      Pinned
                    </span>
                  ) : null}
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
