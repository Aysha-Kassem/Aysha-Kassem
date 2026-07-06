import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa";
import { IoMdEye } from "react-icons/io";
import { HiArrowLongRight } from "react-icons/hi2";
import { getProjects } from "../../../lib/data";
import {
  getProjectDescription,
  getProjectDetail,
  getProjectExtraLinks,
  getProjectLiveUrl,
  getProjectSlug,
  getProjectSummary,
  getProjectTechStack,
} from "../../../lib/project-details";
import Reveal from "../../../Components/Reveal";
import { buildMetadata } from "../../../lib/seo";

const heroThemes = [
  "from-teal-500/18 via-cyan-400/8 to-transparent",
  "from-amber-500/18 via-orange-400/8 to-transparent",
  "from-sky-500/18 via-indigo-400/8 to-transparent",
  "from-emerald-500/18 via-lime-400/8 to-transparent",
];

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const projects = await getProjects();
  const project = projects.find((entry) => getProjectSlug(entry) === params.slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    ...buildMetadata({
      title: `${project.title} Project`,
      description: getProjectDescription(project),
      path: `/projectes/${params.slug}`,
      keywords: [
        project.title,
        "Project Case Study",
        ...getProjectTechStack(project),
      ],
    }),
  };
}

function DetailSection({ title, items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <Reveal className="grid gap-3 rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/92 p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-[var(--text)]">{title}</h2>
      <div className="grid gap-3 text-[var(--muted)]">
        {items.map((item, index) => (
          <p key={`${title}-${index}`}>{item}</p>
        ))}
      </div>
    </Reveal>
  );
}

