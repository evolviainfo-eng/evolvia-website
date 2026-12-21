import type { Locale } from "@/i18n/config";
import { ltCases, moreCasesEn, moreCasesUs } from "./more-cases";

/* The UK client work, shown on the English site in place of Minerda (the
   Lithuanian site keeps Minerda): the home band (sections/UkCases.tsx),
   /en/darbai (pages/Work.tsx), the two case pages (pages/ClientCase.tsx),
   the search cell on the home page, /en/paslaugos and /en/llms*.txt. Two
   real clients, live on their own .co.uk domains: a dark, gold-edged
   bathroom company and a bright, plain-spoken bricklayer.

   Facts only, each from the client's own facts file:
   ~/Desktop/code/giltedged/facts.json and ~/Desktop/code/af-building-solutions/brief.json,
   and from the live sites themselves (page titles and descriptions, the
   project pages in the sitemap, the counts on the pages: four before and
   after pairs on the Gilt Edged project pages; three before and after
   pairs and seven job pages on afbuildingsolutions.co.uk). No metric
   appears that nobody measured, no dates and no durations, and no client
   phone number or street address is written out.

   Screenshots: public/site/cases/, captured from the live sites at
   1440x900 DPR 2 and 390x844 DPR 3, true downscale, no upscaling.

   The US site has no American clients yet, so it shows the same two
   projects (ukCasesUs, ukCasesCopyUs below): the same facts, in American
   spelling, with each place marked as England. The clients' own words (the
   search titles and descriptions) and the screenshots are shared, not
   retyped. ukCasesFor(locale) and ukCasesCopyFor(locale) pick the set. */

export type Shot = { src: string; width: number; height: number; alt: string };

export type CaseSlug =
  | "gilt-edged-bathrooms"
  | "af-building-solutions"
  | "iw-brickwork"
  | "penman-plumbing-drainage"
  | "jr-building-maintenance"
  | "gracewood-carpentry"
  | "fev-electrical"
  | "tucks-joinery"
  | "tsp-statyba";

export type UkCase = {
  slug: CaseSlug;
  domain: string;
  url: string;
  name: string;
  /** Home and /darbai: the two-tone heading. */
  nameA: string;
  nameB: string;
  label: string;
  summary: string;
  /** Four captions beside the devices on the home page (the two home
   *  cases only). */
  captions?: ReadonlyArray<{ a: string; b: string }>;
  /** Four short facts under the case on /darbai (the cases shown as a
   *  full band there). */
  facts?: ReadonlyArray<{ a: string; b: string }>;
  /** The home page's real <title> and meta description, as a search engine
   *  reads them (fetched from the live site). Gilt Edged only: the search
   *  snippet on /paslaugos and the home page. */
  search?: { title: string; description: string };
  desktop: Shot;
  phone: Shot;
  /** The full case page. */
  page: {
    metaTitle: string;
    metaDescription: string;
    titleA: string;
    titleB: string;
    lead: string;
    heroCaption: string;
    facts: ReadonlyArray<{ k: string; v: string; href?: string }>;
    brief: { titleA: string; titleB: string; lead: string };
    built: ReadonlyArray<{ title: string; detail: string }>;
    /** `path` is what the address bar shows; `href`, where it differs, is
     *  the link (the bricklayer's before and after sits on the home page). */
    pages: ReadonlyArray<{ key: string; path: string; href?: string; shot: Shot; caption: string }>;
    pagesLead: string;
  };
};

