import { robotsResponse } from "@/lib/crawl";

/* robots.txt of evolviaweb.com (vercel.json maps the host's /robots.txt here). */
export const dynamic = "force-static";

export function GET() {
  return robotsResponse("web");
}
