"use client";

import { useState } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { IoIosShareAlt } from "react-icons/io";
import Social from "../Components/Social";
import Reveal from "../Components/Reveal";

const fields = [
  { name: "fullName", label: "Full Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
];

export default function Contact({ content = {} }) {
  const heading = content.contact_heading || "Contact with me.";
  const subheading =
    content.contact_subheading || "Are you ready to work together?";
  const intro = content.contact_intro || "Let's start a project! Hire me.";
  const body =
    content.contact_body ||
    "I'm Open To Any Communication! Feel Free To Contact Me Any Convenient Way! I'm Always Interested In Hearing About New Projects And Opportunities.";
  const contactEmail = content.contact_email || "ayshakassem59@gmail.com";
  const contactPhone = content.contact_phone || "+201096384780";
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    const data = {
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/sendEmail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        setSuccess(result.success || "Message sent successfully!");
        e.target.reset();
      } else {
        setError(result.error || "Failed to send the message.");
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <Reveal className="grid gap-6">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">
            Contact
          </p>
          <h3 className="text-3xl font-semibold text-[var(--text)]">
            {heading}
          </h3>
          <p className="text-sm font-semibold text-[var(--text)]">
            {subheading}
          </p>
          <p className="text-sm text-[var(--muted)] flex items-center gap-2">
            <IoIosShareAlt className="text-[var(--accent)]" />
            {intro}
          </p>
          <p className="text-sm text-[var(--muted)] max-w-md">{body}</p>
        </div>
        <div className="grid gap-4">
          <div className="hover-surface rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 p-4">
            <h4 className="text-sm font-semibold text-[var(--text)]">
              Contact details
            </h4>
            <div className="mt-3 grid gap-2 text-sm text-[var(--muted)]">
              <span className="flex items-center gap-2">
                <MdOutlineEmail className="text-[var(--accent)]" />
                {contactEmail}
              </span>
              <span className="flex items-center gap-2">
                <FaWhatsapp className="text-[var(--accent)]" />
                {contactPhone}
              </span>
            </div>
          </div>
          <Social />
          <div className="hover-surface rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4 text-sm text-[var(--muted)]">
            Available for freelance work, collaborations, and remote roles.
          </div>
        </div>
      </Reveal>

      <Reveal
        as="form"
        onSubmit={handleSubmit}
        delay={120}
        className="hover-surface rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 shadow-lg"
      >
        <div className="space-y-2">
          <h1 className="text-xl font-semibold text-[var(--text)]">
            Contact Form
          </h1>
          <p className="text-sm text-[var(--muted)]">
            Share a few details and I will reply quickly.
          </p>
        </div>

        {error ? (
          <div
            className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            role="alert"
            aria-live="polite"
          >
            {error}
          </div>
        ) : null}

        {success ? (
          <div
            className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700"
            role="status"
            aria-live="polite"
          >
            {success}
          </div>
        ) : null}

        <div className="mt-6 grid gap-4">
          {fields.map((field) => (
            <div key={field.name} className="grid gap-2">
              <label
                htmlFor={field.name}
                className="text-sm font-medium text-[var(--text)]"
              >
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/30"
                required
              />
            </div>
          ))}
          <div className="grid gap-2">
            <label
              htmlFor="message"
              className="text-sm font-medium text-[var(--text)]"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              className="h-36 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/30"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="hover-surface rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </div>
      </Reveal>
    </div>
  );
}
