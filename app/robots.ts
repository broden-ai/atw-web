import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

/** Only the production deployment is indexed; previews ask not to be. */
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV !== "production") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE.url}/sitemap.xml` };
}
