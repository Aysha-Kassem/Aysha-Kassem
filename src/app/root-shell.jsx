"use client";

import { useSelector } from "react-redux";
import { FaWhatsapp } from "react-icons/fa";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";

export default function RootShell({ children }) {
  const { darkMode } = useSelector((store) => store.listSlice);

  return (
    <div className={`${darkMode ? "dark" : ""} relative`}>
      <div className="relative min-h-svh bg-[#f7f2ed] dark:bg-[#0c1117] text-zinc-900 dark:text-zinc-100 transition-colors overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 -right-10 h-64 w-64 rounded-full bg-emerald-300/40 blur-3xl dark:bg-emerald-500/20"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-40 -left-20 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl dark:bg-orange-500/10"
        />
        <Nav />
        <main className="relative mt-5 p-6 md:p-12 lg:px-20">{children}</main>
        <Footer />
      </div>
      <div className="fixed right-5 bottom-5 bg-zinc-900 dark:bg-zinc-200 text-zinc-200 dark:text-zinc-900 rounded-full text-xl p-2 shadow-lg">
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