export const ukCases: readonly UkCase[] = [
  {
    slug: "gilt-edged-bathrooms",
    domain: "giltedgedbathrooms.co.uk",
    url: "https://www.giltedgedbathrooms.co.uk",
    name: "Gilt Edged Bathrooms",
    nameA: "Gilt Edged Bathrooms.",
    nameB: "Billericay and Essex.",
    label: "Client work, Essex",
    summary:
      "A Billericay company that designs, supplies and installs bathrooms. A dark, gold-edged website with a page for each finished project and before and after sliders from their own photos.",
    captions: [
      { a: "A page for every project.", b: "Eight finished projects, each on its own page named after the town, from Canvey Island to Hatfield Peverel." },
      { a: "Before and after, from the same spot.", b: "Four sliders built from the company's own Instagram photos." },
      { a: "The colours of the logo.", b: "Charcoal, warm stone and the gold of the Gilt Edged mark." },
      { a: "A quote form that takes photos.", b: "Customers describe the room, choose a start and attach photos of it." },
    ],
    facts: [
      { a: "Eight project pages.", b: "Each one named after its town." },
      { a: "Before and after sliders.", b: "Four pairs from their own photos." },
      { a: "A quote form with photos.", b: "Customers attach pictures of the room." },
      { a: "No deposit, said plainly.", b: "Their own policy, on the first screen." },
    ],
    search: {
      title: "Bathroom Fitter in Billericay & Essex | Gilt Edged Bathrooms",
      description:
        "Billericay bathroom fitter covering Essex: bathrooms designed, supplied and installed by one local team. No deposits taken, you pay on completion. Book a free design consultation.",
    },
    desktop: {
      src: "/site/cases/gilt-top.webp",
      width: 1680,
      height: 1050,
      alt: "giltedgedbathrooms.co.uk on a computer: bathrooms designed, supplied and installed in Billericay and Essex",
    },
    phone: { src: "/site/cases/gilt-top-m.webp", width: 600, height: 1298, alt: "giltedgedbathrooms.co.uk on a phone" },
    page: {
      metaTitle: "Gilt Edged Bathrooms: a website for a bathroom company in Essex",
      metaDescription:
        "How Gilt Edged Bathrooms in Billericay got a website: a page for each finished project, before and after sliders from their own photos, a quote form with photo upload, live on giltedgedbathrooms.co.uk.",
      titleA: "Gilt Edged Bathrooms.",
      titleB: "A\u00a0website for Essex bathrooms.",
      lead: "A company in Billericay that takes a bathroom from the first idea to the finished room. A website with a page for each finished project, before and after sliders and a quote form that takes photos.",
      heroCaption: "The home page: the Canvey Island bathroom, and the company's offer in their own words.",
      facts: [
        { k: "Client", v: "Gilt Edged Bathrooms Ltd" },
        { k: "Business", v: "Bathroom design, supply and installation" },
        { k: "Area", v: "Billericay and Essex" },
        { k: "Website", v: "giltedgedbathrooms.co.uk", href: "https://www.giltedgedbathrooms.co.uk" },
      ],
      brief: {
        titleA: "The brief.",
        titleB: "Finished rooms that had to look as good online.",
        lead: "Gilt Edged Bathrooms handle the whole job: design, supply, plumbing and electrics, tiling, plastering and decorating. Their best work lived on Instagram and Facebook, in phone photos and short captions. The website had to show those rooms at their best and make the next enquiry easy.",
      },
      built: [
        {
          title: "A home page and eight project pages",
          detail:
            "One page per finished project, named after the town: Canvey Island, Billericay, Leigh-on-Sea, Basildon and Langdon Hills, Hatfield Peverel, Hutton, South Woodham Ferrers and Wickford.",
        },
        { title: "Before and after sliders", detail: "Four true pairs, taken from the same spot, from the company's own Instagram." },
        {
          title: "Photos ready for a large screen",
          detail: "Their own Instagram and Facebook photos, chosen and cropped so each room holds up full screen.",
        },
        { title: "Colours from the logo", detail: "Charcoal, warm stone and the gold of the Gilt Edged mark." },
        { title: "Their promise, said plainly", detail: "No deposit, pay on completion: the company's own policy, given its own place on the page." },
        { title: "A quote form with photo upload", detail: "Customers describe the room, choose when they would like to start and attach photos." },
        { title: "Launched on their domain", detail: "giltedgedbathrooms.co.uk, with SSL, a sitemap and structured data for search." },
      ],
      pagesLead: "Every finished project has its own page with the town in its title, so each one can be found on its own.",
      pages: [
        {
          key: "projects",
          path: "/projects/",
          shot: { src: "/site/cases/gilt-projects.webp", width: 1500, height: 938, alt: "The project index on giltedgedbathrooms.co.uk: recent bathrooms across Essex" },
          caption: "Recent bathrooms across Essex: every project, by town.",
        },
        {
          key: "canvey",
          path: "/projects/canvey-island/",
          shot: { src: "/site/cases/gilt-canvey.webp", width: 1500, height: 938, alt: "The Canvey Island project page on giltedgedbathrooms.co.uk" },
          caption: "Canvey Island: two small rooms made into one family bathroom.",
        },
      ],
    },
  },
  {
    slug: "af-building-solutions",
    domain: "afbuildingsolutions.co.uk",
    url: "https://www.afbuildingsolutions.co.uk",
    name: "A F Building Solutions",
    nameA: "A F Building Solutions.",
    nameB: "Whitworth, Rochdale and Rossendale.",
    label: "Client work, Whitworth",
    summary:
      "Andy Foster, a fully qualified bricklayer who lays the bricks himself. A bright, plain website: his finished work full screen, before and after from his own phone, and every recent job on a page of its own.",
    captions: [
      { a: "Before and after, from his own phone.", b: "Drag the line: two windows in a stone wall become one wide sliding door." },
      { a: "Seven recent jobs, each with a page.", b: "From a garage extension in Lobden to a retaining wall in Syke, built to an engineer's drawing." },
      { a: "How a job runs, in customers' words.", b: "Every step quoted from a recommendation on his Facebook page." },
      { a: "A quote form that takes photos.", b: "Up to six photos of the space, so Andy can price the job before he comes out." },
    ],
    facts: [
      { a: "Three before and after pairs.", b: "From Andy's own phone, drag to compare." },
      { a: "Seven job pages.", b: "Extensions, walls, paving and gardens." },
      { a: "Reviews, word for word.", b: "From his Facebook recommendations." },
      { a: "Quotes with photos.", b: "Up to six photos with every enquiry." },
    ],
    search: {
      title: "A F Building Solutions | Bricklayer and builder in Whitworth, Rochdale and Rossendale",
      description:
        "Andy Foster, a fully qualified bricklayer in Whitworth. Extensions, garage conversions, stonework, porches, driveways, patios, walls, decking and fencing across Whitworth, Rochdale and Rossendale. Free quotes.",
    },
    desktop: {
      src: "/site/cases/af-top.webp",
      width: 1680,
      height: 1050,
      alt: "afbuildingsolutions.co.uk on a computer: extensions, driveways and garden builds in Whitworth",
    },
    phone: { src: "/site/cases/af-top-m.webp", width: 600, height: 1298, alt: "afbuildingsolutions.co.uk on a phone" },
    page: {
      metaTitle: "A F Building Solutions: a website for a bricklayer in Whitworth",
      metaDescription:
        "How A F Building Solutions in Whitworth got a website: before and after from Andy's own phone, seven recent jobs on pages of their own, a quote form that takes photos, live on afbuildingsolutions.co.uk.",
      titleA: "A F Building Solutions.",
      titleB: "A\u00a0website for a bricklayer in Whitworth.",
      lead: "Andy Foster is a self-employed, fully qualified bricklayer who does the work himself. A bright, plain website: his finished work full screen, before and after from his own phone, and every recent job on a page of its own.",
      heroCaption: "The home page: a finished rear extension, with the quote and the phone number one tap away.",
      facts: [
        { k: "Client", v: "A F Building Solutions" },
        { k: "Business", v: "Extensions, driveways, walls and gardens" },
        { k: "Area", v: "Whitworth, Rochdale and Rossendale" },
        { k: "Website", v: "afbuildingsolutions.co.uk", href: "https://www.afbuildingsolutions.co.uk" },
      ],
      brief: {
        titleA: "The brief.",
        titleB: "Finished work, shown properly.",
        lead: "Andy builds extensions, porches, driveways, walls and gardens around Whitworth, and brings in local firms he already builds with for roofs, plastering and windows. His photos and his customers' recommendations were on Facebook. The website had to show the finished work and make asking for a quote easy.",
      },
      built: [
        {
          title: "Before and after, from his phone",
          detail:
            "Three pairs photographed before and after the work: a window opened into a sliding door, communal steps rebuilt, an old back wall turned into bifold doors. Drag the line across.",
        },
        {
          title: "A page for every recent job",
          detail: "A garage extension in Lobden, a retaining wall in Syke, a porch and block-paved front, a repoint in York stone and three more, each on its own page.",
        },
        { title: "The services, plainly", detail: "Extensions, driveways and gardens, each with the work it covers and a photo of its own." },
        { title: "The firms he builds with", detail: "The roofer, the plasterer and the window fitter Andy brings in, each named with the job they did." },
        { title: "How a job runs", detail: "Four steps, from the first visit to clearing up, each quoted from a customer's recommendation." },
        { title: "A quote form with photos", detail: "Name, postcode, the job and up to six photos, with WhatsApp and the phone number beside it." },
        { title: "Launched on his domain", detail: "afbuildingsolutions.co.uk, with SSL, a sitemap and structured data for search." },
      ],
      pagesLead: "The before and after sits on the home page, and every recent job has a page of its own.",
      pages: [
        {
          key: "before-after",
          path: "/",
          href: "/#before-after",
          shot: { src: "/site/cases/af-before-after.webp", width: 1500, height: 938, alt: "The before and after on afbuildingsolutions.co.uk: two windows into a sliding door" },
          caption: "Before and after from Andy's own phone: drag the line across.",
        },
        {
          key: "lobden",
          path: "/work/lobden-garage-extension.html",
          shot: { src: "/site/cases/af-lobden.webp", width: 1500, height: 938, alt: "The Lobden garage extension page on afbuildingsolutions.co.uk" },
          caption: "A garage extension on Lobden, left half-built for years, taken on and finished.",
        },
      ],
    },
  },
];

