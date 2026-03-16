// ICON
import { IoLogoInstagram } from "react-icons/io";
import { CiLinkedin } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

export default function Social() {
  return (
    <div className="grid gap-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 text-center shadow-sm">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
          Connect
        </p>
        <h3 className="text-xl font-semibold text-[var(--text)]">
          Follow me
        </h3>
        <p className="text-sm text-[var(--muted)]">
          You can find me on these platforms.
        </p>
      </div>
      <div className="flex justify-center flex-wrap gap-4">
        <a
          href="https://www.instagram.com/aish5.9?igsh=MTRkMXluZGUwOHl3OA=="
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)] transition hover:-translate-y-1 hover:text-[var(--accent)]"
          aria-label="Instagram"
        >
          <IoLogoInstagram className="text-xl" />
        </a>
        <a
          href="https://www.linkedin.com/in/aysha-kassem-111827313/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)] transition hover:-translate-y-1 hover:text-[var(--accent)]"
          aria-label="LinkedIn"
        >
          <CiLinkedin className="text-xl" />
        </a>
        <a
          href="https://www.facebook.com/shoshokassem59?mibextid=ZbWKwL"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)] transition hover:-translate-y-1 hover:text-[var(--accent)]"
          aria-label="Facebook"
        >
          <FaFacebookF className="text-xl" />
        </a>
        <a
          href="https://github.com/Aysha-Kassem"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)] transition hover:-translate-y-1 hover:text-[var(--accent)]"
          aria-label="GitHub"
        >
          <FaGithub className="text-xl" />
        </a>
      </div>
    </div>
  );
}
