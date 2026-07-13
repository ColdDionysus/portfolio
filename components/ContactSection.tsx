"use client";

import { useEffect, useState, type FormEvent } from "react";
import { SectionHeading } from "./SectionHeading";
import { CTAArrow } from "./Doodles";

type Status = "idle" | "submitting" | "success" | "error";

function randomSmallInt() {
  return Math.floor(Math.random() * 8) + 1;
}

export function ContactSection() {
  // Randomized client-side only (after mount) so server and client markup match on first render.
  const [captcha, setCaptcha] = useState({ a: 3, b: 4 });
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client-only randomization to avoid a hydration mismatch, not a sync loop
    setCaptcha({ a: randomSmallInt(), b: randomSmallInt() });
  }, []);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [clientError, setClientError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setClientError("");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const honeypot = String(data.get("website") ?? "");
    const captchaAnswer = Number(data.get("captchaAnswer"));

    if (name.length < 2) {
      setClientError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setClientError("Please enter a valid email address.");
      return;
    }
    if (message.length < 10) {
      setClientError("Please enter a message (at least 10 characters).");
      return;
    }
    if (captchaAnswer !== captcha.a + captcha.b) {
      setClientError("That sum doesn't look right — please try again.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          message,
          honeypot,
          captchaA: captcha.a,
          captchaB: captcha.b,
          captchaAnswer,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setErrorMessage(body.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <section aria-label="Contact" className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-10">
      <SectionHeading doodle={<CTAArrow className="w-12 h-8" />}>Get in Touch</SectionHeading>

      <form onSubmit={handleSubmit} noValidate className="max-w-xl space-y-4">
        {/* Honeypot — hidden from real users, catches simple bots */}
        <div className="absolute w-px h-px overflow-hidden -m-px" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink mb-1 font-body">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            aria-required="true"
            className="w-full rounded-md border border-ink-soft/30 bg-paper px-3 py-2 text-sm font-body text-ink focus:outline-none focus:ring-2 focus:ring-highlight-strong"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink mb-1 font-body">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            aria-required="true"
            className="w-full rounded-md border border-ink-soft/30 bg-paper px-3 py-2 text-sm font-body text-ink focus:outline-none focus:ring-2 focus:ring-highlight-strong"
          />
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-medium text-ink mb-1 font-body">
            Company <span className="text-ink-soft font-normal">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="w-full rounded-md border border-ink-soft/30 bg-paper px-3 py-2 text-sm font-body text-ink focus:outline-none focus:ring-2 focus:ring-highlight-strong"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-ink mb-1 font-body">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            aria-required="true"
            className="w-full rounded-md border border-ink-soft/30 bg-paper px-3 py-2 text-sm font-body text-ink focus:outline-none focus:ring-2 focus:ring-highlight-strong"
          />
        </div>

        <div>
          <label htmlFor="captchaAnswer" className="block text-sm font-medium text-ink mb-1 font-body">
            Quick check — what is <span className="font-hand text-lg">{captcha.a} + {captcha.b}</span>?
          </label>
          <input
            id="captchaAnswer"
            name="captchaAnswer"
            type="number"
            inputMode="numeric"
            required
            aria-required="true"
            className="w-24 rounded-md border border-ink-soft/30 bg-paper px-3 py-2 text-sm font-body text-ink focus:outline-none focus:ring-2 focus:ring-highlight-strong"
          />
        </div>

        {clientError && (
          <p role="alert" className="text-sm text-red-700 font-body">
            {clientError}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-paper hover:bg-ink-soft transition-colors disabled:opacity-60 disabled:cursor-wait"
        >
          {status === "submitting" ? "Sending…" : "Send Message"}
        </button>

        <div aria-live="polite">
          {status === "success" && (
            <p className="font-hand text-xl text-ink mt-2">Message sent! ✍️ Thanks — I&apos;ll get back to you soon.</p>
          )}
          {status === "error" && (
            <p role="alert" className="font-hand text-xl text-red-700 mt-2">
              {errorMessage || "Something went wrong — please try again."}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
