/* ─────────────────────────────────────────────────────────────
   The three sites.

   Evolvia runs three separate sites from this one codebase, and they do
   not know about each other: no language switch, no link from one to
   another, no hreflang between Lithuanian and English.

     lt  www.evolvia.lt          Lithuanian, euros. Lithuanian slugs (/kainos).
     en  www.evolviaweb.com      British English, pounds. English slugs (/pricing).
     us  www.evolviaweb.com/us   American English, dollars. Same English slugs
                                 under /us (/us/pricing).

   Code keeps addressing pages by ONE language-neutral path, the Lithuanian
   slug ("/kainos"), and localizePath() turns it into the address a visitor
   of that site actually sees. Nothing else in the codebase spells an
   English slug or a /us prefix.

   In the static export every site is its own folder (out/lt, out/en,
   out/us) and vercel.json maps each host onto its folder, so the visitor
   never sees "/lt" or "/en" in an address.
   ───────────────────────────────────────────────────────────── */

export const locales = ["lt", "en", "us"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "lt";

/** The English-language sites. They share a domain, a set of slugs and the
 *  only hreflang pairing on the site. */
export const englishLocales = ["en", "us"] as const satisfies readonly Locale[];
export const isEnglish = (l: Locale) => l !== "lt";

export const localeInfo: Record<
  Locale,
  {
    /** <html lang>. */
    htmlLang: string;
    /** hreflang value (only used between en and us). */
    hreflang: string;
    ogLocale: string;
    /** For Intl number and date formatting. */
    intl: string;
    /** Production origin, no trailing slash: the www host, which is the
     *  one the domain settings on Vercel serve (the bare domains redirect
     *  to it). Canonicals, sitemaps, robots, hreflang and structured data
     *  all use it. */
    origin: string;
    /** Path prefix of this site on its origin ("" or "/us"). */
    prefix: string;
    /** Folder of this site in the static export (vercel.json rewrites the
     *  host onto it). */
    folder: "lt" | "en" | "us";
  }
> = {
  lt: {
    htmlLang: "lt",
    hreflang: "lt",
    ogLocale: "lt_LT",
    intl: "lt-LT",
    origin: "https://www.evolvia.lt",
    prefix: "",
    folder: "lt",
  },
  en: {
    htmlLang: "en-GB",
    hreflang: "en-GB",
    ogLocale: "en_GB",
    intl: "en-GB",
    origin: "https://www.evolviaweb.com",
    prefix: "",
    folder: "en",
  },
  us: {
    htmlLang: "en-US",
    hreflang: "en-US",
    ogLocale: "en_US",
    intl: "en-US",
    origin: "https://www.evolviaweb.com",
    prefix: "/us",
    folder: "us",
  },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Lithuanian slug → English slug, for the first path segment. Anything not
 *  listed (/demo/…) keeps its name in every language. */
const englishSlugs: Record<string, string> = {
  paslaugos: "services",
  darbai: "work",
  kainos: "pricing",
  duk: "faq",
  kontaktai: "contact",
};

/** The pathname of a language-neutral path on one site, without the site
 *  prefix. "/darbai/af-building-solutions" → "/work/af-building-solutions". */
function slugFor(pathname: string, locale: Locale): string {
  if (locale === "lt" || pathname === "/") return pathname;
  const [, first, ...rest] = pathname.split("/");
  const mapped = englishSlugs[first] ?? first;
  return ["", mapped, ...rest].join("/");
}

/** Moves a language-neutral path into a site, as the visitor's address.
 *
 *    localizePath("/kainos", "lt")       → "/kainos"
 *    localizePath("/kainos", "en")       → "/pricing"
 *    localizePath("/kainos", "us")       → "/us/pricing"
 *    localizePath("/", "us")             → "/us"
 *    localizePath("/#kontaktai", "us")   → "/us#kontaktai"
 *
 *  Anything that is not a root-relative path (a bare "#anchor", mailto:,
 *  tel:, an absolute URL) is returned untouched. */
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const cut = path.search(/[?#]/);
  const pathname = cut === -1 ? path : path.slice(0, cut);
  const rest = cut === -1 ? "" : path.slice(cut);
  const slug = slugFor(pathname, locale);
  const { prefix } = localeInfo[locale];
  if (!prefix) return slug + rest;
  return (slug === "/" ? prefix : `${prefix}${slug}`) + rest;
}

/** The route of a language-neutral path inside the static export, i.e. the
 *  folder this page is built into: "/kainos", "us" → "/us/pricing";
 *  "/kainos", "lt" → "/lt/kainos". Used only by the routing tests. */
export function exportPath(path: string, locale: Locale): string {
  const slug = slugFor(path, locale);
  const { folder } = localeInfo[locale];
  return slug === "/" ? `/${folder}` : `/${folder}${slug}`;
}

/** The short host a site is shown at, for drawn browser address bars:
 *  "evolvia.lt", "evolviaweb.com" (no scheme, no www). */
export function displayHost(locale: Locale): string {
  return localeInfo[locale].origin.replace(/^https?:\/\/(www\.)?/, "");
}

/** Absolute production URL of a language-neutral path on one site. The
 *  home page of a site at its origin root is the bare origin. */
export function absoluteUrl(path: string, locale: Locale): string {
  const local = localizePath(path, locale);
  const { origin } = localeInfo[locale];
  return local === "/" ? origin : `${origin}${local}`;
}

/** In-page anchor ids that show up in addresses, named in each site's own
 *  language: the enquiry form and the privacy notice on the contact page. */
export const anchors: Record<"form" | "privacy", Record<Locale, string>> = {
  form: { lt: "uzklausa", en: "enquiry", us: "inquiry" },
  privacy: { lt: "privatumas", en: "privacy", us: "privacy" },
};

/** Cookie that, on a preview deployment only, makes the host behave like
 *  evolviaweb.com: vercel.json serves the English folder to a request that
 *  carries it. Production hosts ignore it. */
export const PREVIEW_SITE_COOKIE = "evolvia_site";

/** Inline head script of every page: on a preview host (anything but
 *  evolvia.lt and evolviaweb.com), ?site=web sets the preview cookie and
 *  ?site=lt clears it. vercel.json cannot set it: Vercel's CDN drops a
 *  Set-Cookie header on static files. Does nothing on the production hosts
 *  or without the query. */
export const previewSiteScript = `try{var q=new URLSearchParams(location.search).get('site');if(q&&!/(^|\\.)evolvia(\\.lt|web\\.com)$/.test(location.hostname)){document.cookie='${PREVIEW_SITE_COOKIE}='+(q==='web'?'web':'')+';path=/;SameSite=Lax'+(q==='web'?'':';max-age=0')}}catch(e){}`;

/** Which site a browser address belongs to. Used only where the page
 *  cannot know it from the server: the one shared 404 file.
 *  evolviaweb.com (or a preview in "web" mode) is English, /us on it is the
 *  US site; everything else is Lithuanian. */
export function localeFromLocation(hostname: string, pathname: string, cookie = ""): Locale {
  const web =
    /(^|\.)evolviaweb\.com$/.test(hostname) ||
    new RegExp(`(^|;\\s*)${PREVIEW_SITE_COOKIE}=web(;|$)`).test(cookie) ||
    /^\/(en|us)(\/|$)/.test(pathname);
  if (!web) return "lt";
  return /^\/us(\/|$)/.test(pathname) ? "us" : "en";
}
