import { absoluteUrl as urlOn, isEnglish, locales, type Locale } from "@/i18n/config";

/** Global site data: the facts that read the same in every language.
 *  Anything a visitor reads as words lives in the dictionaries
 *  (src/i18n/dictionaries), not here. */

export const site = {
  name: "evolvia.",
  /** The person behind the business, and the registration that proves it.
   *  Shown in the footer, on /kontaktai and in the structured data.
   *  The taxpayer code printed beside it on the same certificate is
   *  deliberately NOT here: it identifies a person, not a business, and has
   *  no place on a public page. */
  legalName: "Martis Kuckailis",
  activityNo: "1527221",
  activitySince: "2026-06-23",
  nace: "621090",
  linkedin: "https://www.linkedin.com/in/martis-kuckailis-47241236a",
  /** The address shown on the Lithuanian site. Every form, on every site,
   *  still delivers here (through Formspree). */
  email: "info@evolvia.lt",
  /** The address shown on the English-language sites (evolviaweb.com). A
   *  Gmail "send mail as" alias that lands in the same inbox. */
  emailEn: "info@evolviaweb.com",
  /** Lithuanian site only: the English-language sites are email and form
   *  only. */
  phone: "+370 657 716 01",
  /** tel: href, no spaces: they break some dialers */
  phoneHref: "+37065771601",
  year: 2026,
  /** Formspree form id (the part after /f/ in the endpoint). Empty = the
   *  contact form falls back to opening the visitor's mail app (mailto). */
  formspreeId: "mzdljkzb",
} as const;

/** Every page, as a language-neutral path, with the sites it exists on.
 *  Most pages exist on all three. The client cases do not: Minerda and TSP
 *  Statyba are on the Lithuanian site only, the UK clients on the
 *  English-language sites only (the US site shows them too, marked with
 *  their country, because it has no American clients yet).
 *
 *  The single source for the sitemaps and the en/us hreflang pairs.
 *
 *  `noindex`: the page is served but kept out of search and the sitemap;
 *  pageMetadata() (lib/seo.ts) gives every such page
 *  <meta name="robots" content="noindex, follow"> from this list, so no
 *  page sets it by hand. The client cases and /darbai itself are noindex:
 *  a search for a client's name must find the client's own website, not
 *  our page about it. Links on them are still followed. */
export const sitePages: ReadonlyArray<{ path: string; locales: readonly Locale[]; noindex?: true }> = [
  { path: "/", locales },
  { path: "/paslaugos", locales },
  { path: "/darbai", locales, noindex: true },
  { path: "/darbai/minerda", locales: ["lt"], noindex: true },
  { path: "/darbai/tsp-statyba", locales: ["lt"], noindex: true },
  { path: "/darbai/gilt-edged-bathrooms", locales: ["en", "us"], noindex: true },
  { path: "/darbai/af-building-solutions", locales: ["en", "us"], noindex: true },
  { path: "/darbai/iw-brickwork", locales: ["en", "us"], noindex: true },
  { path: "/darbai/penman-plumbing-drainage", locales: ["en", "us"], noindex: true },
  { path: "/darbai/jr-building-maintenance", locales: ["en", "us"], noindex: true },
  { path: "/darbai/gracewood-carpentry", locales: ["en", "us"], noindex: true },
  { path: "/darbai/fev-electrical", locales: ["en", "us"], noindex: true },
  { path: "/darbai/tucks-joinery", locales: ["en", "us"], noindex: true },
  { path: "/kainos", locales },
  { path: "/duk", locales },
  { path: "/kontaktai", locales },
];

export const indexablePaths: readonly string[] = sitePages.filter((p) => !p.noindex).map((p) => p.path);

/** Whether a page is kept out of search (see sitePages). */
export function isNoindex(path: string): boolean {
  return sitePages.some((p) => p.path === path && p.noindex);
}

/** The languages a page exists in. A path that is not listed (the 404
 *  page, an anchor) is taken to exist in every language. */
export function pageLocales(path: string): readonly Locale[] {
  return sitePages.find((p) => p.path === path)?.locales ?? locales;
}

/** The contact address a site shows. */
export function emailFor(locale: Locale): string {
  return isEnglish(locale) ? site.emailEn : site.email;
}

/** The phone a site shows, or null: the English-language sites have none. */
export function phoneFor(locale: Locale): { text: string; href: string } | null {
  return isEnglish(locale) ? null : { text: site.phone, href: site.phoneHref };
}

/** Absolute production URL of a language-neutral path on one site. */
export function absoluteUrl(path: string, locale: Locale): string {
  return urlOn(path, locale);
}
