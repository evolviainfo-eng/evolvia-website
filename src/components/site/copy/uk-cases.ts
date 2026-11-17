/* The UK client work, shown on the English site in place of Minerda (the
   Lithuanian site keeps Minerda): the home band (sections/UkCases.tsx),
   /en/darbai (pages/Work.tsx), the two case pages (pages/ClientCase.tsx),
   the search cell on the home page, /en/paslaugos and /en/llms*.txt. Two
   real clients, live on their own .co.uk domains: a dark, gold-edged
   bathroom company and a bright, plain-spoken roofer.

   Facts only, each from the client's own facts file:
   ~/Desktop/code/giltedged/facts.json and ~/Desktop/code/arch-roofing/facts.json,
   and from the live sites themselves (page titles and descriptions, the
   project pages in the sitemap, the counts in the galleries: 648 distinct
   photos in all, 184 of them new roofs (677 entries, but 29 photos sit
   in two services); four before and after pairs on the Gilt
   Edged project pages; fifteen places in the roofer's area list). The
   bungalow re-roof is given no stage count: its page indexes six stages
   and shows seven. No metric appears that nobody measured, no dates and
   no durations, and no client phone number or street address is written
   out.

   "re-roof" carries a word joiner (\u2060) after the hyphen so a phone
   never breaks it across lines; Geist has no non-breaking hyphen glyph.

   Screenshots: public/site/cases/, captured from the live sites at
   1440x900 DPR 2 and 390x844 DPR 3, true downscale, no upscaling. */

export type Shot = { src: string; width: number; height: number; alt: string };

