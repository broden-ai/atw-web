/**
 * Unconfirmed material ([confirm] in the raw materials pack) is shown, flagged,
 * on local and preview builds, and left out of production builds.
 *
 * VERCEL_ENV is "production" only for deployments to the production domain.
 * SHOW_UNCONFIRMED=1 forces it on (for example to review a production build
 * locally); SHOW_UNCONFIRMED=0 forces it off.
 */
export function showUnconfirmed(): boolean {
  if (process.env.SHOW_UNCONFIRMED === "1") return true;
  if (process.env.SHOW_UNCONFIRMED === "0") return false;
  return process.env.VERCEL_ENV !== "production";
}
