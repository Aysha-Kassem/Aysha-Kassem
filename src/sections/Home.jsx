import Header from "../Components/Header";
import AvailabilityStrip from "../Components/AvailabilityStrip";
import CaseStudies from "../Components/CaseStudies";
import StickyProgress from "../Components/StickyProgress";
import WorkStyle from "../Components/WorkStyle";
import About from "./About";
import Contact from "./Contact";
import Projectes from "./Projectes";
import PostsPreview from "./PostsPreview";
import Highlights from "./Highlights";
import { getContentBlocks, getPosts, getProjects, getSkills } from "../lib/data";

export default async function Home() {
  const [content, projects, skills, posts] = await Promise.all([
    getContentBlocks(),
    getProjects(),
    getSkills(),
    getPosts(),
  ]);

  const stats = [
    {
      label: "Projects",
      value: `${projects.length}+`,
      detail: "Portfolio projects spanning frontend, backend, AI, and IoT.",
    },
    {
      label: "Tooling",
      value: `${skills.length}+`,
      detail: "Technologies used across interfaces, APIs, data, and mobile work.",
    },
    {
      label: "Writing",
      value: `${posts.length}+`,
      detail: "Stories, certificates, and milestone updates from the journey.",
    },
    {
      label: "Focus",
      value: "End-to-end",
      detail: "Building complete experiences instead of isolated screens or endpoints.",
    },
  ];

  const progressItems = [
    { id: "hero", label: "Intro" },
    { id: "highlights", label: "Highlights" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "stories", label: "Stories" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="grid gap-20">
      <StickyProgress items={progressItems} />
      <section id="hero" className="grid gap-8">
        <Header content={content} />
        <AvailabilityStrip stats={stats} />
      </section>
      <section
        id="highlights"
        className="section-surface-a rounded-[32px] border border-[var(--border)]/70 px-5 py-8 md:px-8"
      >
        <Highlights content={content} />
      </section>
      <section
        id="about"
        className="section-surface-b rounded-[36px] border border-[var(--border)]/70 px-5 py-8 md:px-8"
      >
        <About content={content} />
      </section>
      <section
        id="projects"
        className="section-surface-c rounded-[36px] border border-[var(--border)]/70 px-5 py-8 md:px-8"
      >
        <div className="grid gap-10">
          <Projectes limit={4} showViewAll showOnHomeOnly />
          <CaseStudies />
        </div>
      </section>
      <section
        className="section-surface-d rounded-[36px] border border-[var(--border)]/70 px-5 py-8 md:px-8"
      >
        <WorkStyle />
      </section>
      <section
        id="stories"
        className="section-surface-a rounded-[36px] border border-[var(--border)]/70 px-5 py-8 md:px-8"
      >
        <PostsPreview />
      </section>
      <section
        id="contact"
        className="section-surface-b rounded-[36px] border border-[var(--border)]/70 px-5 py-8 md:px-8"
      >
        <Contact content={content} />
      </section>
    </div>
  );
}
