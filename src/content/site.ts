import { locales, type Locale } from "@/i18n/config";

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
  email: "info@evolvia.lt",
  /** International format on every language version. */
  phone: "+370 657 716 01",
  /** tel: href, no spaces: they break some dialers */
  phoneHref: "+37065771601",
  year: 2026,
  /** Production URL: used for canonical, hreflang, OG, sitemap, robots. */
  url: "https://evolvia.lt",
  /** Formspree form id (the part after /f/ in the endpoint). Empty = the
   *  contact form falls back to opening the visitor's mail app (mailto). */
  formspreeId: "mzdljkzb",
} as const;

/** Every page, as a language-neutral path, with the languages it
 *  exists in. Most pages exist in every language at the same path (the
 *  English one under /en). The client cases do not: Minerda is on the
 *  Lithuanian site only, the two UK clients on the English site only.
 *
 *  The single source for the sitemap, the hreflang alternates and the
 *  language switch (which sends a page that is missing in the other
 *  language to that language's /darbai).
 *
 *  `noindex`: the page is served but kept out of search and the sitemap.
 *  Minerda has been noindex on the live site, and stays so. */
export const sitePages: ReadonlyArray<{ path: string; locales: readonly Locale[]; noindex?: true }> = [
  { path: "/", locales },
  { path: "/paslaugos", locales },
  { path: "/darbai", locales },
  { path: "/darbai/minerda", locales: ["lt"], noindex: true },
  { path: "/darbai/gilt-edged-bathrooms", locales: ["en"] },
  { path: "/darbai/af-building-solutions", locales: ["en"] },
  { path: "/kainos", locales },
  { path: "/duk", locales },
  { path: "/kontaktai", locales },
];

export const indexablePaths: readonly string[] = sitePages.filter((p) => !p.noindex).map((p) => p.path);

/** The languages a page exists in. A path that is not listed (the 404
 *  page, an anchor) is taken to exist in every language. */
export function pageLocales(path: string): readonly Locale[] {
  return sitePages.find((p) => p.path === path)?.locales ?? locales;
}

/** Where the language switch goes from `path` into `locale`: the same page
 *  when it exists there, otherwise that language's work page (the only
 *  pages missing in one language are client cases). */
export function pathIn(path: string, locale: Locale): string {
  return pageLocales(path).includes(locale) ? path : "/darbai";
}

/** Absolute URL for a root-relative path. The home page is the bare origin,
 *  exactly as it has always been canonicalised. */
export function absoluteUrl(path: string): string {
  return path === "/" ? site.url : `${site.url}${path}`;
}
