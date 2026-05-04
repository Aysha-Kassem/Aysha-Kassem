"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaWhatsapp } from "react-icons/fa";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import BackToTop from "../Components/BackToTop";
import { setDarkMode } from "../redux/listSlice";

export default function RootShell({ children }) {
  const dispatch = useDispatch();
  const { darkMode } = useSelector((store) => store.listSlice);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    dispatch(setDarkMode(savedTheme ? savedTheme === "dark" : prefersDark));
  }, [dispatch]);

  return (
    <div className={`${darkMode ? "dark" : ""} relative`}>
      <div
        className="relative min-h-svh overflow-hidden bg-[var(--bg)] text-[var(--text)] transition-[background-color,color] duration-500 [--bg:#f7f2ea] [--surface:#fffaf4] [--surface-muted:#f1e9de] [--border:#e6dbcf] [--text:#17212b] [--muted:#465463] [--accent:#0f766e] [--accent-strong:#0d9488] [--accent-soft:#ccfbf1] [--accent-warm:#f59e0b] dark:[--bg:#11161c] dark:[--surface:#1a222c] dark:[--surface-muted:#202a35] dark:[--border:#334155] dark:[--text:#eef2f7] dark:[--muted:#aeb8c5] dark:[--accent:#7dd3c7] dark:[--accent-strong:#5fc9bb] dark:[--accent-soft:#18353a] dark:[--accent-warm:#d6a85f]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[var(--accent-soft)]/70 blur-3xl dark:bg-[var(--accent-soft)]/22"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-32 -left-20 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl dark:bg-amber-300/8"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl dark:bg-teal-300/8"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_circle_at_85%_20%,rgba(13,148,136,0.08),transparent_55%)] dark:bg-[radial-gradient(900px_circle_at_85%_20%,rgba(125,211,199,0.06),transparent_58%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:34px_34px] dark:opacity-20"
        />
        <Nav />
        <main className="relative mt-6 px-5 pb-20 md:mt-8 md:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
        <Footer />
      </div>
      <BackToTop />
      <div className="fixed right-5 bottom-5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] p-3 text-xl shadow-lg">
        <a
          href="https://wa.me/201096384780"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp />
        </a>
      </div>
    </div>
  );
}
