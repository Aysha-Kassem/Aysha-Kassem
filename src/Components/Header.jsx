// ICON
import { CiSaveDown1 } from "react-icons/ci";
import { FaArrowRightLong } from "react-icons/fa6";
import { HiSparkles } from "react-icons/hi";
import Link from "next/link";

// IMG
import programing from "../assets/imgs/programer.jpg";
import Image from "next/image";

export default function Header({ content = {} }) {
  const heroKicker = content.hero_kicker || "Portfolio";
  const heroName = content.hero_name || "Aysha Kassem";
  const heroSubtitle =
    content.hero_subtitle ||
    "Web Designer & Developer focused on clean interfaces, thoughtful experiences, and modern frontend engineering.";
  const badgeOne = content.hero_badge_1 || "Frontend Development";
  const badgeTwo = content.hero_badge_2 || "UI/UX Collaboration";
  const badgeThree = content.hero_badge_3 || "React & Next.js";
  return (
    <header className="grid gap-12 md:grid-cols-2 items-center">
      <div className="grid gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-400">
            <HiSparkles />
            {heroKicker}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-200">
            {heroName}
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {heroSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <span className="px-3 py-1 rounded-full text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200">
            {badgeOne}
          </span>
          <span className="px-3 py-1 rounded-full text-xs bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-200">
            {badgeTwo}
          </span>
          <span className="px-3 py-1 rounded-full text-xs bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-200">
            {badgeThree}
          </span>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href="https://drive.google.com/drive/folders/1bza3mMwSRCPbVWFXpAXbLMRMzcxXi7xt?usp=drive_link"
            className="flex items-center gap-2 bg-zinc-900 text-zinc-100 dark:bg-zinc-200 dark:text-zinc-900 px-4 py-2 rounded-lg hover:opacity-90"
            target="_blank"
            rel="noopener noreferrer"
          >
            <CiSaveDown1 className="text-xl" />
            <span>Download CV</span>
          </a>
          <Link
            href="/contact"
            className="flex items-center gap-2 border border-zinc-300 dark:border-zinc-700 px-4 py-2 rounded-lg text-zinc-800 dark:text-zinc-200"
          >
            <FaArrowRightLong />
            <span>Let's talk</span>
          </Link>
        </div>
      </div>

      <div className="relative">
        <div className="absolute -top-6 -left-6 h-full w-full rounded-3xl border border-emerald-200/60 dark:border-emerald-500/20" />
        <div className="relative w-full h-80 md:h-[420px] rounded-3xl overflow-hidden shadow-xl">
          <Image
            src={programing}
            alt="programming"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </header>
  );
}