/** Shared strings around the cases on the English site. */
export const ukCasesCopy = {
  titleA: "Client work.",
  titleB: "Websites UK trades already use.",
  lead: "A bathroom company in Essex and a bricklayer in Whitworth. Each website is live on the company's own .co.uk domain and built from its own photographs, reviews and words.",
  caseLink: "The full case",
  openPrefix: "Open",
  newWindow: "(opens in a new window)",
  crumbWork: "Work",
  back: "All work",
  builtTitle: "What we built.",
  builtLead: "Everything that makes a working website, not just the first screen.",
  pagesTitleA: "The real pages.",
  pagesTitleB: "Open them yourself.",
  open: "Open",
  /** The closing line: "<domain> is live." */
  resultA: "is live.",
  resultB: "Open it and look around yourself.",
  all: "All work",
  /** /darbai: the grid of the cases after the first two. */
  moreTitleA: "More client work.",
  moreTitleB: "Six more trades, each on its own domain.",
  moreLead:
    "A bricklayer in Hertfordshire, drainage specialists in Fife, a builder in Surrey, a carpenter in Cardiff, an electrician in West Yorkshire and joiners in the Highlands.",
} as const;

export type UkCasesCopy = { readonly [K in keyof typeof ukCasesCopy]: string };

function enCase(slug: UkCase["slug"]): UkCase {
  const c = ukCases.find((x) => x.slug === slug);
  if (!c) throw new Error(`No UK case ${slug}`);
  return c;
}

