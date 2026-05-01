import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa";
import { IoMdEye } from "react-icons/io";
import { getProjects } from "../../../lib/data";
import {
  getProjectDescription,
  getProjectDetail,
  getProjectSlug,
  getProjectSummary,
  getProjectTechStack,
} from "../../../lib/project-details";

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
    title: project.title,
    description: getProjectDescription(project),
  };
}

function DetailSection({ title, items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section className="grid gap-3">
      <h2 className="text-lg font-semibold text-[var(--text)]">{title}</h2>
      <div className="grid gap-3 text-[var(--muted)]">
        {items.map((item, index) => (
          <p key={`${title}-${index}`}>{item}</p>
        ))}
      </div>
    </section>
  );
}

function DetailList({ title, items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section className="grid gap-3">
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
    </section>
  );
}

function FactGrid({ items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <div
          key={`${item.label}-${item.value}`}
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-4"
        >
          <div className="text-xs uppercase tracking-[0.35em] text-[var(--muted)]">
            {item.label}
          </div>
          <div className="mt-2 text-sm font-semibold text-[var(--text)]">
            {item.value}
          </div>
        </div>
      ))}
    </section>
  );
}

function MetricsGrid({ items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section className="grid gap-3">
      <h2 className="text-lg font-semibold text-[var(--text)]">Impact</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <div
            key={`${item.label}-${item.value}`}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-4"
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
    </section>
  );
}

function Timeline({ items }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section className="grid gap-3">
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
    </section>
  );
}

function ProjectNavCard({ label, project, direction }) {
  if (!project) {
    return null;
  }

  return (
    <Link
      href={`/projectes/${getProjectSlug(project)}`}
      className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-5 transition hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-sm"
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
          {direction}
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
  const fallbackOverview = description ? [description] : [];

  return (
    <article className="grid gap-8">
      <header className="grid gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/95 p-6 shadow-sm">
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
          <h1 className="text-3xl font-semibold text-[var(--text)]">
            {project.title}
          </h1>
          <p className="max-w-3xl text-base text-[var(--muted)]">
            {detail?.intro || description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {techStack.map((item) => (
            <span
              key={`${project.id}-${item}`}
              className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 text-xs font-semibold text-[var(--text)]"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {project.live_url ? (
            <a
              href={project.live_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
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
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FaGithub />
              View repository
            </a>
          ) : null}
        </div>
      </header>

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
        <section className="grid gap-4">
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
        </section>
      ) : null}
    </article>
  );
}
