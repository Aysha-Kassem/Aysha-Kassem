"use client";

import { useEffect, useState } from "react";
import { FaArrowUpLong } from "react-icons/fa6";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 320);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="hover-surface fixed right-5 bottom-20 z-40 rounded-full border border-[var(--border)] bg-[var(--surface)] p-3 text-[var(--text)] shadow-lg"
      aria-label="Back to top"
    >
      <FaArrowUpLong />
    </button>
  );
}
