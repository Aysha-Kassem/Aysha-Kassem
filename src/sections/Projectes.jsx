// ICON
import { GoProjectSymlink } from "react-icons/go";
import { FaGithub } from "react-icons/fa";
import { IoMdEye } from "react-icons/io";
import { HiArrowLongRight } from "react-icons/hi2";
import Link from "next/link";
import { getProjects } from "../lib/data";
import {
  getProjectExtraLinks,
  getProjectLiveUrl,
  getProjectSlug,
  getProjectSummary,
  getProjectTechStack,
} from "../lib/project-details";
import Reveal from "../Components/Reveal";
import SectionIntro from "../Components/SectionIntro";

const previewThemes = [
  "from-teal-500/20 via-cyan-400/10 to-transparent",
  "from-amber-500/20 via-orange-400/10 to-transparent",
  "from-sky-500/20 via-indigo-400/10 to-transparent",
  "from-emerald-500/20 via-lime-400/10 to-transparent",
];

function ProjectPreview({ project, tags = [], index = 0, featured = false }) {
  const theme = previewThemes[index % previewThemes.length];
  const initials = project.title
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface-muted)] p-5 ${
        featured ? "min-h-[240px]" : "min-h-[220px]"
      }`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${theme}`} />
      <div className="absolute right-4 top-4 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-[0.65rem] uppercase tracking-[0.3em] text-[var(--muted)]">
        Preview
      </div>
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="grid gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--surface)] text-xl font-semibold text-[var(--text)] shadow-sm">
            {initials}
          </div>
          <div className="grid gap-2">
            <div className="h-2 w-28 rounded-full bg-[var(--text)]/10" />
            <div className="h-2 w-40 rounded-full bg-[var(--text)]/10" />
            <div className="h-2 w-24 rounded-full bg-[var(--text)]/10" />
          </div>
        </div>
        <div className="grid gap-3">
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={`${project.id}-preview-${tag}`}
                className="rounded-full bg-[var(--surface)] px-3 py-1 text-[0.7rem] font-semibold text-[var(--text)]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
            Open case study
            <HiArrowLongRight className="icon-shift text-base" />
          </div>
        </div>
      </div>
    </div>
  );
}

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
      <SectionIntro
        index="03"
        eyebrow="Projects"
        title="Selected builds with stronger product and implementation depth"
        description="A curated mix of web, mobile, and connected-system projects presented with more visual rhythm and clearer technical framing."
        action={
          showViewAll ? (
            <Link
              href="/projectes"
              className="link-underline text-sm font-semibold text-[var(--accent)]"
            >
              View all
            </Link>
          ) : null
        }
      />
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
        <Reveal
          as="article"
          className="hover-surface hover-glow group relative rounded-[30px] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-sm"
        >
          <Link
            href={`/projectes/${getProjectSlug(pinned)}`}
            className="absolute inset-0 rounded-2xl"
            aria-label={`Open details for ${pinned.title}`}
          />
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                  <span>Featured</span>
                  <span className="rounded-full bg-[var(--accent-soft)] px-2 py-1 text-[0.6rem] tracking-[0.2em] text-[var(--accent)]">
                    Pinned
                  </span>
                </div>
                <h4 className="relative z-10 text-2xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
                  {pinned.title}
                </h4>
                {getProjectSummary(pinned) ? (
                  <p className="relative z-10 mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
                    {getProjectSummary(pinned)}
                  </p>
                ) : null}
              </div>
              {deriveTags(pinned).length ? (
                <div className="relative z-10 flex flex-wrap gap-2">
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
              <div className="relative z-10 flex flex-wrap gap-2">
                {getProjectLiveUrl(pinned) ? (
                  <a
                    href={getProjectLiveUrl(pinned)}
                    target="_blank"
                    rel="noreferrer"
                    className="hover-surface inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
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
                    className="hover-surface inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    aria-label={`Open ${pinned.title} on GitHub`}
                  >
                    <FaGithub />
                    GitHub
                  </a>
                ) : null}
                {getProjectExtraLinks(pinned).map((link) => (
                  <a
                    key={`${pinned.id}-${link.href}`}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover-surface inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    aria-label={`Open ${link.label} for ${pinned.title}`}
                  >
                    <IoMdEye />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <ProjectPreview
              project={pinned}
              tags={deriveTags(pinned)}
              featured
              index={0}
            />
          </div>
        </Reveal>
      ) : null}

      <div className="grid gap-6">
        {visible.map((project, index) => (
          <Reveal
            as="article"
            key={project.id}
            delay={index * 90}
            className="hover-surface hover-glow group relative rounded-[30px] border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-sm"
          >
            <Link
              href={`/projectes/${getProjectSlug(project)}`}
              className="absolute inset-0 rounded-2xl"
              aria-label={`Open details for ${project.title}`}
            />
            <div
              className={`grid gap-6 lg:grid-cols-2 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <ProjectPreview
                project={project}
                tags={deriveTags(project)}
                index={index + 1}
              />
              <div className="flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                    Selected Work
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="relative z-10 text-xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
                      {project.title}
                    </h4>
                    <div className="relative z-10 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] p-2 text-[var(--accent)] transition group-hover:border-[var(--accent)]">
                      <GoProjectSymlink className="icon-shift" />
                    </div>
                  </div>
                  {getProjectSummary(project) ? (
                    <p className="relative z-10 mt-3 text-sm leading-relaxed text-[var(--muted)]">
                      {getProjectSummary(project)}
                    </p>
                  ) : null}
                </div>
                {deriveTags(project).length ? (
                  <div className="relative z-10 flex flex-wrap gap-2">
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
                <div className="relative z-10 flex flex-wrap gap-2">
                  {getProjectLiveUrl(project) ? (
                    <a
                      href={getProjectLiveUrl(project)}
                      target="_blank"
                      rel="noreferrer"
                      className="hover-surface inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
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
                      className="hover-surface inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      aria-label={`Open ${project.title} on GitHub`}
                    >
                      <FaGithub />
                      GitHub
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </Reveal>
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
          className="link-underline font-semibold"
        >
          Explore my projects for yourself.
        </a>
      </h5>
    </div>
  );
}
