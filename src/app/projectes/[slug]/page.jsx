import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa";
import { IoMdEye } from "react-icons/io";
import { getProjects } from "../../../lib/data";
import {
  getProjectDescription,
  getProjectDetail,
  getProjectSlug,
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

export default async function Page({ params }) {
  const projects = await getProjects();
  const project = projects.find((entry) => getProjectSlug(entry) === params.slug);

  if (!project) {
    notFound();
  }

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
      <DetailSection title="Overview" items={detail?.overview || fallbackOverview} />
      <DetailSection title="Problem" items={detail?.problem || []} />
      <DetailList title="Key Features" items={detail?.highlights || []} />
      <DetailList title="User Workflow" items={detail?.workflow || []} />
      <DetailList title="Architecture" items={detail?.architecture || []} />
      <DetailList title="Technical Focus" items={detail?.technicalFocus || []} />
      <DetailList title="Challenges Solved" items={detail?.challenges || []} />
      <DetailList title="Deployment" items={detail?.deployment || []} />
      <DetailSection title="Outcome" items={detail?.outcomes || []} />
    </article>
  );
}
