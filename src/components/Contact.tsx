"use client";

import { FormEvent, useState } from "react";
import { CONTACT_SUBJECT_OPTIONS } from "@/constants/site";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);
    setIsSubmitted(false);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim(); // honeypot

    if (!name || !email || !subject || !message) {
      setSubmitError("Please fill out all required fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          company,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setSubmitError(data.error || "Something went wrong. Please try again.");
        return;
      }

      form.reset();
      setIsSubmitted(true);
    } catch (error) {
      const messageText =
        error instanceof Error ? error.message : "Failed to send message.";
      setSubmitError(messageText);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-4" id="contact" aria-labelledby="contact-heading">
      <div className="bg-white dark:bg-[#1a242f] border border-[#e5e7eb] dark:border-[#283039] rounded-xl p-8 space-y-6">
        <h2 id="contact-heading" className="text-4xl font-extrabold leading-tight">
          Let&apos;s build
          <br />
          <span className="text-primary">something great</span> together.
        </h2>
        <p className="text-[#4a5568] dark:text-[#9dabb9]">
          I&apos;m currently accepting new projects and consulting
          opportunities. Reach out via the form or my social handles.
        </p>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">mail</span>
            </div>
            <div>
              <p className="text-xs text-[#9dabb9] uppercase font-bold">
                Email
              </p>
              <p className="text-sm font-bold">chan.boonpituck@gmail.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">distance</span>
            </div>
            <div>
              <p className="text-xs text-[#9dabb9] uppercase font-bold">
                Location
              </p>
              <p className="text-sm font-bold">Bangkok, Thailand</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white dark:bg-[#1a242f] border border-[#e5e7eb] dark:border-[#283039] rounded-xl p-8">
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Honeypot field (hidden) */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-company" className="text-xs font-bold uppercase tracking-wider text-[#9dabb9]">
              Company
            </label>
            <input
              id="contact-company"
              className="w-full bg-background-light dark:bg-[#283039] border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-label="Company (leave empty)"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-[#9dabb9]">
                Name
              </label>
              <input
                id="contact-name"
                className="w-full bg-background-light dark:bg-[#283039] border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                placeholder="John Doe…"
                type="text"
                name="name"
                autoComplete="name"
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-email" className="text-xs font-bold uppercase tracking-wider text-[#9dabb9]">
                Email
              </label>
              <input
                id="contact-email"
                className="w-full bg-background-light dark:bg-[#283039] border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                placeholder="john@example.com…"
                type="email"
                name="email"
                autoComplete="email"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="contact-subject" className="text-xs font-bold uppercase tracking-wider text-[#9dabb9]">
              Subject
            </label>
            <select
              id="contact-subject"
              className="w-full bg-background-light dark:bg-[#283039] border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              name="subject"
              defaultValue={CONTACT_SUBJECT_OPTIONS[0]}
              required
            >
              {CONTACT_SUBJECT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-[#9dabb9]">
              Message
            </label>
            <textarea
              id="contact-message"
              className="w-full bg-background-light dark:bg-[#283039] border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              placeholder="How can I help you?…"
              rows={4}
              name="message"
              required
            />
          </div>

          {submitError ? (
            <div
              className="rounded-lg border border-red-500/30 bg-red-500/10 p-3"
              role="alert"
              aria-live="polite"
            >
              <p className="text-sm text-red-200 dark:text-red-200">
                {submitError}
              </p>
            </div>
          ) : null}

          {isSubmitted ? (
            <div
              className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3"
              role="status"
              aria-live="polite"
            >
              <p className="text-sm text-emerald-200 dark:text-emerald-200">
                Message sent successfully. Thank you!
              </p>
            </div>
          ) : null}

          <button
            className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            type="submit"
            disabled={isSubmitting}
          >
            <span>{isSubmitting ? "Sending…" : "Send message"}</span>
            <span className="material-symbols-outlined text-sm!" aria-hidden>send</span>
          </button>
        </form>
      </div>
    </section>
  );
}