export type UkCase = {
  slug: "gilt-edged-bathrooms" | "arch-roofing";
  domain: string;
  url: string;
  name: string;
  /** Home and /darbai: the two-tone heading. */
  nameA: string;
  nameB: string;
  label: string;
  summary: string;
  /** Four captions beside the devices on the home page. */
  captions: ReadonlyArray<{ a: string; b: string }>;
  /** Four short facts under the case on /darbai. */
  facts: ReadonlyArray<{ a: string; b: string }>;
  /** The home page's real <title> and meta description, as a search engine
   *  reads them (fetched from the live site). The roofer's description
   *  stops before its last sentence, the phone number. */
  search: { title: string; description: string };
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
     *  the link (the roofer's galleries open from the services list). */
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
    slug: "arch-roofing",
    domain: "archroofingservices.co.uk",
    url: "https://www.archroofingservices.co.uk",
    name: "Arch Roofing Services",
    nameA: "Arch Roofing Services.",
    nameB: "Hull and the East Riding.",
    label: "Client work, Hull",
    summary:
      "A family-run roofer with over 21 years on roofs. A bright, direct website where every service opens its own gallery of real job photos, and one re-\u2060roof is shown start to finish.",
    captions: [
      { a: "648 job photos, sorted by service.", b: "New roofs, flat roofs, chimneys, leadwork, gutters and repairs: each service opens only its own photos." },
      { a: "One bungalow, start to finish.", b: "A full re-\u2060roof photographed from the scaffold at every stage." },
      { a: "Reviews in the customers' words.", b: "From Google and Checkatrade, quoted as the customers wrote them." },
      { a: "Hull and the East Riding, by name.", b: "The towns the jobs come from, listed on the page." },
    ],
    facts: [
      { a: "648 job photos.", b: "Sorted by service, from new roofs to gutters." },
      { a: "One re-\u2060roof, start to finish.", b: "Every stage, from the scaffold up." },
      { a: "Reviews, word for word.", b: "From Google and Checkatrade." },
      { a: "The area by name.", b: "Hull and fourteen towns and villages around it." },
    ],
    search: {
      title: "Arch Roofing Services · Roofers in Hull and the East Riding",
      description:
        "Family-run roofers in Hull with over 21 years on roofs: new roofs, flat roofs, chimneys, leadwork, fascias and gutters, repairs and storm damage. Free, no-obligation quote.",
    },
    desktop: {
      src: "/site/cases/arch-top.webp",
      width: 1680,
      height: 1050,
      alt: "archroofingservices.co.uk on a computer: roofing in Hull and the East Riding",
    },
    phone: { src: "/site/cases/arch-top-m.webp", width: 600, height: 1298, alt: "archroofingservices.co.uk on a phone" },
    page: {
      metaTitle: "Arch Roofing Services: a website for a roofer in Hull",
      metaDescription:
        "How Arch Roofing Services in Hull got a website: 648 of their own job photos sorted by service, a re-roof shown stage by stage, reviews in the customers' words, live on archroofingservices.co.uk.",
      titleA: "Arch Roofing Services.",
      titleB: "A\u00a0website for a roofer in Hull.",
      lead: "A family-run roofing firm with over 21 years on roofs. A bright, direct website where every service opens its own gallery of real job photos, and one re-\u2060roof is shown from the scaffold going up to the finished roof.",
      heroCaption: "The home page: one of their own roofs, from the scaffold, with the phone number one tap away.",
      facts: [
        { k: "Client", v: "Arch Roofing Services" },
        { k: "Business", v: "Roofs, chimneys, leadwork and gutters" },
        { k: "Area", v: "Hull and the East Riding" },
        { k: "Website", v: "archroofingservices.co.uk", href: "https://www.archroofingservices.co.uk" },
      ],
      brief: {
        titleA: "The brief.",
        titleB: "Hundreds of photos, nowhere to show them.",
        lead: "Steve Greenham and his team re-roof houses, fix leaks, rebuild chimneys and fit gutters across Hull. Years of jobs were on Facebook and Checkatrade, hundreds of photos and dozens of reviews, but scattered. The website had to put the right photos next to the right service.",
      },
      built: [
        {
          title: "A gallery for every service",
          detail:
            "648 of the company's own job photos, sorted into new roofs, flat roofs, chimneys, leadwork, gutters, repairs and more. Each service opens only its own.",
        },
        { title: "One job, start to finish", detail: "A bungalow re-\u2060roof photographed at every stage, from the scaffold going up to the finished roof." },
        {
          title: "Job pages",
          detail: "The bungalow re-\u2060roof, a conservatory roof made solid and a new roof by the church, each on its own page.",
        },
        { title: "Before and after", detail: "A drag slider on a real roof, before and after the work." },
        { title: "Reviews in the customers' words", detail: "Quoted from Google and Checkatrade, with links to read the rest." },
        { title: "The area by name", detail: "The Hull and East Riding towns the jobs come from, listed on the page." },
        { title: "Launched on their domain", detail: "archroofingservices.co.uk, with SSL, a sitemap and structured data for search." },
      ],
      pagesLead: "The services list opens the photos, and the bigger jobs have pages of their own.",
      pages: [
        {
          key: "gallery",
          path: "/",
          href: "/#services",
          shot: { src: "/site/cases/arch-gallery.webp", width: 1500, height: 938, alt: "The new roofs gallery on archroofingservices.co.uk: 184 photos from their own jobs" },
          caption: "New roofs and re-\u2060roofs: 184 photos from their own jobs.",
        },
        {
          key: "bungalow",
          path: "/work/bungalow-re-roof",
          shot: { src: "/site/cases/arch-bungalow.webp", width: 1500, height: 938, alt: "The bungalow re-roof job page on archroofingservices.co.uk" },
          caption: "A bungalow re-\u2060roof with a dormer and two rooflights, stage by stage.",
        },
      ],
    },
  },
];

/** Shared strings around the cases on the English site. */
export const ukCasesCopy = {
  titleA: "Client work.",
  titleB: "Websites UK trades already use.",
  lead: "A bathroom company in Essex and a roofer in Hull. Each website is live on the company's own .co.uk domain and built from its own photographs, reviews and words.",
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
} as const;

export function ukCaseBySlug(slug: UkCase["slug"]): UkCase {
  const c = ukCases.find((x) => x.slug === slug);
  if (!c) throw new Error(`No UK case ${slug}`);
  return c;
}
