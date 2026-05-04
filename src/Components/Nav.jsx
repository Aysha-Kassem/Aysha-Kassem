"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiOutlineViewList } from "react-icons/hi";
import { MdOutlineDarkMode, MdDarkMode } from "react-icons/md";
import { IoCloseSharp } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { openDarkMode, closeDarkMode } from "../redux/listSlice";
import LOGO from "../assets/imgs/icon.png";

export default function Nav() {
  const [openList, setOpenList] = useState(false);
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { darkMode } = useSelector((store) => store.listSlice);

  const navLinks = [
    { href: "/about", label: "About" },
    { href: "/projectes", label: "Projects" },
    { href: "/posts", label: "Posts" },
    { href: "/contact", label: "Contact" },
  ];

  const setTheme = (mode) => {
    window.localStorage.setItem("portfolio-theme", mode);
    if (mode === "dark") {
      dispatch(openDarkMode());
      return;
    }
    dispatch(closeDarkMode());
  };

  const linkClassName = (href) =>
    `link-underline transition ${
      pathname === href ? "text-[var(--accent)]" : "hover:text-[var(--accent)]"
    }`;

  return (
    <nav className="sticky top-0 z-50">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <div className="mt-4 flex items-center justify-between rounded-full border border-[var(--border)] bg-[var(--surface)]/85 px-4 py-3 shadow-[0_20px_40px_-30px_rgba(15,23,42,0.35)] backdrop-blur">
          <Link
            onClick={() => setOpenList(false)}
            href="/"
            className="flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
              <Image
                className="h-6 w-6"
                src={LOGO}
                alt="Logo"
                width={24}
                height={24}
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[0.65rem] uppercase tracking-[0.3em] text-[var(--muted)] sm:text-[0.7rem] sm:tracking-[0.35em]">
                Aysha
              </span>
              <span className="text-xs font-semibold text-[var(--text)] sm:text-sm">
                Portfolio
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-[var(--muted)] md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={linkClassName(item.href)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => setTheme(darkMode ? "light" : "dark")}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--muted)] transition hover:text-[var(--accent)]"
              aria-label={darkMode ? "Disable dark mode" : "Enable dark mode"}
            >
              {darkMode ? <MdDarkMode /> : <MdOutlineDarkMode />}
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setTheme(darkMode ? "light" : "dark")}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--muted)] transition hover:text-[var(--accent)]"
              aria-label={darkMode ? "Disable dark mode" : "Enable dark mode"}
            >
              {darkMode ? <MdDarkMode /> : <MdOutlineDarkMode />}
            </button>
            <button
              type="button"
              onClick={() => setOpenList((prev) => !prev)}
              aria-expanded={openList}
              aria-label="Toggle menu"
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--muted)] transition hover:text-[var(--accent)]"
            >
              {openList ? <IoCloseSharp /> : <HiOutlineViewList />}
            </button>
          </div>
        </div>

        {openList ? (
          <div className="reveal-in mt-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-4 text-sm font-medium text-[var(--muted)] shadow-lg backdrop-blur md:hidden">
            <div className="grid gap-2">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  onClick={() => setOpenList(false)}
                  href={item.href}
                  className={`rounded-lg px-3 py-2 transition hover:bg-[var(--surface-muted)] hover:text-[var(--accent)] ${
                    pathname === item.href
                      ? "bg-[var(--surface-muted)] text-[var(--accent)]"
                      : ""
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </nav>
  );
}


