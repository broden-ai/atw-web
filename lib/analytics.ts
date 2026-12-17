/**
 * Google Analytics 4 helpers.
 *
 * Google tags load only when NEXT_PUBLIC_GA_MEASUREMENT_ID or NEXT_PUBLIC_GTM_ID
 * is set, and never for a visitor who has turned analytics off.
 */

export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
/** Google Tag Manager container (GTM-XXXXXXX). Use this or GA_ID, not usually both. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";
export const ANALYTICS_ON = Boolean(GA_ID || GTM_ID);

/**
 * NEXT_PUBLIC_GA_CONSENT:
 * - "optout" (default): analytics run unless the visitor turns them off. Relies on
 *   the PECR statistical-purposes exception (Data (Use and Access) Act 2025, in
 *   force 5 Feb 2026): stats only, Google as processor (Signals and data sharing
 *   off in GA4), clear notice and a free, simple way to object.
 * - "optin": nothing loads until the visitor clicks Accept.
 * - "off": always on, no notice (not recommended).
 */
const MODE = process.env.NEXT_PUBLIC_GA_CONSENT || "optout";
export const OPT_OUT = MODE !== "optin";
export const SHOW_CHOICE = MODE !== "off";

export const CONSENT_KEY = "atw-analytics-consent";
export const CONSENT_EVENT = "atw:consent-change";
export const OPEN_SETTINGS_EVENT = "atw:open-cookie-settings";

export type Consent = "granted" | "denied" | null;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function readConsent(): Consent {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: "granted" | "denied") {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
  if (value === "denied") clearGaCookies();
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

/** Removes the _ga cookies GA set, for when someone withdraws consent. */
function clearGaCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (!name.startsWith("_ga")) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

/**
 * Sends an event: to GA4 directly when it's loaded, and as a dataLayer event
 * for Tag Manager when GTM is loaded. Does nothing without consent or an ID.
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || readConsent() === "denied") return;
  if (GA_ID && typeof window.gtag === "function") window.gtag("event", name, params);
  if (GTM_ID && Array.isArray(window.dataLayer)) window.dataLayer.push({ event: name, ...params });
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
