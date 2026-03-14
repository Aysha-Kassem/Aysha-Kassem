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
          No projects yet. Add them from the admin dashboard.
        </p>
      ) : null}
      <div className="flex flex-wrap justify-center items-center gap-5">
        {projects.map((project) => (
          <div
            key={project.id}
            className="text-center shadow-lg dark:shadow-zinc-700 w-72 relative group overflow-hidden rounded-2xl bg-white/80 dark:bg-zinc-900/50"
          >
            <img
              src={project.image_url || "/icon.png"}
              alt={project.title}
              className="h-44 w-full object-cover"
            />
            <div className="absolute left-0 right-0 bottom-0 top-0 p-5 bg-zinc-900 bg-opacity-85 dark:bg-zinc-200 dark:bg-opacity-90 text-white dark:text-black grid items-center opacity-0 group-hover:opacity-100 transition">
              <div className="space-y-2">
                <h6 className="font-bold text-xs">
                  Project Name: {project.title}.
                </h6>
                <p className="text-[10px] leading-relaxed">
                  {project.description}
                </p>
              </div>
              <div className="flex gap-5 justify-center items-center">
                {project.live_url ? (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title}`}
                  >
                    <IoMdEye />
                  </a>
                ) : null}
                {project.repo_url ? (
                  <a
                    href={project.repo_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} on GitHub`}
                  >
                    <FaGithub />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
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
