import { sitemapResponse } from "@/lib/crawl";

/* sitemap.xml of evolvia.lt (vercel.json maps the host's /sitemap.xml here). */
export const dynamic = "force-static";

export function GET() {
  return sitemapResponse("lt");
}
