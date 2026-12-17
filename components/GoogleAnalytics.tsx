"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import {
  CONSENT_EVENT,
  openCookieSettings,
  OPT_OUT,
  SHOW_CHOICE,
  ANALYTICS_ON,
  GA_ID,
  GTM_ID,
  OPEN_SETTINGS_EVENT,
  readConsent,
  writeConsent,
  type Consent,
} from "@/lib/analytics";

/**
 * Loads GA4 and/or Google Tag Manager, with an opt-out notice (default) or an
 * opt-in banner (see NEXT_PUBLIC_GA_CONSENT in lib/analytics.ts).
 * Nothing renders when neither ID is set.
 * Page views on client-side navigation are sent by GA4's enhanced measurement
 * ("page changes based on browser history events", on by default).
 */
export function GoogleAnalytics() {
  const [consent, setConsent] = useState<Consent>(SHOW_CHOICE ? null : "granted");
  const [ready, setReady] = useState(!SHOW_CHOICE);
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    if (!ANALYTICS_ON || !SHOW_CHOICE) return;
    const stored = readConsent();
    setConsent(stored ?? (OPT_OUT ? "granted" : null));
    setBannerOpen(stored === null);
    setReady(true);
    const onChange = (e: Event) => setConsent((e as CustomEvent<Consent>).detail);
    const onOpen = () => setBannerOpen(true);
    window.addEventListener(CONSENT_EVENT, onChange);
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpen);
    return () => {
      window.removeEventListener(CONSENT_EVENT, onChange);
      window.removeEventListener(OPEN_SETTINGS_EVENT, onOpen);
    };
  }, []);

  // Changing the choice after GA has loaded: switch it off or back on.
  useEffect(() => {
    if (!consent || typeof window.gtag !== "function") return;
    if (GA_ID) (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = consent === "denied";
    window.gtag("consent", "update", { analytics_storage: consent });
  }, [consent]);

  if (!ANALYTICS_ON || !ready) return null;

  function choose(value: "granted" | "denied") {
    writeConsent(value);
    setBannerOpen(false);
  }

  return (
    <>
      {consent === "granted" && (
        <>
          <Script id="google-tags-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
gtag('js', new Date());${
              GA_ID
                ? `
window['ga-disable-${GA_ID}'] = false;
gtag('config', '${GA_ID}', { allow_google_signals: false, allow_ad_personalization_signals: false });`
                : ""
            }${GTM_ID ? `\ndataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });` : ""}`}
          </Script>
          {GA_ID && (
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          )}
          {GTM_ID && (
            <Script src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
          )}
        </>
      )}
      {SHOW_CHOICE && bannerOpen && (
        <div
          role="region"
          aria-label={OPT_OUT ? "Analytics notice" : "Cookie choices"}
          className="fixed inset-x-0 bottom-0 z-50 border-t-4 border-forest bg-paper shadow-[0_-4px_16px_rgba(0,0,0,0.12)]"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="max-w-2xl text-ink">
              {OPT_OUT
                ? "We use Google Analytics to count visits and see which pages are useful. It sets cookies, and isn't used for advertising. You can turn it off."
                : "Can we use analytics cookies? They help us see which pages are useful. We only set them if you say yes."}{" "}
              <Link href="/privacy#analytics" className="link">Privacy notice</Link>
            </p>
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => choose("denied")}
                className="inline-flex min-h-11 items-center rounded-lg border-2 border-forest px-5 py-2 font-semibold text-forest hover:bg-forest-pale"
              >
                {OPT_OUT ? "Turn off analytics" : "Reject"}
              </button>
              <button
                type="button"
                onClick={() => choose("granted")}
                className="inline-flex min-h-11 items-center rounded-lg border-2 border-forest bg-forest px-5 py-2 font-semibold text-paper hover:bg-forest-deep"
              >
                {OPT_OUT ? "Keep analytics on" : "Accept"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/** Footer link that reopens the banner. Hidden when there's nothing to choose. */
export function CookieSettingsLink({ className }: { className?: string }) {
  if (!ANALYTICS_ON || !SHOW_CHOICE) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={openCookieSettings}
    >
      Cookie settings
    </button>
  );
}
