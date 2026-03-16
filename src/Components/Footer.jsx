import { IoLogoInstagram } from "react-icons/io";
import { CiLinkedin } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="mt-16 pb-10">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-sm">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
                Portfolio
              </p>
              <h3 className="text-xl font-semibold text-[var(--text)]">
                Aysha Kassem
              </h3>
              <p className="text-sm text-[var(--muted)]">
                Full Stack Web Developer delivering complete web solutions from
                UI to backend APIs.
              </p>
            </div>
            <div className="space-y-3 text-sm text-[var(--muted)]">
              <h4 className="text-sm font-semibold text-[var(--text)]">
                Quick Links
              </h4>
              <div className="grid gap-2">
                <a className="hover:text-[var(--accent)]" href="/about">
                  About
                </a>
                <a className="hover:text-[var(--accent)]" href="/projectes">
                  Projects
                </a>
                <a className="hover:text-[var(--accent)]" href="/posts">
                  Posts
                </a>
                <a className="hover:text-[var(--accent)]" href="/contact">
                  Contact
                </a>
              </div>
            </div>
            <div className="space-y-3 text-sm text-[var(--muted)]">
              <h4 className="text-sm font-semibold text-[var(--text)]">
                Reach Out
              </h4>
              <div className="grid gap-2">
                <span>ayshakassem59@gmail.com</span>
                <span>+20 109 638 4780</span>
              </div>
              <div className="flex gap-3 text-[var(--text)]">
                <a
                  href="https://www.instagram.com/aish5.9?igsh=MTRkMXluZGUwOHl3OA=="
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] transition hover:text-[var(--accent)]"
                >
                  <IoLogoInstagram />
                </a>
                <a
                  href="https://www.linkedin.com/in/aysha-kassem-111827313/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] transition hover:text-[var(--accent)]"
                >
                  <CiLinkedin />
                </a>
                <a
                  href="https://www.facebook.com/shoshokassem59?mibextid=ZbWKwL"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] transition hover:text-[var(--accent)]"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="https://x.com/aish559?t=-5-UnYdZA5vLR7Ka4J_A9g&s=09"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X (Twitter)"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] transition hover:text-[var(--accent)]"
                >
                  <FaXTwitter />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-6 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted)]">
            Copyright &copy;2024 All rights reserved | Developed by{" "}
            <strong className="text-[var(--text)]">Aysha Kassem</strong>
          </div>
        </div>
      </div>
    </footer>
  );
}
