# atw-web

The Across the Water website (acrossthewater.co.uk). Next.js 16, React 19,
TypeScript and Tailwind CSS v4, deployed on Vercel (team brodenai), set up the
same way as the TeachBack site.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Content

All copy is in `content/copy.ts` and `content/site.ts`, taken from the
"Across the Water website raw materials" pack. Anything the pack marks
[confirm] carries a `confirm` note and renders through `<Confirm>`:

- on local and preview builds it shows with a dashed amber outline and the note;
- on production builds (`VERCEL_ENV=production`) it is left out.

`SHOW_UNCONFIRMED=1` or `0` overrides this. To publish a confirmed item, delete
its `confirm` note (or replace the `<Confirm>` placeholder with the real content).

Brand rules live in `app/globals.css` (tokens) and `components/Logo.tsx`.
Harbour blue is for the logo, large shapes and UK-side charts only, never small text.

## Forms

| Form | Route | Goes to |
| --- | --- | --- |
| Free UK Snapshot (`/snapshot`) | `app/api/snapshot` | n8n workflow "ATW - UK Snapshot website form to ATW tab", which appends to the ATW tab of the "broden.ai Snapshot queue" sheet. The "ATW report queue" scheduled task drafts the report from Ready rows. |
| Contact (`/contact`) | `app/api/contact` | Email via Resend |

Both have a honeypot field (`company_fax`) and optional Cloudflare Turnstile.
See `.env.example` for every variable.

A Snapshot row is Ready when Company, Irish website and LinkedIn: main
contact are filled, otherwise Needs attention. Web requests count towards the
10-row Ready/Processing cap used by the JP intake task.

## Analytics

Vercel Web Analytics (cookieless) runs on every page. Google Analytics 4 runs
when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set, and only after a visitor clicks
Accept on the cookie banner (UK PECR). The choice is kept in localStorage, and
"Cookie settings" in the footer reopens the banner. `NEXT_PUBLIC_GTM_ID`
(a GTM-XXXXXXX container) works the same way instead of, or as well as, the
GA4 ID; with GTM, form sends are pushed to the dataLayer as `generate_lead`
events, which need a Custom Event trigger and GA4 event tag in GTM. `NEXT_PUBLIC_GA_CONSENT=off`
loads GA without asking. Both forms send a GA4 `generate_lead` event on a
successful submit, with `form_name` set to `contact` or `uk_snapshot`. Mark
`generate_lead` as a key event in GA4 to count them as conversions.
`NEXT_PUBLIC_` variables are baked in at build time, so redeploy after
changing them.

## Before going live

- Delete the `SHOW_UNCONFIRMED=1` production variable in Vercel. It is set
  while the site is in review so the placeholders show on the production URL.
- Add `acrossthewater.co.uk` to the Vercel project and point DNS at Vercel.
- Add `RESEND_API_KEY` and `CONTACT_FROM`, and `NEXT_PUBLIC_BOOKING_URL` once
  a booking link exists.
