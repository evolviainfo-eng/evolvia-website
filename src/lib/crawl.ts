import { sitePages } from "@/content/site";
import { absoluteUrl, localeInfo, type Locale } from "@/i18n/config";
import { languageAlternates } from "@/lib/seo";

/* ─────────────────────────────────────────────────────────────
   robots.txt and sitemap.xml, one pair per DOMAIN.

   evolvia.lt serves the Lithuanian pair (out/lt/…), evolviaweb.com the
   English pair (out/en/…), which lists both English-language sites: the UK
   pages at the root and the US pages under /us. vercel.json maps
   /robots.txt and /sitemap.xml on each host onto its own folder, so neither
   domain ever names the other.
   ───────────────────────────────────────────────────────────── */

type Domain = "lt" | "web";

const domainLocales: Record<Domain, readonly Locale[]> = {
  lt: ["lt"],
  web: ["en", "us"],
};

const originOf: Record<Domain, string> = {
  lt: localeInfo.lt.origin,
  web: localeInfo.en.origin,
};

/* The answer engines are named explicitly rather than left to the wildcard.
   Same permission, but stated: a crawler looking for its own user-agent
   finds an allow rule instead of inferring one.

   /demo/ is deliberately NOT disallowed. Those pages carry a noindex meta
   tag and a matching X-Robots-Tag header (vercel.json), and a crawler has
   to be allowed to fetch a page in order to see that it says noindex. */
const AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bingbot",
];

export function robotsResponse(domain: Domain): Response {
  const origin = originOf[domain];
  const body = [
    "User-Agent: *",
    "Allow: /",
    "",
    ...AGENTS.map((a) => `User-Agent: ${a}`),
    "Allow: /",
    "",
    `Host: ${origin}`,
    `Sitemap: ${origin}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

const priorities: Record<string, number> = {
  "/": 1,
  "/paslaugos": 0.9,
  "/kainos": 0.9,
  "/darbai": 0.8,
  "/duk": 0.7,
  "/kontaktai": 0.7,
  "/darbai/gilt-edged-bathrooms": 0.8,
  "/darbai/af-building-solutions": 0.8,
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Every indexable page of the domain's sites. The English-language pages
 *  carry their en-GB / en-US / x-default alternates, the same set each page
 *  declares in its own <head>. */
export function sitemapResponse(domain: Domain): Response {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls: string[] = [];
  for (const page of sitePages) {
    if (page.noindex) continue;
    for (const locale of domainLocales[domain]) {
      if (!page.locales.includes(locale)) continue;
      const alts = Object.entries(languageAlternates(page.path, locale))
        .map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${esc(href)}"/>`)
        .join("\n");
      urls.push(
        [
          "  <url>",
          `    <loc>${esc(absoluteUrl(page.path, locale))}</loc>`,
          alts,
          `    <lastmod>${lastmod}</lastmod>`,
          "    <changefreq>monthly</changefreq>",
          `    <priority>${priorities[page.path] ?? 0.5}</priority>`,
          "  </url>",
        ]
          .filter(Boolean)
          .join("\n"),
      );
    }
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
