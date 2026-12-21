import "server-only";
import { absoluteUrl, emailFor, phoneFor, site } from "@/content/site";
import { getDictionary } from "@/i18n";
import { fill } from "@/i18n/fill";
import { isEnglish, localeInfo, type Locale } from "@/i18n/config";
import { currencyFor, money, pricesFor } from "@/i18n/prices";

/* ─────────────────────────────────────────────────────────────
   Structured data, generated from the content, never retyped.

   Two audiences read this and neither of them reads the page: Google,
   which builds the result snippet from it, and the answer engines
   (ChatGPT, Claude, Perplexity, AI Overviews), which decide from it
   whether there is a real, identifiable business here worth naming.
   That is why the registration, the languages and the area served are
   in here alongside the price.

   Every fact is imported. The first time a price changes in prices.ts
   and not here, a search result quotes a number the site does not
   charge, and that is worse than having no structured data at all.
   Each site gets its own copy, in its own language and currency, for its
   own market: Lithuania and its cities on evolvia.lt, the United Kingdom on
   evolviaweb.com, the United States on evolviaweb.com/us. The English-
   language sites carry no address and no phone: they are email and form
   only, and they name no other site.
   ───────────────────────────────────────────────────────────── */

/* One business node per site. Nodes that share an @id are merged by search
   engines, which would mix the areaServed lists. LT keeps its old @id. */
/** "https://www.evolvia.lt/", "https://www.evolviaweb.com/", "https://www.evolviaweb.com/us". */
const anchorBase = (locale: Locale) => {
  const home = absoluteUrl("/", locale);
  return localeInfo[locale].prefix ? home : `${home}/`;
};
const businessId = (locale: Locale) => `${anchorBase(locale)}#business`;

/** The market each site is for. */
function areaServed(locale: Locale, country: string) {
  if (isEnglish(locale)) return [{ "@type": "Country", name: country }];
  return [
    { "@type": "Country", name: country },
    { "@type": "City", name: "Kaunas" },
    { "@type": "City", name: "Vilnius" },
    { "@type": "City", name: "Klaipėda" },
    { "@type": "City", name: "Šiauliai" },
    { "@type": "City", name: "Panevėžys" },
  ];
}

/** The names people and answer engines use for Evolvia, the same on every
 *  site. */
const ALTERNATE_NAMES = ["Evolvia web design", "evolviaweb"];

/** The fixed-price offers, from i18n/prices.ts through the pricing copy:
 *  the website, the yearly renewal and the larger site priced by scope.
 *  One catalog, used by the business node and the Service node alike. */
function offerCatalog(locale: Locale) {
  const d = getDictionary(locale);
  const { plan, renewal, larger } = d.pricing;
  const currency = currencyFor[locale];
  const prices = pricesFor[locale];
  return {
    "@type": "OfferCatalog",
    name: d.schema.catalogName,
    itemListElement: [
      {
        "@type": "Offer",
        name: plan.name,
        price: String(prices.site),
        priceCurrency: currency,
        description: `${plan.price} ${plan.priceSuffix} ${plan.summary} ${fill(d.schema.renewalSuffix, { price: renewal.price })}`,
        availability: "https://schema.org/InStock",
        url: absoluteUrl("/kainos", locale),
        itemOffered: {
          "@type": "Service",
          name: d.schema.siteOffered,
          description: plan.includes.join(". ") + ".",
        },
      },
      {
        "@type": "Offer",
        name: renewal.label,
        price: String(prices.renewalPerYear),
        priceCurrency: currency,
        description: renewal.body,
        availability: "https://schema.org/InStock",
        url: absoluteUrl("/kainos", locale),
      },
      {
        "@type": "Offer",
        name: larger.name,
        description: `${larger.price}. ${larger.summary}`,
        availability: "https://schema.org/InStock",
        url: absoluteUrl("/kainos", locale),
      },
    ],
  };
}

export function businessJsonLd(locale: Locale) {
  const s = getDictionary(locale).schema;
  const prices = pricesFor[locale];
  const english = isEnglish(locale);
  const phone = phoneFor(locale);
  const email = emailFor(locale);
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": businessId(locale),
    name: "Evolvia",
    alternateName: ALTERNATE_NAMES,
    legalName: site.legalName,
    /* The English-language sites end with the sentence every llms.txt
       opens with: who Evolvia is and which other Evolvias it is not. */
    description: english ? `${s.businessDescription} ${s.who}` : s.businessDescription,
    disambiguatingDescription: s.disambiguation,
    url: absoluteUrl("/", locale),
    email,
    ...(phone ? { telephone: phone.text } : {}),
    inLanguage: localeInfo[locale].intl,
    founder: {
      "@type": "Person",
      name: site.legalName,
      jobTitle: s.jobTitle,
      sameAs: [site.linkedin],
    },
    sameAs: [site.linkedin],
    foundingDate: site.activitySince,
    ...(english
      ? {}
      : {
          identifier: {
            "@type": "PropertyValue",
            name: s.certificate,
            value: site.activityNo,
          },
          isicV4: site.nace,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Kaunas",
            addressCountry: "LT",
          },
        }),
    areaServed: areaServed(locale, s.country),
    knowsAbout: s.knowsAbout,
    knowsLanguage: english ? ["en"] : ["lt", "en"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email,
      ...(phone ? { telephone: phone.text } : {}),
      availableLanguage: s.languages,
      areaServed: { lt: "LT", en: "GB", us: "US" }[locale],
    },
    priceRange: money[locale](prices.site),
    hasOfferCatalog: offerCatalog(locale),
  };
}

export function webSiteJsonLd(locale: Locale) {
  const home = absoluteUrl("/", locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${anchorBase(locale)}#website`,
    url: home,
    name: "Evolvia",
    inLanguage: localeInfo[locale].intl,
    publisher: { "@id": businessId(locale) },
  };
}

export function faqJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: localeInfo[locale].intl,
    mainEntity: getDictionary(locale).faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function serviceJsonLd(locale: Locale) {
  const d = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: d.schema.serviceName,
    serviceType: d.schema.serviceName,
    description: d.schema.serviceDescription,
    provider: { "@id": businessId(locale) },
    areaServed: { "@type": "Country", name: d.schema.country },
    url: absoluteUrl("/kainos", locale),
    hasOfferCatalog: offerCatalog(locale),
  };
}
