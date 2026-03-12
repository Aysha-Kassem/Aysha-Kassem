"use client";

import { useSelector } from "react-redux";
import { FaWhatsapp } from "react-icons/fa";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";

export default function RootShell({ children }) {
  const { darkMode } = useSelector((store) => store.listSlice);

  return (
    <div className={`${darkMode ? "dark" : ""} relative`}>
      <div className="min-h-svh bg-slate-50 dark:bg-zinc-800 transition-all">
        <Nav />
        <main className="mt-5 p-10 md:px-16">{children}</main>
        <Footer />
      </div>
      <div className="fixed right-5 bottom-5 bg-zinc-900 dark:bg-zinc-200 text-zinc-200 dark:text-zinc-900 rounded-full text-xl p-2">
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
