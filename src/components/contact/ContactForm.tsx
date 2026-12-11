"use client";

import { CONTACT_SUBJECT_OPTIONS } from "@/constants/contact";
import { useContactForm } from "@/hooks/useContactForm";
import Field, { FIELD_CLASS } from "./Field";

export default function ContactForm() {
  const { handleSubmit, isSubmitting, isSubmitted, error } = useContactForm();

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      {/* Honeypot: hidden from humans, bots fill it in */}
      <div className="hidden" aria-hidden="true">
        <input
          className={FIELD_CLASS}
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-label="Company (leave empty)"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field id="contact-name" label="Name">
          <input id="contact-name" className={FIELD_CLASS} placeholder="John Doe…" type="text" name="name" autoComplete="name" required />
        </Field>
        <Field id="contact-email" label="Email">
          <input id="contact-email" className={FIELD_CLASS} placeholder="john@example.com…" type="email" name="email" autoComplete="email" required />
        </Field>
      </div>

      <Field id="contact-subject" label="Subject">
        <select id="contact-subject" className={FIELD_CLASS} name="subject" defaultValue={CONTACT_SUBJECT_OPTIONS[0]} required>
          {CONTACT_SUBJECT_OPTIONS.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </Field>

      <Field id="contact-message" label="Message">
        <textarea id="contact-message" className={FIELD_CLASS} placeholder="How can I help you?…" rows={4} name="message" required />
      </Field>

      {error ? (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3" role="alert" aria-live="polite">
          <p className="text-sm text-red-200">{error}</p>
        </div>
      ) : null}

      {isSubmitted ? (
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3" role="status" aria-live="polite">
          <p className="text-sm text-emerald-200">Message sent successfully. Thank you!</p>
        </div>
      ) : null}

      <button
        className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 font-bold text-black transition-all hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        type="submit"
        disabled={isSubmitting}
      >
        <span>{isSubmitting ? "Sending…" : "Send message"}</span>
        <span className="material-symbols-outlined text-sm!" aria-hidden>send</span>
      </button>
    </form>
  );
}
