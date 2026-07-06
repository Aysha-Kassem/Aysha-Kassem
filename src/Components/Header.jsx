import { CiSaveDown1 } from "react-icons/ci";
import { FaArrowRightLong } from "react-icons/fa6";
import { HiSparkles } from "react-icons/hi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import Link from "next/link";
import Image from "next/image";
import programing from "../assets/imgs/programer.jpg";
import Reveal from "./Reveal";
import { availabilityDetails, socialLinks } from "../lib/site-content";

export default function Header({ content = {} }) {
  const heroKicker = content.hero_kicker || "Portfolio";
  const heroName = content.hero_name || "Aysha Kassem";
  const heroRole =
    content.hero_role || "Frontend & Full Stack Web Developer";
  const heroSubtitle =
    content.hero_subtitle ||
    "Frontend and Full Stack Web Developer building polished React and Next.js interfaces, reliable APIs, and connected product experiences from frontend to backend.";
  const badgeOne = content.hero_badge_1 || "React & Next.js";
  const badgeTwo = content.hero_badge_2 || "Node.js & FastAPI";
  const badgeThree = content.hero_badge_3 || "REST APIs & Databases";
  const locationLine =
    content.contact_subheading || "Alexandria, Egypt · Open to Remote";
  return (
    <header className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
      <Reveal className="grid gap-6" delay={80}>
        <div className="floating-soft inline-flex items-center gap-2 self-start rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          <HiSparkles />
          {heroKicker}
        </div>

        <div className="space-y-4">
          <div className="inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
            Available for new work
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
            {heroRole}
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold leading-tight text-[var(--text)]">
            {heroName}
          </h1>
          <p className="text-lg text-[var(--muted)] leading-relaxed">
            {heroSubtitle}
          </p>
          <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
            <HiOutlineLocationMarker className="text-[var(--accent)]" />
            {locationLine}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <span className="hover-surface rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--text)]">
            {badgeOne}
          </span>
          <span className="hover-surface rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--text)]">
            {badgeTwo}
          </span>
          <span className="hover-surface rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--text)]">
            {badgeThree}
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/projectes"
            className="hover-surface flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <FaArrowRightLong />
            <span>View Projects</span>
          </Link>
          <a
            href="https://drive.google.com/drive/folders/1bza3mMwSRCPbVWFXpAXbLMRMzcxXi7xt?usp=drive_link"
            className="hover-surface flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
            target="_blank"
            rel="noopener noreferrer"
          >
            <CiSaveDown1 className="text-xl" />
            <span>Download CV</span>
          </a>
          <Link
            href="/contact"
            className="hover-surface flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>Let&apos;s talk</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {socialLinks.slice(0, 2).map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="link-underline text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal className="relative" delay={180}>
        <div className="glow-pulse absolute -inset-5 rounded-[32px] border border-[var(--border)] bg-[var(--surface)]/70 rotate-2" />
        <a
          href={programing.src}
          target="_blank"
          rel="noreferrer"
          className="hover-surface relative block h-80 w-full overflow-hidden rounded-[32px] border border-[var(--border)] shadow-xl"
        >
          <Image
            src={programing}
            alt="programming"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover transition duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/70 via-transparent to-transparent" />
        </a>
        <div className="floating-soft absolute -bottom-6 left-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--muted)] shadow-lg">
          Building thoughtful, accessible web experiences.
        </div>
      </Reveal>
    </header>
  );
}
