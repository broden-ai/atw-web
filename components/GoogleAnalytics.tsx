"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import {
  CONSENT_EVENT,
  openCookieSettings,
  CONSENT_REQUIRED,
  GA_ID,
  OPEN_SETTINGS_EVENT,
  readConsent,
  writeConsent,
  type Consent,
} from "@/lib/analytics";

/**
 * Loads GA4 and, unless NEXT_PUBLIC_GA_CONSENT=off, asks for consent first.
 * Nothing renders when NEXT_PUBLIC_GA_MEASUREMENT_ID is not set.
 * Page views on client-side navigation are sent by GA4's enhanced measurement
 * ("page changes based on browser history events", on by default).
 */
export function GoogleAnalytics() {
  const [consent, setConsent] = useState<Consent>(CONSENT_REQUIRED ? null : "granted");
  const [ready, setReady] = useState(!CONSENT_REQUIRED);
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    if (!GA_ID || !CONSENT_REQUIRED) return;
    const stored = readConsent();
    setConsent(stored);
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
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = consent === "denied";
    window.gtag("consent", "update", { analytics_storage: consent });
  }, [consent]);

  if (!GA_ID || !ready) return null;

  function choose(value: "granted" | "denied") {
    writeConsent(value);
    setBannerOpen(false);
  }

  return (
    <>
      {consent === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
window['ga-disable-${GA_ID}'] = false;
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });`}
          </Script>
        </>
      )}
      {CONSENT_REQUIRED && bannerOpen && (
        <div
          role="region"
          aria-label="Cookie choices"
          className="fixed inset-x-0 bottom-0 z-50 border-t-4 border-forest bg-paper shadow-[0_-4px_16px_rgba(0,0,0,0.12)]"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="max-w-2xl text-ink">
              Can we use analytics cookies? They help us see which pages are useful. We only set them if you say
              yes. <Link href="/privacy#analytics" className="link">Privacy notice</Link>
            </p>
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => choose("denied")}
                className="inline-flex min-h-11 items-center rounded-lg border-2 border-forest px-5 py-2 font-semibold text-forest hover:bg-forest-pale"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => choose("granted")}
                className="inline-flex min-h-11 items-center rounded-lg border-2 border-forest bg-forest px-5 py-2 font-semibold text-paper hover:bg-forest-deep"
              >
                Accept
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
  if (!GA_ID || !CONSENT_REQUIRED) return null;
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
