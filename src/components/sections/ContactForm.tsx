"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { FORM_ENDPOINT } from "@/lib/constants";

type Status = "idle" | "sending" | "success" | "error" | "not-connected";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-indigo-400/60 focus:bg-white/10";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!FORM_ENDPOINT.startsWith("http")) {
      setStatus("not-connected");
      return;
    }

    const form = e.currentTarget;
    setStatus("sending");

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (res.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
    >
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm text-white/70">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Your name"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm text-white/70">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm text-white/70">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="How can I help you?"
          className={`${fieldClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-medium transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
        <Send size={16} />
      </button>

      <p role="status" aria-live="polite" className="min-h-5 text-center text-sm">
        {status === "success" && (
          <span className="text-emerald-400">
            Thank you! Your message was sent.
          </span>
        )}
        {status === "error" && (
          <span className="text-red-400">
            Something went wrong. Please try again.
          </span>
        )}
        {status === "not-connected" && (
          <span className="text-amber-400">
            The form isn&apos;t connected yet. Add your Formspree URL in
            constants.ts.
          </span>
        )}
      </p>
    </form>
  );
}