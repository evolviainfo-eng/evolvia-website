import { searchOf, ukCaseBySlug } from "./uk-cases";

/* /paslaugos: the words this page adds to the dictionary. The service
   items, the process steps, the fits and the FAQ answers come from
   src/i18n/dictionaries (pages.services, process, faq); this module holds
   the page's own headings, the captions of the drawn panels and the
   closing. {price} and {renewal} are filled from prices.ts. No dates or
   durations: the facts give none.

   The client examples are the market's own: Minerda (minerda.lt) and, in
   the design row, TSP Statyba on the Lithuanian page; on the English-language pages the two clients from
   copy/uk-cases.ts (the US site marks them as work in England), the
   bricklayer's live home page in the head and the bathroom company's real
   search result and phone view in the search row, and Gracewood Carpentry
   in the design row. */

const AF = ukCaseBySlug("af-building-solutions");
const GILT = ukCaseBySlug("gilt-edged-bathrooms");
/** The design row: a client's first screen. */
const TSP = ukCaseBySlug("tsp-statyba", "lt");
const GRACEWOOD = ukCaseBySlug("gracewood-carpentry");
const AF_US = ukCaseBySlug("af-building-solutions", "us");
const GILT_US = ukCaseBySlug("gilt-edged-bathrooms", "us");

