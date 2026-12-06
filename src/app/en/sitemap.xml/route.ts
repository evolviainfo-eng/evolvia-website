import { sitemapResponse } from "@/lib/crawl";

/* sitemap.xml of evolviaweb.com (the UK and the US site) (vercel.json maps the host's /sitemap.xml here). */
export const dynamic = "force-static";

export function GET() {
  return sitemapResponse("web");
}
