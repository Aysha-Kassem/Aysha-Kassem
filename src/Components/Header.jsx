import { CiSaveDown1 } from "react-icons/ci";
import { FaArrowRightLong } from "react-icons/fa6";
import { HiSparkles } from "react-icons/hi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import Link from "next/link";
import Image from "next/image";
import programing from "../assets/imgs/programer.jpg";

export default function Header({ content = {} }) {
  const heroKicker = content.hero_kicker || "Portfolio";
  const heroName = content.hero_name || "Aysha Kassem";
  const heroSubtitle =
    content.hero_subtitle ||
    "Full Stack Web Developer building end-to-end web apps with modern UI, reliable APIs, and scalable back-end services.";
  const badgeOne = content.hero_badge_1 || "React & Next.js";
  const badgeTwo = content.hero_badge_2 || "Node.js & FastAPI";
  const badgeThree = content.hero_badge_3 || "REST APIs & Databases";
  const locationLine =
    content.contact_subheading || "Alexandria, Egypt · Open to Remote";
  return (
    <header className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
      <div className="grid gap-6">
        <div className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          <HiSparkles />
          {heroKicker}
        </div>

        <div className="space-y-4">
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
          <span className="px-3 py-1 rounded-full text-xs border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]">
            {badgeOne}
          </span>
          <span className="px-3 py-1 rounded-full text-xs border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]">
            {badgeTwo}
          </span>
          <span className="px-3 py-1 rounded-full text-xs border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]">
            {badgeThree}
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href="https://drive.google.com/drive/folders/1bza3mMwSRCPbVWFXpAXbLMRMzcxXi7xt?usp=drive_link"
            className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
            target="_blank"
            rel="noopener noreferrer"
          >
            <CiSaveDown1 className="text-xl" />
            <span>Download CV</span>
          </a>
          <Link
            href="/contact"
            className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <FaArrowRightLong />
            <span>Let's talk</span>
          </Link>
        </div>
      </div>

      <div className="relative">
        <div className="absolute -inset-5 rounded-[32px] border border-[var(--border)] bg-[var(--surface)]/70 rotate-2" />
        <a
          href={programing.src}
          target="_blank"
          rel="noreferrer"
          className="relative block h-80 w-full overflow-hidden rounded-[32px] border border-[var(--border)] shadow-xl"
        >
          <Image
            src={programing}
            alt="programming"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/70 via-transparent to-transparent" />
        </a>
        <div className="absolute -bottom-6 left-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--muted)] shadow-lg">
          Building thoughtful, accessible web experiences.
        </div>
      </div>
    </header>
  );
}