const GILT_EN = enCase("gilt-edged-bathrooms");
const AF_EN = enCase("af-building-solutions");

/** The same two clients on the US site. */
export const ukCasesUs: readonly UkCase[] = [
  {
    ...GILT_EN,
    nameB: "Billericay, Essex, England.",
    label: "Client work, Essex, England",
    summary:
      "A company in Billericay, Essex, England, that designs, supplies and installs bathrooms. A dark, gold-edged website with a page for each finished project and before and after sliders from their own photos.",
    captions: [
      { a: "A page for every project.", b: "Eight finished projects, each on its own page named after the town, from Canvey Island to Hatfield Peverel." },
      { a: "Before and after, from the same spot.", b: "Four sliders built from the company's own Instagram photos." },
      { a: "The colors of the logo.", b: "Charcoal, warm stone and the gold of the Gilt Edged mark." },
      { a: "An estimate form that takes photos.", b: "Customers describe the room, choose a start and attach photos of it." },
    ],
    facts: [
      { a: "Eight project pages.", b: "Each one named after its town." },
      { a: "Before and after sliders.", b: "Four pairs from their own photos." },
      { a: "An estimate form with photos.", b: "Customers attach pictures of the room." },
      { a: "No deposit, said plainly.", b: "Their own policy, on the first screen." },
    ],
    page: {
      ...GILT_EN.page,
      metaTitle: "Gilt Edged Bathrooms: a website for a bathroom company in Essex, England",
      metaDescription:
        "How Gilt Edged Bathrooms in Billericay, Essex, England, got a website: a page for each finished project, before and after sliders from their own photos, an estimate form with photo upload, live on giltedgedbathrooms.co.uk.",
      titleB: "A\u00a0website for a bathroom company in Essex, England.",
      lead: "A company in Billericay, Essex, England, that takes a bathroom from the first idea to the finished room. A website with a page for each finished project, before and after sliders and an estimate form that takes photos.",
      facts: [
        { k: "Client", v: "Gilt Edged Bathrooms Ltd" },
        { k: "Business", v: "Bathroom design, supply and installation" },
        { k: "Area", v: "Billericay and Essex, England" },
        { k: "Website", v: "giltedgedbathrooms.co.uk", href: "https://www.giltedgedbathrooms.co.uk" },
      ],
      brief: {
        titleA: "The brief.",
        titleB: "Finished rooms that had to look as good online.",
        lead: "Gilt Edged Bathrooms handles the whole job: design, supply, plumbing and electrical, tiling, plastering and decorating. The company's best work lived on Instagram and Facebook, in phone photos and short captions. The website had to show those rooms at their best and make the next inquiry easy.",
      },
      built: [
        {
          title: "A home page and eight project pages",
          detail:
            "One page per finished project, named after the town: Canvey Island, Billericay, Leigh-on-Sea, Basildon and Langdon Hills, Hatfield Peverel, Hutton, South Woodham Ferrers and Wickford.",
        },
        { title: "Before and after sliders", detail: "Four true pairs, taken from the same spot, from the company's own Instagram." },
        {
          title: "Photos ready for a large screen",
          detail: "Their own Instagram and Facebook photos, chosen and cropped so each room holds up full screen.",
        },
        { title: "Colors from the logo", detail: "Charcoal, warm stone and the gold of the Gilt Edged mark." },
        { title: "Their promise, said plainly", detail: "No deposit, pay on completion: the company's own policy, given its own place on the page." },
        { title: "An estimate form with photo upload", detail: "Customers describe the room, choose when they would like to start and attach photos." },
        { title: "Launched on their domain", detail: "giltedgedbathrooms.co.uk, with SSL, a sitemap and structured data for search." },
      ],
    },
  },
  {
    ...AF_EN,
    nameB: "Whitworth, Rochdale and Rossendale, England.",
    label: "Client work, Whitworth, England",
    summary:
      "Andy Foster, a fully qualified bricklayer in Whitworth, England, who lays the bricks himself. A bright, plain website: his finished work full screen, before and after from his own phone, and every recent job on a page of its own.",
    captions: [
      { a: "Before and after, from his own phone.", b: "Drag the line: two windows in a stone wall become one wide sliding door." },
      { a: "Seven recent jobs, each with a page.", b: "From a garage extension in Lobden to a retaining wall in Syke, built to an engineer's drawing." },
      { a: "How a job runs, in customers' words.", b: "Every step taken word for word from a recommendation on his Facebook page." },
      { a: "An estimate form that takes photos.", b: "Up to six photos of the space, so Andy can price the job before he comes out." },
    ],
    facts: [
      { a: "Three before and after pairs.", b: "From Andy's own phone, drag to compare." },
      { a: "Seven job pages.", b: "Extensions, walls, paving and gardens." },
      { a: "Reviews, word for word.", b: "From his Facebook recommendations." },
      { a: "Estimates with photos.", b: "Up to six photos with every inquiry." },
    ],
    page: {
      ...AF_EN.page,
      metaTitle: "A F Building Solutions: a website for a bricklayer in Whitworth, England",
      metaDescription:
        "How A F Building Solutions in Whitworth, England, got a website: before and after from Andy's own phone, seven recent jobs on pages of their own, an estimate form that takes photos, live on afbuildingsolutions.co.uk.",
      titleB: "A\u00a0website for a bricklayer in Whitworth, England.",
      lead: "Andy Foster is an independent, fully qualified bricklayer who does the work himself. A bright, plain website: his finished work full screen, before and after from his own phone, and every recent job on a page of its own.",
      heroCaption: "The home page: a finished rear extension, with the estimate request and the phone number one tap away.",
      facts: [
        { k: "Client", v: "A F Building Solutions" },
        { k: "Business", v: "Extensions, driveways, walls and gardens" },
        { k: "Area", v: "Whitworth, Rochdale and Rossendale, England" },
        { k: "Website", v: "afbuildingsolutions.co.uk", href: "https://www.afbuildingsolutions.co.uk" },
      ],
      brief: {
        titleA: "The brief.",
        titleB: "Finished work, shown properly.",
        lead: "Andy builds extensions, porches, driveways, walls and gardens around Whitworth, and brings in local firms he already builds with for roofs, plastering and windows. His photos and his customers' recommendations were on Facebook. The website had to show the finished work and make asking for an estimate easy.",
      },
      built: [
        {
          title: "Before and after, from his phone",
          detail:
            "Three pairs photographed before and after the work: a window opened into a sliding door, communal steps rebuilt, an old back wall turned into bifold doors. Drag the line across.",
        },
        {
          title: "A page for every recent job",
          detail: "A garage extension in Lobden, a retaining wall in Syke, a porch and block-paved front, a repoint in York stone and three more, each on its own page.",
        },
        { title: "The services, plainly", detail: "Extensions, driveways and gardens, each with the work it covers and a photo of its own." },
        { title: "The firms he builds with", detail: "The roofer, the plasterer and the window fitter Andy brings in, each named with the job they did." },
        { title: "How a job runs", detail: "Four steps, from the first visit to clearing up, each in a customer's own words from a recommendation." },
        { title: "An estimate form with photos", detail: "Name, postal code, the job and up to six photos, with WhatsApp and the phone number beside it." },
        { title: "Launched on his domain", detail: "afbuildingsolutions.co.uk, with SSL, a sitemap and structured data for search." },
      ],
    },
  },
];

