/**
 * Site-wide settings for Across the Water.
 *
 * All copy on this site comes from "Across the Water website raw materials"
 * (Dec 2026). Anything that pack marks [confirm] is wrapped in <Confirm> so it
 * shows as a flagged placeholder on previews and is left off production.
 */

export const SITE = {
  name: "Across the Water",
  short: "ATW",
  url: "https://acrossthewater.co.uk",
  description: "UK growth for Irish B2B firms",
  tagline: "Helping Irish B2B firms win customers in the UK.",
  email: "info@acrossthewater.co.uk",
  linkedin: "https://www.linkedin.com/company/acrossthewater-uk/",
  patrickLinkedin: "https://www.linkedin.com/in/patricklynch-cmo/",
  jpLinkedin: "https://www.linkedin.com/in/johnpaul-jp-murphy/",
  partners: "Patrick Lynch + JP Murphy",
} as const;

/**
 * Booking link for the free 30-minute call. None exists yet [confirm], so
 * every "Book a call" button goes to the contact page until one is set.
 */
export const BOOKING_URL: string | null = process.env.NEXT_PUBLIC_BOOKING_URL || null;
export const BOOK_HREF = BOOKING_URL ?? "/contact";

export const NAV = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Why the UK", href: "/why-the-uk" },
  { label: "Proof", href: "/proof" },
  { label: "About", href: "/about" },
  { label: "Free UK Market Check", href: "/snapshot" },
] as const;

export const FOOTER_NAV = [
  { label: "Home", href: "/" },
  ...NAV,
  { label: "Book a call", href: "/contact" },
  { label: "Privacy notice", href: "/privacy" },
] as const;

export const CTA = {
  title: "Book a free 30-minute call.",
  line: "We'll tell you plainly whether the UK is right for you now.",
  button: "Book a call",
} as const;