function DetailList({ title, items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <Reveal className="grid gap-3 rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/92 p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-[var(--text)]">{title}</h2>
      <ul className="grid gap-2 text-[var(--muted)]">
        {items.map((item, index) => (
          <li
            key={`${title}-${index}`}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
          >
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function FactGrid({ items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <Reveal className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div
          key={`${item.label}-${item.value}`}
          className="hover-surface rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-4"
        >
          <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
            {item.label}
          </div>
          <div className="mt-2 text-sm font-semibold text-[var(--text)]">
            {item.value}
          </div>
        </div>
      ))}
    </Reveal>
  );
}

function MetricsGrid({ items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <Reveal className="grid gap-3 rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/92 p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-[var(--text)]">Impact</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <div
            key={`${item.label}-${item.value}`}
            className="hover-surface rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-4"
          >
            <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
              {item.label}
            </div>
            <div className="mt-2 text-sm font-semibold text-[var(--text)]">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

function Timeline({ items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <Reveal className="grid gap-3 rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/92 p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-[var(--text)]">Timeline</h2>
      <div className="grid gap-3">
        {items.map((item, index) => (
          <div
            key={`${item.phase}-${index}`}
            className="grid gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-4 md:grid-cols-[160px_1fr]"
          >
            <div className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
              {item.phase}
            </div>
            <p className="text-sm text-[var(--muted)]">{item.detail}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

function ProjectNavCard({ label, project, direction }) {
  if (!project) {
    return null;
  }

  return (
    <Link
      href={`/projectes/${getProjectSlug(project)}`}
      className="group hover-surface hover-glow rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-5 transition hover:border-[var(--accent)] hover:shadow-sm"
    >
      <div className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
        {label}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="grid gap-2">
          <h3 className="text-lg font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
            {project.title}
          </h3>
          <p className="text-sm text-[var(--muted)]">{getProjectSummary(project)}</p>
        </div>
        <div className="text-lg font-semibold text-[var(--accent)]">
          <span className="icon-shift inline-block">{direction}</span>
        </div>
      </div>
    </Link>
  );
}

export default async function Page({ params }) {
  const projects = await getProjects();
  const projectIndex = projects.findIndex(
    (entry) => getProjectSlug(entry) === params.slug
  );
  const project = projectIndex === -1 ? null : projects[projectIndex];

  if (!project) {
    notFound();
  }

  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;
  const detail = getProjectDetail(project);
  const description = getProjectDescription(project);
  const techStack = getProjectTechStack(project);
  const liveUrl = getProjectLiveUrl(project);
  const extraLinks = getProjectExtraLinks(project);
  const fallbackOverview = description ? [description] : [];
  const heroTheme = heroThemes[projectIndex % heroThemes.length];
  const initials = project.title
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <article className="grid gap-8">
      <Reveal className="relative overflow-hidden rounded-[36px] border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-sm">
        <div className={`absolute inset-0 bg-gradient-to-br ${heroTheme}`} />
        <div className="relative z-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-5">
            <Link
              href="/projectes"
              className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]"
            >
              ← Back to projects
            </Link>

            <div className="grid gap-3">
              <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
                {detail?.category || "Project Case Study"}
              </div>
              <h1 className="text-4xl font-semibold leading-tight text-[var(--text)]">
                {project.title}
              </h1>
              <p className="max-w-3xl text-base leading-relaxed text-[var(--muted)]">
                {detail?.intro || description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {techStack.map((item) => (
                <span
                  key={`${project.id}-${item}`}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)]/88 px-3 py-1 text-xs font-semibold text-[var(--text)]"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {liveUrl ? (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-surface inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <IoMdEye />
                  Visit live site
                </a>
              ) : null}
              {project.repo_url ? (
                <a
                  href={project.repo_url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-surface inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <FaGithub />
                  View repository
                </a>
              ) : null}
              {extraLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-surface inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <IoMdEye />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-[var(--border)] bg-[var(--surface)]/85 p-5">
            <div className="grid h-full gap-5">
              <div className="flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--surface)] text-xl font-semibold text-[var(--text)]">
                  {initials}
                </div>
                <div className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[0.65rem] uppercase tracking-[0.3em] text-[var(--muted)]">
                  Build
                </div>
              </div>
              <div className="grid gap-3">
                <div className="h-2 w-24 rounded-full bg-[var(--text)]/10" />
                <div className="h-2 w-full rounded-full bg-[var(--text)]/10" />
                <div className="h-2 w-4/5 rounded-full bg-[var(--text)]/10" />
                <div className="h-28 rounded-[28px] border border-[var(--border)] bg-gradient-to-br from-[var(--surface-muted)] to-transparent" />
              </div>
              <div className="grid gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)]/90 p-4">
                <div className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
                  Snapshot
                </div>
                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  A stronger hero that frames this project like a real case
                  study instead of a plain information page.
                </p>
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                  Explore the architecture
                  <HiArrowLongRight className="icon-shift" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <FactGrid items={detail?.quickFacts || []} />
      <MetricsGrid items={detail?.metrics || []} />
      <DetailSection title="Overview" items={detail?.overview || fallbackOverview} />
      <DetailSection title="Problem" items={detail?.problem || []} />
      <DetailList title="Key Features" items={detail?.highlights || []} />
      <Timeline items={detail?.timeline || []} />
      <DetailList title="User Workflow" items={detail?.workflow || []} />
      <DetailList title="Architecture" items={detail?.architecture || []} />
      <DetailList title="Technical Focus" items={detail?.technicalFocus || []} />
      <DetailList title="Challenges Solved" items={detail?.challenges || []} />
      <DetailList title="Deployment" items={detail?.deployment || []} />
      <DetailSection title="Outcome" items={detail?.outcomes || []} />

      {previousProject || nextProject ? (
        <Reveal className="grid gap-4 rounded-[30px] border border-[var(--border)] bg-[var(--surface)]/92 p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-[var(--text)]">
            More Projects
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <ProjectNavCard
              label="Previous Project"
              project={previousProject}
              direction="←"
            />
            <ProjectNavCard
              label="Next Project"
              project={nextProject}
              direction="→"
            />
          </div>
        </Reveal>
      ) : null}
    </article>
  );
}
