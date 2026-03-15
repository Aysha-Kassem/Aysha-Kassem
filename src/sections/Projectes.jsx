// ICON
import { GoProjectSymlink } from "react-icons/go";
import { FaGithub } from "react-icons/fa";
import { IoMdEye } from "react-icons/io";
import { getProjects } from "../lib/data";

export default async function Projectes() {
  const projects = await getProjects();

  return (
    <div className="grid justify-center gap-5">
      <div className="space-y-2">
        <h1 className="font-bold text-3xl text-zinc-900 dark:text-zinc-200">
          <div className="flex items-center gap-2">
            Web Projects<GoProjectSymlink />
          </div>
          <hr />
        </h1>
        <h5 className="text-zinc-700 dark:text-zinc-300 text-sm">
          Exploring the world of projects. <br /> This is just a glimpse of what
          I bring to the table.
        </h5>
      </div>
      {projects.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          No projects yet. Add them to your database.
        </p>
      ) : null}
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group relative rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <div className="text-xs uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-400">
                  Project
                </div>
                <h4 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {project.title}
                </h4>
              </div>
              <div className="rounded-full border border-emerald-200/60 dark:border-emerald-500/30 p-2 text-emerald-600 dark:text-emerald-400">
                <GoProjectSymlink />
              </div>
            </div>
            {project.description ? (
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mt-3">
                {project.description}
              </p>
            ) : null}
            <div className="flex flex-wrap gap-2 mt-5">
              {project.live_url ? (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 px-3 py-1 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-emerald-400 hover:text-emerald-600"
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
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 px-3 py-1 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-emerald-400 hover:text-emerald-600"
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
      <h5 className="text-zinc-700 dark:text-zinc-300 text-sm flex justify-center items-center flex-col md:flex-row md:gap-3">
        <div className="inline text-center">
          I'm a collaborative team player, comfortable with GitHub{" "}
          <FaGithub className="inline" />.
        </div>
        <a
          href="https://github.com/Aysha-Kassem"
          target="_blank"
          rel="noreferrer"
          className="font-bold border-b-2 border-black dark:border-white"
        >
          Explore my projects for yourself.
        </a>
      </h5>
    </div>
  );
}
