"use client";

import { useState, type FormEvent } from "react";

type ContactResponse = { ok?: boolean; error?: string };

/** Owns the contact form's submit lifecycle; the component only renders. */
export function useContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitted(false);

    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (key: string) => String(data.get(key) ?? "").trim();

    const payload = {
      name: field("name"),
      email: field("email"),
      subject: field("subject"),
      message: field("message"),
      company: field("company"), // honeypot
    };

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      setError("Please fill out all required fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as ContactResponse;

      if (!response.ok || !result.ok) {
        setError(result.error || "Something went wrong. Please try again.");
        return;
      }
      form.reset();
      setIsSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return { handleSubmit, isSubmitting, isSubmitted, error };
}
