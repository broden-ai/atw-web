/**
 * Contact form. When CONTACT_WEBHOOK_URL and CONTACT_WEBHOOK_TOKEN are set,
 * the enquiry goes to the n8n workflow "ATW - Contact form to email", which
 * emails it to info@acrossthewater.co.uk. Otherwise it is sent through Resend,
 * as the TeachBack site does.
 *
 * Env: CONTACT_WEBHOOK_URL + CONTACT_WEBHOOK_TOKEN, or RESEND_API_KEY, CONTACT_FROM (a sender on a domain verified in
 * Resend, e.g. "Across the Water <website@acrossthewater.co.uk>"),
 * CONTACT_TO (defaults to info@acrossthewater.co.uk), and optionally
 * TURNSTILE_SECRET_KEY.
 */
import { SITE } from "@/content/site";
import { clean, isEmail, json, verifyTurnstile } from "@/lib/forms";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(request: Request) {
  let b: Record<string, unknown>;
  try {
    b = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Something went wrong reading the form. Please try again." }, 400);
  }
  if (clean(b.company_fax)) return json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  if (!(await verifyTurnstile(clean(b.turnstile), ip))) {
    return json({ ok: false, error: "We couldn't confirm you're not a robot. Please try again." }, 400);
  }

  const name = clean(b.name, 120);
  const email = clean(b.email, 200);
  const company = clean(b.company, 200);
  const message = clean(b.message, 5000);
  if (!name || !isEmail(email) || !message) {
    return json({ ok: false, error: "Please add your name, a valid email and a message." }, 400);
  }

  const hook = process.env.CONTACT_WEBHOOK_URL;
  const hookToken = process.env.CONTACT_WEBHOOK_TOKEN;
  if (hook && hookToken) {
    const sent = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, company, message, token: hookToken }),
    }).catch((err) => {
      console.error("[contact] webhook failed", err);
      return null;
    });
    if (!sent || !sent.ok) {
      if (sent) console.error("[contact] webhook returned", sent.status, await sent.text().catch(() => ""));
      return json({ ok: false, error: `We couldn't send your message. Please email ${SITE.email}.` }, 502);
    }
    return json({ ok: true });
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  const to = process.env.CONTACT_TO || SITE.email;
  if (!key || !from) {
    console.error("[contact] RESEND_API_KEY or CONTACT_FROM is not set");
    return json({ ok: false, error: `The form isn't connected yet. Please email ${SITE.email}.` }, 503);
  }

  const html = `<p>New enquiry from the Across the Water website.</p>
<p><strong>Name:</strong> ${esc(name)}<br><strong>Email:</strong> ${esc(email)}<br><strong>Company:</strong> ${esc(company || "Not given")}</p>
<p>${esc(message).replace(/\n/g, "<br>")}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Website enquiry: ${name}${company ? `, ${company}` : ""}`,
      html,
    }),
  }).catch((err) => {
    console.error("[contact] Resend failed", err);
    return null;
  });
  if (!res || !res.ok) {
    if (res) console.error("[contact] Resend returned", res.status, await res.text().catch(() => ""));
    return json({ ok: false, error: `We couldn't send your message. Please email ${SITE.email}.` }, 502);
  }
  return json({ ok: true });
}
