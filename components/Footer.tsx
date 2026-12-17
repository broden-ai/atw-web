import Link from "next/link";
import { FOOTER_NAV, SITE } from "@/content/site";
import { Lockup } from "./Logo";
import { Confirm } from "./ui";
import { CookieSettingsLink } from "./GoogleAnalytics";

export function Footer() {
  return (
    <footer className="bg-forest text-forest-pale">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Lockup onGreen names />
          <p className="mt-5 max-w-xs">{SITE.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow eyebrow-on-dark mb-3">Pages</p>
          <ul className="space-y-2">
            {FOOTER_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow eyebrow-on-dark mb-3">Contact</p>
          <ul className="space-y-2">
            <li>
              <a href={`mailto:${SITE.email}`} className="text-paper hover:underline">
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={SITE.linkedin} className="text-paper hover:underline" rel="noopener" target="_blank">
                Across the Water on LinkedIn
              </a>
            </li>
            <li>
              <a href={SITE.patrickLinkedin} className="text-paper hover:underline" rel="noopener" target="_blank">
                Patrick Lynch on LinkedIn
              </a>
            </li>
            <li>
              <a href={SITE.jpLinkedin} className="text-paper hover:underline" rel="noopener" target="_blank">
                JP Murphy on LinkedIn
              </a>
            </li>
            <li>
              <Confirm note="which phone number goes on the site" inline />
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-sm sm:flex-row sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {SITE.name}. <Confirm note="registered name and who the site is registered to" inline />
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:underline">
              Privacy notice
            </Link>
            <CookieSettingsLink className="hover:underline" />
          </div>
        </div>
      </div>
    </footer>
  );
}
