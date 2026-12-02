import type { MetadataRoute } from "next";
import { absoluteUrl, sitePages } from "@/content/site";
import { localizePath } from "@/i18n/config";
import { languageAlternates } from "@/lib/seo";

export const dynamic = "force-static";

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

/** Every indexable page in each language it exists in (content/site.ts,
 *  sitePages), each entry listing the same language versions
 *  (xhtml:link hreflang) the page declares in its own <head>. A client case
 *  in one language only appears once, with no alternate that would 404.
 *  The demos and the pages marked noindex (Minerda) stay out. */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.filter((p) => !p.noindex).flatMap(({ path, locales }) =>
    locales.map((locale) => ({
      url: absoluteUrl(localizePath(path, locale)),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: priorities[path] ?? 0.5,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
