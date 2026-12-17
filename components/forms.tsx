"use client";

import Script from "next/script";
import { useState, type ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const inputCls =
  "mt-1.5 block w-full min-h-11 rounded-lg border-2 border-slate/40 bg-white px-3 py-2 text-ink focus:border-forest";

export function Field({
  label,
  name,
  hint,
  required = false,
  type = "text",
  textarea = false,
  autoComplete,
}: {
  label: string;
  name: string;
  hint?: string;
  required?: boolean;
  type?: string;
  textarea?: boolean;
  autoComplete?: string;
}) {
  const hintId = hint ? `${name}-hint` : undefined;
  return (
    <div>
      <label htmlFor={name} className="block font-semibold text-ink">
        {label}
        {!required && <span className="font-normal text-slate"> (optional)</span>}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-slate">
          {hint}
        </p>
      )}
      {textarea ? (
        <textarea id={name} name={name} required={required} rows={4} aria-describedby={hintId} className={inputCls} />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          aria-describedby={hintId}
          className={inputCls}
        />
      )}
    </div>
  );
}

/** Hidden from people, tempting to bots. Any value means spam. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="company_fax">Company fax</label>
      <input id="company_fax" name="company_fax" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function Turnstile() {
  if (!SITE_KEY) return null;
  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
      <div className="cf-turnstile" data-sitekey={SITE_KEY} data-response-field-name="turnstile" />
    </>
  );
}

type Status = { state: "idle" | "sending" | "done" | "error"; message?: string };

/** Posts the form as JSON and shows the result in place. */
export function AjaxForm({
  endpoint,
  submitLabel,
  success,
  children,
  analyticsName,
}: {
  endpoint: string;
  /** Sent to GA4 as form_name on a successful submit. */
  analyticsName?: string;
  submitLabel: string;
  success: ReactNode;
  children: ReactNode;
}) {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ state: "sending" });
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && body.ok) {
        setStatus({ state: "done" });
        if (analyticsName) trackEvent("generate_lead", { form_name: analyticsName });
      }
      else setStatus({ state: "error", message: body.error || "Something went wrong. Please try again." });
    } catch {
      setStatus({ state: "error", message: "Something went wrong. Please check your connection and try again." });
    }
  }

  if (status.state === "done") {
    return (
      <div role="status" className="rounded-2xl border-l-4 border-forest bg-forest-pale p-6 text-ink">
        {success}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-5" noValidate={false}>
      {children}
      <Honeypot />
      <Turnstile />
      {status.state === "error" && (
        <p role="alert" className="rounded-lg border-l-4 border-error bg-white p-4 font-semibold text-error">
          {status.message}
        </p>
      )}
      <button
        type="submit"
        disabled={status.state === "sending"}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest px-6 py-3 font-semibold text-paper hover:bg-forest-deep disabled:opacity-60"
      >
        {status.state === "sending" ? "Sending…" : submitLabel} <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
