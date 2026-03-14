"use client";

import { useState } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { IoIosShareAlt } from "react-icons/io";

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
    <div className="grid md:grid-cols-2 gap-5">
      {/* Left Section */}
      <div className="md:py-32 flex flex-col gap-5">
        <h3 className="font-bold text-3xl text-black dark:text-white">
          {heading} <hr className="size-2/3" />
        </h3>
        <div className="grid gap-5">
          <div>
            <h3 className="text-lg text-zinc-800 dark:text-zinc-300 font-bold">
              {subheading}
            </h3>
            <p className="text-zinc-700 dark:text-zinc-500 flex items-center gap-1">
              <IoIosShareAlt />
              {intro}
            </p>
            <p className="text-sm max-w-md text-zinc-600 dark:text-zinc-400">
              {body}
            </p>
          </div>
          <div>
            <h1 className="font-bold text-lg text-zinc-900 dark:text-zinc-200">
              Contact details
            </h1>
            <div className="text-zinc-600 dark:text-zinc-400">
              <h3 className="flex items-center gap-2">
                <MdOutlineEmail />
                {contactEmail}
              </h3>
              <h3 className="flex items-center gap-2">
                <FaWhatsapp />
                {contactPhone}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Contact Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 text-zinc-900 dark:text-zinc-200 rounded-lg flex flex-col gap-7 p-5 shadow-lg"
      >
        <h1 className="font-bold text-xl">Contact Form</h1>

        {/* Error Message */}
        {error ? (
          <div
            className="bg-red-100 border-red-400 text-red-700 p-3 rounded"
            role="alert"
            aria-live="polite"
          >
            {error}
          </div>
        ) : null}

        {/* Success Message */}
        {success ? (
          <div
            className="bg-green-100 border-green-400 text-green-700 p-3 rounded"
            role="status"
            aria-live="polite"
          >
            {success}
          </div>
        ) : null}

        <div className="flex flex-col gap-5">
          {fields.map((field) => (
            <div key={field.name} className="flex flex-col">
              <label htmlFor={field.name}>{field.label}</label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                className="rounded-lg bg-gray-100 p-3"
                required
              />
            </div>
          ))}
          <div className="flex flex-col">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              className="rounded-lg bg-gray-100 p-3 h-36"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-black hover:bg-gray-700 text-white rounded-lg p-3 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </div>
      </form>
    </div>
  );
}