/** Shared strings around the cases on the US site. */
export const ukCasesCopyUs: UkCasesCopy = {
  titleA: "Client work.",
  titleB: "Websites contractors in England already use.",
  lead: "A bathroom company in Essex and a bricklayer in Whitworth, both in England. Each website is live on the company's own domain and built from its own photographs, reviews and words.",
  caseLink: "The full case",
  openPrefix: "Open",
  newWindow: "(opens in a new window)",
  crumbWork: "Work",
  back: "All work",
  builtTitle: "What we built.",
  builtLead: "Everything that makes a working website, not just the first screen.",
  pagesTitleA: "The real pages.",
  pagesTitleB: "Open them yourself.",
  open: "Open",
  resultA: "is live.",
  resultB: "Open it and look around yourself.",
  all: "All work",
  moreTitleA: "More client work.",
  moreTitleB: "Six more trades, each on its own domain.",
  moreLead:
    "A bricklayer in Hertfordshire and a builder in Surrey, England; drainage specialists in Fife and joiners in the Highlands, Scotland; a carpenter in Cardiff, Wales; and an electrician in West Yorkshire, England.",
};

/** Shared strings around the cases on the Lithuanian site (TSP Statyba;
 *  Minerda has its own page, pages/MinerdaCase.tsx). */
