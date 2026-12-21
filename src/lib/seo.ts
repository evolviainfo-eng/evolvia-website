import type { Metadata } from "next";
import { absoluteUrl, isNoindex, pageLocales } from "@/content/site";
import { getDictionary } from "@/i18n";
import {
  englishLocales,
  isEnglish,
  localeInfo,
  type Locale,
} from "@/i18n/config";

/** The share card: the wordmark alone on black, 1200 x 630. Same for every
 *  site, because it carries no words. */
const OG_IMAGE = {
  url: "/brand/og.png",
  width: 1200,
  height: 630,
} as const;

/** hreflang alternates for a language-neutral path on one site.
 *
 *  Only the two English-language sites are paired (en-GB and en-US, with
 *  x-default on the UK site, which is what evolviaweb.com serves anyone
 *  outside the US). The Lithuanian site declares no alternates at all: it
 *  is a separate site, not a translation of the English ones. */
export function languageAlternates(path: string, locale: Locale): Record<string, string> {
  if (!isEnglish(locale)) return {};
  const have = pageLocales(path).filter(isEnglish);
  if (have.length < 2) return {};
  const languages: Record<string, string> = {};
  for (const l of englishLocales) {
    languages[localeInfo[l].hreflang] = absoluteUrl(path, l);
  }
  languages["x-default"] = absoluteUrl(path, "en");
  return languages;
}

/** BreadcrumbList structured data. `trail` excludes the home crumb, which is
 *  always first. Paths are language-neutral. */
export function breadcrumbJsonLd(
  locale: Locale,
  trail: { name: string; path: string }[],
) {
  const home = getDictionary(locale).crumbs.home;
  const items = [{ name: home, path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path, locale),
    })),
  };
}

/** Full per-page metadata: title (templated in the layout), description,
 *  self-canonical, hreflang alternates and complete OG/Twitter blocks, and
 *  robots "noindex, follow" for every page content/site.ts marks noindex.
 *  openGraph merges shallowly in Next, so images must be respecified here or
 *  they'd be lost. `path` is language-neutral ("/kainos"). */
export function pageMetadata({
  locale,
  title,
  description,
  path,
  absoluteTitle = false,
  shareDescription = description,
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  /** true when `title` already carries the brand (the home page). */
  absoluteTitle?: boolean;
  /** A shorter line for the share card, where it differs. */
  shareDescription?: string;
}): Metadata {
  const d = getDictionary(locale);
  const url = absoluteUrl(path, locale);
  const fullTitle = absoluteTitle ? title : `${title} · Evolvia`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(isNoindex(path) ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: url, languages: languageAlternates(path, locale) },
    openGraph: {
      title: fullTitle,
      description: shareDescription,
      url,
      siteName: "Evolvia",
      locale: localeInfo[locale].ogLocale,
      alternateLocale: Object.keys(languageAlternates(path, locale)).length
        ? englishLocales.filter((l) => l !== locale).map((l) => localeInfo[l].ogLocale)
        : undefined,
      type: "website",
      images: [{ ...OG_IMAGE, alt: d.meta.ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: shareDescription,
      images: [OG_IMAGE.url],
    },
  };
}

/** Layout-level defaults: the title template, the site description and the
 *  share card, for pages that set nothing of their own. No canonical here:
 *  a canonical inherited from the layout would point every page that forgot
 *  its own at the home page. */
export function rootMetadata(locale: Locale): Metadata {
  const d = getDictionary(locale);
  return {
    metadataBase: new URL(localeInfo[locale].origin),
    title: {
      default: d.meta.title,
      template: "%s · Evolvia",
    },
    description: d.meta.description,
    keywords: d.meta.keywords,
    authors: [{ name: "Evolvia" }],
    openGraph: {
      title: d.meta.title,
      description: d.meta.shareDescription,
      url: absoluteUrl("/", locale),
      siteName: "Evolvia",
      locale: localeInfo[locale].ogLocale,
      type: "website",
      images: [{ ...OG_IMAGE, alt: d.meta.ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: d.meta.title,
      description: d.meta.shareDescription,
      images: [OG_IMAGE.url],
    },
  };
}
