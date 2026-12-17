"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Field, Honeypot, Turnstile } from "@/components/forms";
import { trackEvent } from "@/lib/analytics";

const STEPS = ["About you", "Your UK plans", "LinkedIn profiles"] as const;
const MAX_EXTRA = 3; // linkedin_2 to linkedin_4

const inputCls =
  "block w-full min-h-11 rounded-lg border-2 border-slate/40 bg-white px-3 py-2 text-ink focus:border-forest";

type Status = { state: "idle" | "sending" | "done" | "error"; message?: string };

/**
 * The free UK Snapshot request form, in three short steps (modelled on the
 * broden.ai Snapshot form). Every step stays in the DOM so one submit sends
 * all fields to /api/snapshot; each step is checked before moving on.
 */
export function SnapshotForm({ bookHref }: { bookHref: string }) {
  const [step, setStep] = useState(0);
  const [extra, setExtra] = useState(0);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const stepRefs = useRef<(HTMLFieldSetElement | null)[]>([]);
  const headingRef = useRef<HTMLParagraphElement>(null);

  function stepIsValid(i: number) {
    const el = stepRefs.current[i];
    if (!el) return true;
    for (const input of Array.from(el.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea"))) {
      if (!input.checkValidity()) {
        input.reportValidity();
        return false;
      }
    }
    return true;
  }

  function go(to: number) {
    if (to > step && !stepIsValid(step)) return;
    setStep(to);
    setStatus({ state: "idle" });
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < STEPS.length - 1) return go(step + 1);
    for (let i = 0; i < STEPS.length; i++) {
      if (stepRefs.current[i]?.querySelector(":invalid")) {
        setStep(i);
        requestAnimationFrame(() => stepIsValid(i));
        return;
      }
    }
    setStatus({ state: "sending" });
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/snapshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && body.ok) {
        setStatus({ state: "done" });
        trackEvent("generate_lead", { form_name: "uk_snapshot" });
      }
      else setStatus({ state: "error", message: body.error || "Something went wrong. Please try again." });
    } catch {
      setStatus({ state: "error", message: "Something went wrong. Please check your connection and try again." });
    }
  }

  if (status.state === "done") {
    return (
      <div role="status" className="py-4">
        <p className="font-heading text-2xl font-bold text-ink">Thank you. Your request is in.</p>
        <p className="mt-3">
          We&apos;ll review it and be in touch by email. If you&apos;d rather talk first,{" "}
          <Link className="link" href={bookHref}>
            book a free 30-minute call
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      <div className="flex items-center gap-2" aria-hidden="true">
        {STEPS.map((_, i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-forest" : "bg-stone"}`} />
        ))}
      </div>
      <p ref={headingRef} tabIndex={-1} className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate outline-none">
        Step {step + 1} of {STEPS.length} · {STEPS[step]}
      </p>

      <fieldset ref={(el) => { stepRefs.current[0] = el; }} hidden={step !== 0} className="mt-4 space-y-5">
        <legend className="sr-only">About you</legend>
        <Field label="First name" name="first_name" required autoComplete="given-name" />
        <Field label="Work email" name="email" type="email" required autoComplete="email" />
        <Field label="Company name" name="company" required autoComplete="organization" />
        <Field label="Company website" name="website" required hint="Your main (Irish) website." autoComplete="url" />
      </fieldset>

      <fieldset ref={(el) => { stepRefs.current[1] = el; }} hidden={step !== 1} className="mt-4 space-y-5">
        <legend className="sr-only">Your UK plans</legend>
        <p className="text-slate">All optional, but the more you tell us, the sharper your Snapshot.</p>
        <Field label="What you sell" name="what_you_sell" textarea hint="In a sentence or two." />
        <Field label="Who you most want to win in the UK" name="customer" hint="The kind of customer, sector or role." />
        <Field label="Where in the UK you want to win" name="where_to_win" hint="Regions, sectors or both." />
        <Field label="Your main goal for the UK in the next 12 months" name="main_goal" />
        <Field label="UK plans and timing" name="uk_plans" textarea hint="Hires, an office, funding, a trade mission: anything planned." />
      </fieldset>

      <fieldset ref={(el) => { stepRefs.current[2] = el; }} hidden={step !== 2} className="mt-4 space-y-4">
        <legend className="sr-only">LinkedIn profiles</legend>
        <p className="text-slate">
          Yours first, then your senior colleagues or company page. The more you add, the sharper your Snapshot.
        </p>
        <div>
          <label htmlFor="linkedin_1" className="block font-semibold text-ink">
            Your LinkedIn profile
          </label>
          <input
            id="linkedin_1"
            name="linkedin_1"
            type="url"
            required
            placeholder="https://www.linkedin.com/in/your-name"
            className={`mt-1.5 ${inputCls}`}
          />
        </div>
        {Array.from({ length: extra }, (_, i) => (
          <input
            key={i}
            name={`linkedin_${i + 2}`}
            type="url"
            aria-label={`Another LinkedIn profile ${i + 1} (optional)`}
            placeholder="https://www.linkedin.com/in/…"
            className={inputCls}
          />
        ))}
        {extra < MAX_EXTRA && (
          <button type="button" onClick={() => setExtra(extra + 1)} className="font-semibold text-forest underline-offset-4 hover:underline">
            + Add another profile
          </button>
        )}
      </fieldset>

      <Honeypot />
      {step === STEPS.length - 1 && <Turnstile />}

      {status.state === "error" && (
        <p role="alert" className="mt-5 rounded-lg border-l-4 border-error bg-white p-4 font-semibold text-error">
          {status.message}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest px-6 py-3 font-semibold text-paper hover:bg-forest-deep disabled:opacity-60"
        >
          {step < STEPS.length - 1 ? "Continue" : status.state === "sending" ? "Sending…" : "Request my Snapshot"}{" "}
          <span aria-hidden="true">→</span>
        </button>
        {step > 0 && (
          <button type="button" onClick={() => go(step - 1)} className="min-h-11 font-semibold text-slate hover:text-ink">
            Back
          </button>
        )}
      </div>

      {step === STEPS.length - 1 && (
        <p className="mt-5 text-sm text-slate">
          We use these details only to prepare your UK Snapshot and contact you about it. See our{" "}
          <Link href="/privacy" className="link">
            privacy notice
          </Link>
          .
        </p>
      )}
    </form>
  );
}