export const ltCasesCopy: UkCasesCopy = {
  titleA: "Klientų darbai.",
  titleB: "Svetainės, kurias naudoja Lietuvos įmonės.",
  lead: "Kiekviena svetainė veikia kliento domene ir sukurta iš jo nuotraukų, atsiliepimų ir žodžių.",
  caseLink: "Visas projektas",
  openPrefix: "Atidaryti",
  newWindow: "(atsidaro naujame lange)",
  crumbWork: "Darbai",
  back: "Visi darbai",
  builtTitle: "Ką sukūrėme.",
  builtLead: "Viskas, kas sudaro veikiančią svetainę, ne tik pirmas ekranas.",
  pagesTitleA: "Tikri puslapiai.",
  pagesTitleB: "Atidarykite patys.",
  open: "Atidaryti",
  resultA: "veikia.",
  resultB: "Atidarykite ir apžiūrėkite patys.",
  all: "Visi darbai",
  moreTitleA: "Daugiau klientų darbų.",
  moreTitleB: "Kiekviena kliento domene.",
  moreLead: "",
};

/** Every client case a site shows, in order: on the English-language sites
 *  Gilt Edged and A F Building first (the two on the home page), then the
 *  six from copy/more-cases.ts; on the Lithuanian site TSP Statyba (Minerda
 *  has a page of its own). */
export function ukCasesFor(locale: Locale): readonly UkCase[] {
  if (locale === "lt") return ltCases;
  return locale === "us" ? [...ukCasesUs, ...moreCasesUs] : [...ukCases, ...moreCasesEn];
}

/** The cases on the home page band: the first two. */
export const HOME_CASES = 2;

/** The words around the cases, per site, as ukCasesFor(). */
export function ukCasesCopyFor(locale: Locale): UkCasesCopy {
  if (locale === "lt") return ltCasesCopy;
  return locale === "us" ? ukCasesCopyUs : ukCasesCopy;
}

export function ukCaseBySlug(slug: CaseSlug, locale: Locale = "en"): UkCase {
  const c = ukCasesFor(locale).find((x) => x.slug === slug);
  if (!c) throw new Error(`No UK case ${slug}`);
  return c;
}

/** A case's own search title and description, for the cases that carry
 *  them (Gilt Edged). Fails the build rather than render an empty snippet. */
export function searchOf(k: UkCase): { title: string; description: string } {
  if (!k.search) throw new Error(`No search snippet for ${k.slug}`);
  return k.search;
}
