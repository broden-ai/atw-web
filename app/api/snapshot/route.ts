/**
 * UK Market Check requests. Checks the form, then forwards it to the n8n
 * workflow "ATW - Market Check website form to ATW tab", which appends a row
 * to the ATW tab of the "broden.ai Snapshot queue" sheet. The "ATW report
 * queue" scheduled task builds the draft report from there.
 *
 * Env: ATW_SNAPSHOT_WEBHOOK_URL, ATW_SNAPSHOT_WEBHOOK_TOKEN, and optionally
 * TURNSTILE_SECRET_KEY.
 */
import { clean, isEmail, json, verifyTurnstile } from "@/lib/forms";

export async function POST(request: Request) {
  let b: Record<string, unknown>;
  try {
    b = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Something went wrong reading the form. Please try again." }, 400);
  }

  // Honeypot: real people never see this field.
  if (clean(b.company_fax)) return json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  if (!(await verifyTurnstile(clean(b.turnstile), ip))) {
    return json({ ok: false, error: "We couldn't confirm you're not a robot. Please try again." }, 400);
  }

  const payload = {
    first_name: clean(b.first_name, 100),
    email: clean(b.email, 200),
    company: clean(b.company, 200),
    website: clean(b.website, 300),
    what_you_sell: clean(b.what_you_sell),
    customer: clean(b.customer),
    where_to_win: clean(b.where_to_win),
    main_goal: clean(b.main_goal),
    uk_plans: clean(b.uk_plans),
    linkedin_1: clean(b.linkedin_1, 300),
    linkedin_2: clean(b.linkedin_2, 300),
    linkedin_3: clean(b.linkedin_3, 300),
    linkedin_4: clean(b.linkedin_4, 300),
  };

  if (!payload.first_name || !payload.company || !payload.website || !payload.linkedin_1 || !isEmail(payload.email)) {
    return json(
      { ok: false, error: "Please add your first name, a valid work email, your company, its website and your LinkedIn profile." },
      400,
    );
  }

  const url = process.env.ATW_SNAPSHOT_WEBHOOK_URL;
  const token = process.env.ATW_SNAPSHOT_WEBHOOK_TOKEN;
  if (!url || !token) {
    console.error("[snapshot] ATW_SNAPSHOT_WEBHOOK_URL or ATW_SNAPSHOT_WEBHOOK_TOKEN is not set");
    return json({ ok: false, error: "The form isn't connected yet. Please email us instead." }, 503);
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, token }),
    });
    if (!res.ok) {
      console.error("[snapshot] webhook returned", res.status, await res.text().catch(() => ""));
      return json({ ok: false, error: "We couldn't send your request. Please try again or email us." }, 502);
    }
  } catch (err) {
    console.error("[snapshot] webhook failed", err);
    return json({ ok: false, error: "We couldn't send your request. Please try again or email us." }, 502);
  }

  return json({ ok: true });
}