export const servicesCopy = {
  lt: {
    titleA: "Svetainių kūrimas",
    titleB: "nuo pradžios iki paleidimo.",
    pricing: "Žiūrėti kainas",
    shotCaption: "minerda.lt: kliento svetainė, sukurta nuo nulio ir paleista kliento serveryje.",
    shotLink: "Apie projektą",
    shot: {
      address: "minerda.lt",
      src: "/site/minerda-top.webp",
      width: 1680,
      height: 1050,
      alt: "Minerda svetainės pagrindinis puslapis",
      href: "/darbai/minerda",
      /** Empty: the stylesheet's crop (a phone keeps the left 30 %). */
      position: "",
    },
    what: {
      a: "Viskas vienose rankose.",
      b: "Nuo eskizo iki priežiūros.",
      lead: "Vienas žmogus atsako už dizainą, kodą, tekstus, paleidimą ir tai, kas būna po jo. Nereikia derinti dizainerio, programuotojo ir hostingo.",
    },
    design: { client: TSP, open: "Apie TSP Statyba projektą" },
    search: {
      label: "Paieškos rezultatas",
      site: "Minerda",
      url: "https://minerda.lt",
      title: "Minerda | Įlenkimų šalinimas be dažymo Kaune",
      titleLang: "lt",
      description: "Automobilių kėbulo studija Kaune. Meninis lyginimas (PDR) be dažymo, kėbulo poliravimas ir keraminė nanodanga.",
      checks: ["Pavadinimai ir aprašymai", "Struktūriniai duomenys", "sitemap.xml ir robots.txt", "Greitas krovimasis telefone"],
      phone: { src: "/site/minerda-top-m.webp", width: 600, height: 1300 },
      phoneAlt: "Minerda svetainė telefone",
    },
    launch: {
      address: "jūsų-domenas.lt",
      title: "Paleidimas",
      rows: [
        "Domenas prijungtas",
        "SSL sertifikatas galioja",
        "Turinys perkeltas",
        "Google Search Console prijungta",
        "Puslapiai pateikti indeksuoti",
      ],
      done: "Atlikta",
    },
    care: {
      title: "Priežiūra",
      rows: ["Hostingas", "SSL sertifikatas", "Atnaujinimai", "Pakeitimai pagal jūsų laišką", "Palaikymas"],
      firstYear: "Pirmi metai",
      included: "Įskaičiuota",
      later: "Nuo antrų metų",
      perYear: "{renewal} / metus",
    },
    process: {
      a: "Kaip vyksta darbas.",
      b: "Keturi žingsniai.",
      /** Step 2 without the "within a few days" of the dictionary. */
      step2: "Matote realią svetainę gyvai, ne paveikslėlį. Tik tada sprendžiate.",
      payNote: "Iki šio žingsnio nemokate nieko.",
    },
    fits: {
      b: "Ir kam labiausiai.",
      lead: "Dažniausiai tai statybų, interjero, autopaslaugų, grožio ir kitų paslaugų įmonės, kurios neturi svetainės arba turi pasenusią.",
    },
    faq: {
      a: "Klausimai apie darbą.",
      more: "Daugiau atsakymų rasite",
      link: "DUK puslapyje",
      /** Indexes into faq.items: see before paying, what to prepare, who
       *  looks after it, Google. */
      items: [2, 4, 5, 6],
    },
    closing: {
      a: "Pamatote svetainę gyvai.",
      b: "Tik tada mokate.",
      price: "Svetainė kainuoja {price}, mokama vieną kartą.",
      pricing: "Žiūrėti kainas",
    },
  },
  en: {
    titleA: "Web design,",
    titleB: "from start to launch.",
    pricing: "See pricing",
    shotCaption: "afbuildingsolutions.co.uk: a bricklayer's website, built from his own job photos and live on his own domain.",
    shotLink: "About the project",
    shot: {
      address: AF.domain,
      src: AF.desktop.src,
      width: AF.desktop.width,
      height: AF.desktop.height,
      alt: AF.desktop.alt,
      href: `/darbai/${AF.slug}`,
      /** The bricklayer's headline starts at the left edge: a phone's 4:3 crop
       *  keeps the left of the page, not the stylesheet's 30 %. */
      position: "0 0",
    },
    what: {
      a: "All in one place.",
      b: "From the draft to maintenance.",
      lead: "We take care of the design, the code, the copy, the launch and everything after it. No designer, developer and host to coordinate.",
    },
    design: { client: GRACEWOOD, open: "About the Gracewood project" },
    search: {
      label: "Search result",
      site: GILT.name,
      url: GILT.url,
      title: searchOf(GILT).title,
      titleLang: "en-GB",
      description: searchOf(GILT).description,
      checks: ["Titles and descriptions", "Structured data", "sitemap.xml and robots.txt", "Fast loading on a phone"],
      phone: { src: GILT.phone.src, width: GILT.phone.width, height: GILT.phone.height },
      phoneAlt: "The Gilt Edged Bathrooms website on a phone",
    },
    launch: {
      address: "your-business.co.uk",
      title: "Launch",
      rows: [
        "Domain connected",
        "SSL certificate valid",
        "Content migrated",
        "Google Search Console connected",
        "Pages submitted for indexing",
      ],
      done: "Done",
    },
    care: {
      title: "Maintenance",
      rows: ["Hosting", "SSL certificate", "Updates", "Changes by email", "Support"],
      firstYear: "First year",
      included: "Included",
      later: "From the second year",
      perYear: "{renewal} / year",
    },
    process: {
      a: "How the work runs.",
      b: "Four steps.",
      step2: "You see a real website, live, not a picture. Only then do you decide.",
      payNote: "Nothing to pay up to this point.",
    },
    fits: {
      b: "And who it suits best.",
      lead: "Built for builders, roofers, plasterers, bathroom fitters and electricians whose work is on Facebook or Checkatrade, with no website or an old one.",
    },
    faq: {
      a: "Questions about the work.",
      more: "You will find more answers on the",
      link: "FAQ page",
      items: [2, 4, 5, 6],
    },
    closing: {
      a: "You see your site live.",
      b: "Only then do you pay.",
      price: "A website costs {price}, paid once.",
      pricing: "See pricing",
    },
  },
  us: {
    titleA: "Web design,",
    titleB: "from start to launch.",
    pricing: "See pricing",
    shotCaption: "afbuildingsolutions.co.uk: a bricklayer's website in England, built from his own job photos and live on his own domain.",
    shotLink: "About the project",
    shot: {
      address: AF_US.domain,
      src: AF_US.desktop.src,
      width: AF_US.desktop.width,
      height: AF_US.desktop.height,
      alt: AF_US.desktop.alt,
      href: `/darbai/${AF_US.slug}`,
      /** The headline starts at the left edge: a phone keeps the left of the page. */
      position: "0 0",
    },
    what: {
      a: "All in one place.",
      b: "From the draft to maintenance.",
      lead: "We take care of the design, the code, the copy, the launch and everything after it. No designer, developer and host to coordinate.",
    },
    design: { client: GRACEWOOD, open: "About the Gracewood project" },
    search: {
      label: "Search result",
      site: GILT_US.name,
      url: GILT_US.url,
      title: searchOf(GILT_US).title,
      /** The client's own words, as written on its site (en-GB). */
      titleLang: "en-GB",
      description: searchOf(GILT_US).description,
      checks: ["Titles and descriptions", "Structured data", "sitemap.xml and robots.txt", "Fast loading on a phone"],
      phone: { src: GILT_US.phone.src, width: GILT_US.phone.width, height: GILT_US.phone.height },
      phoneAlt: "The Gilt Edged Bathrooms website on a phone",
    },
    launch: {
      address: "your-business.com",
      title: "Launch",
      rows: [
        "Domain connected",
        "SSL certificate valid",
        "Content migrated",
        "Google Search Console connected",
        "Pages submitted for indexing",
      ],
      done: "Done",
    },
    care: {
      title: "Maintenance",
      rows: ["Hosting", "SSL certificate", "Updates", "Changes by email", "Support"],
      firstYear: "First year",
      included: "Included",
      later: "From the second year",
      perYear: "{renewal} / year",
    },
    process: {
      a: "How the work runs.",
      b: "Four steps.",
      step2: "You see a real website, live, not a picture. Only then do you decide.",
      payNote: "Nothing to pay up to this point.",
    },
    fits: {
      b: "And who it suits best.",
      lead: "Built for builders, roofers, remodelers, drywall contractors and electricians whose work is on Facebook, Google or Yelp, with no website or an old one.",
    },
    faq: {
      a: "Questions about the work.",
      more: "You will find more answers on the",
      link: "FAQ page",
      items: [2, 4, 5, 6],
    },
    closing: {
      a: "You see your site live.",
      b: "Only then do you pay.",
      price: "A website costs {price}, paid once.",
      pricing: "See pricing",
    },
  },
};

export type ServicesCopy = (typeof servicesCopy)["lt"];
const _en: ServicesCopy = servicesCopy.en;
void _en;
const _us: ServicesCopy = servicesCopy.us;
void _us;
