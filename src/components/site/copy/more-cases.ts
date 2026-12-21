import type { UkCase } from "./uk-cases";

/* The client cases after the first two (Gilt Edged and A F Building, which
   keep their place on the home page): six more UK trades on the English-
   language sites, and TSP Statyba on the Lithuanian one. Same shape and the
   same rules as uk-cases.ts.

   Facts only from the live sites themselves (2026-12-21): their <title>
   and meta description, the pages in their sitemaps, the headings and the
   text on those pages. No metric that nobody measured, no dates and no
   durations of ours, and no client phone number or street address written
   out (their own pages, in the screenshots, show their own numbers).

   Screenshots: public/site/cases/<key>-*.webp, captured from the live sites
   at 1440x900 DPR 2 (home: 1680x1050; pages: 1500x938) and 390x844 DPR 3
   (600x1298), true downscale, no upscaling.

   The US site gets the same six through toUs() below: American spelling
   for the handful of words that differ, and each place marked with its
   country. */

type Place = { nameB: string; label: string; titleB: string; area: string; metaTitle: string };

const iw: UkCase = {
  slug: "iw-brickwork",
  domain: "iwbrickwork.co.uk",
  url: "https://www.iwbrickwork.co.uk",
  name: "IW Brickwork",
  nameA: "IW Brickwork.",
  nameB: "Hoddesdon, Hertfordshire.",
  label: "Client work, Hertfordshire",
  summary:
    "Ian Warren, a bricklayer by trade whose team builds the whole home extension. A website that follows one Cheshunt extension from the trench to the kitchen, with every finished project on a page of its own.",
  desktop: {
    src: "/site/cases/iw-top.webp",
    width: 1680,
    height: 1050,
    alt: "iwbrickwork.co.uk on a computer: home extensions in Hertfordshire, from the footings to the patio",
  },
  phone: { src: "/site/cases/iw-top-m.webp", width: 600, height: 1298, alt: "iwbrickwork.co.uk on a phone" },
  page: {
    metaTitle: "IW Brickwork: a website for an extension builder in Hertfordshire",
    metaDescription:
      "How IW Brickwork in Hoddesdon got a website: one Cheshunt extension stage by stage, eight project pages, a roof lantern before and after and a quote form that takes photos, live on iwbrickwork.co.uk.",
    titleA: "IW Brickwork.",
    titleB: "A\u00a0website for an extension builder in Hertfordshire.",
    lead: "Ian Warren is a bricklayer by trade, and his team now builds the whole extension: the footings, the steels, the roof and the patio outside. A website built from the photos he takes on the job, with every finished project on a page of its own.",
    heroCaption: "The home page: a finished rear extension and patio, with the quote and WhatsApp one tap away.",
    facts: [
      { k: "Client", v: "IW Brickwork (Ian Warren Brickwork)" },
      { k: "Business", v: "Home extensions, patios and driveways" },
      { k: "Area", v: "Hoddesdon, Cheshunt and Hertfordshire" },
      { k: "Website", v: "iwbrickwork.co.uk", href: "https://www.iwbrickwork.co.uk" },
    ],
    brief: {
      titleA: "The brief.",
      titleB: "Extensions shown the way they are built.",
      lead: "Ian's team does the footings, the brickwork, the steels and the roof, and brings in plumbers, electricians and plasterers he trusts. He photographs every job as it goes up, and his reviews are on MyBuilder and Facebook. The website had to show the whole build and make asking for a quote easy.",
    },
    built: [
      {
        title: "One extension, stage by stage",
        detail:
          "Six photographs from the same house in Cheshunt, in the order the work happened: footings, brickwork, steels, rooflights, the kitchen and the garden.",
      },
      {
        title: "Eight project pages",
        detail: "Rear and two-storey extensions, patios, a driveway and a lantern extension, each on its own page with the stages Ian photographed.",
      },
      { title: "The roof lantern, before and after", detail: "Framed and then glazed, photographed from the same spot. Drag across to compare." },
      {
        title: "The services, plainly",
        detail: "Extensions, loft conversions and orangeries, roofing and cladding, brickwork, patios, driveways and fencing, each with the work it covers.",
      },
      { title: "Reviews, word for word", detail: "From MyBuilder and Facebook, each with the job and the town." },
      {
        title: "A quote form with photos",
        detail: "Photos of the house or garden, and drawings or planning approval where the customer has them, with WhatsApp and the phone beside it.",
      },
      { title: "Launched on his domain", detail: "iwbrickwork.co.uk, with SSL, a sitemap and structured data for search." },
    ],
    pagesLead: "Every finished project has its own page, with the stages Ian photographed on the job.",
    pages: [
      {
        key: "cheshunt",
        path: "/work/cheshunt-extension.html",
        shot: { src: "/site/cases/iw-cheshunt.webp", width: 1500, height: 938, alt: "The Cheshunt rear extension page on iwbrickwork.co.uk" },
        caption: "Rear extension and kitchen, Cheshunt: footings, brickwork, steels, rooflights and plaster.",
      },
      {
        key: "lantern",
        path: "/work/lantern-bifold-extension.html",
        shot: { src: "/site/cases/iw-lantern.webp", width: 1500, height: 938, alt: "The lantern and bifold extension page on iwbrickwork.co.uk" },
        caption: "A rear extension with bifold doors and a roof lantern that brings daylight into the middle of the room.",
      },
    ],
  },
};

const penman: UkCase = {
  slug: "penman-plumbing-drainage",
  domain: "penmandrainage.co.uk",
  url: "https://penmandrainage.co.uk",
  name: "Penman Plumbing & Drainage",
  nameA: "Penman Plumbing & Drainage.",
  nameB: "Glenrothes, Fife.",
  label: "Client work, Fife",
  summary:
    "Jamie Penman's drainage firm in Glenrothes, with its own jetting unit and CCTV camera. A website that shows the camera's view down the pipe, every service on a page of its own and real jobs written up the way Jamie posted them.",
  desktop: {
    src: "/site/cases/penman-top.webp",
    width: 1680,
    height: 1050,
    alt: "penmandrainage.co.uk on a computer: drainage specialists for Fife, Tayside and Edinburgh",
  },
  phone: { src: "/site/cases/penman-top-m.webp", width: 600, height: 1298, alt: "penmandrainage.co.uk on a phone" },
  page: {
    metaTitle: "Penman Plumbing & Drainage: a website for a drainage firm in Fife",
    metaDescription:
      "How Penman Plumbing & Drainage in Glenrothes got a website: frames from their own CCTV camera, eight service pages, eight jobs written up and a contact form that takes photos, live on penmandrainage.co.uk.",
    titleA: "Penman Plumbing & Drainage.",
    titleB: "A\u00a0website for drainage specialists in Fife.",
    lead: "Jamie Penman and the boys clear, survey and repair drains across Fife, Tayside and Edinburgh. A dark, direct website for a firm people ring when a drain is blocked right now: the phone first, then the camera's view down the pipe and the jobs that show how they fix the cause.",
    heroCaption: "The home page: the Penman van at a job, with the 24/7 number and a free quote on the first screen.",
    facts: [
      { k: "Client", v: "Penman Plumbing & Drainage Ltd" },
      { k: "Business", v: "Drain unblocking, CCTV surveys, repairs and new drainage" },
      { k: "Area", v: "Fife, Tayside and Edinburgh" },
      { k: "Website", v: "penmandrainage.co.uk", href: "https://penmandrainage.co.uk" },
    ],
    brief: {
      titleA: "The brief.",
      titleB: "A drainage firm people ring in a hurry.",
      lead: "Penman Plumbing & Drainage works for homes, businesses and building sites from Glenrothes, with their own high-pressure jetting unit, a CCTV drain camera and a digger when the job needs it. Their jobs and reviews were on Facebook and MyBuilder. The website had to put the phone number first and show why a blocked drain gets surveyed, not just jetted.",
    },
    built: [
      { title: "The phone first, day or night", detail: "The 24/7 emergency number at the top of every page, with WhatsApp and a free quote beside it." },
      {
        title: "The camera's view, frame by frame",
        detail: "Frames from their own CCTV monitor, in order of distance down the pipe, each with what it found there.",
      },
      {
        title: "Eight service pages",
        detail: "Drain unblocking, CCTV surveys, root cutting, drain repairs, resin patch lining, new drainage, water mains and plumbing, each on its own page.",
      },
      {
        title: "Eight jobs, written up",
        detail: "Real jobs in Fife and Edinburgh: what was wrong, how it was found and how it was fixed, told the way Jamie posted them.",
      },
      { title: "The areas they cover", detail: "From Glenrothes and Kirkcaldy to Perth, Dundee and Edinburgh, on a page of its own." },
      { title: "Reviews, word for word", detail: "From Facebook and MyBuilder, with a reviews page of their own." },
      { title: "A contact form with photos", detail: "The job and photos of it, with the phone and WhatsApp beside the form." },
      { title: "Launched on their domain", detail: "penmandrainage.co.uk, with SSL, a sitemap and structured data for search." },
    ],
    pagesLead: "Every job has its own page: what was wrong, what the camera found and how it was fixed.",
    pages: [
      {
        key: "work",
        path: "/work.html",
        shot: { src: "/site/cases/penman-work.webp", width: 1500, height: 938, alt: "The jobs index on penmandrainage.co.uk" },
        caption: "Our work: real jobs across Fife and Edinburgh, each told the way Jamie posted it.",
      },
      {
        key: "six-metres",
        path: "/work-six-metres-three-stages.html",
        shot: { src: "/site/cases/penman-six-metres.webp", width: 1500, height: 938, alt: "A job page on penmandrainage.co.uk: six metres of new pipe" },
        caption: "Six metres of new pipe, dug by hand in three stages where no digger could get in.",
      },
    ],
  },
};

const jr: UkCase = {
  slug: "jr-building-maintenance",
  domain: "jrbuildingmaintenance.co.uk",
  url: "https://jrbuildingmaintenance.co.uk",
  name: "JR Building & Maintenance",
  nameA: "JR Building & Maintenance.",
  nameB: "Woking, Surrey and Hampshire.",
  label: "Client work, Surrey",
  summary:
    "A Woking building firm that takes a house from the footings to the finished bathroom. A website built around a build diary: one house in Guildford, posted week by week, in their own Facebook words.",
  desktop: {
    src: "/site/cases/jr-top.webp",
    width: 1680,
    height: 1050,
    alt: "jrbuildingmaintenance.co.uk on a computer: extensions and full renovations in Surrey and Hampshire",
  },
  phone: { src: "/site/cases/jr-top-m.webp", width: 600, height: 1298, alt: "jrbuildingmaintenance.co.uk on a phone" },
  page: {
    metaTitle: "JR Building & Maintenance: a website for a builder in Surrey and Hampshire",
    metaDescription:
      "How JR Building & Maintenance in Woking got a website: a week-by-week build diary from their own Facebook posts, before and after from two earlier jobs, eight more projects and a quote form that takes photos, live on jrbuildingmaintenance.co.uk.",
    titleA: "JR Building & Maintenance.",
    titleB: "A\u00a0website for a builder in Surrey and Hampshire.",
    lead: "JR Building & Maintenance builds extensions, renovates whole houses and converts them into HMOs. A one-page website that shows a whole build, from the house before work started to the finished stairs, in the photos and words they posted on Facebook as the job went.",
    heroCaption: "The home page: the finished stairs and landing, with the quote and the phone on the first screen.",
    facts: [
      { k: "Client", v: "JR Building & Maintenance" },
      { k: "Business", v: "Extensions, renovations and HMO conversions" },
      { k: "Area", v: "Woking, Surrey and Hampshire" },
      { k: "Website", v: "jrbuildingmaintenance.co.uk", href: "https://jrbuildingmaintenance.co.uk" },
    ],
    brief: {
      titleA: "The brief.",
      titleB: "A whole build, not just the finish.",
      lead: "JR Building & Maintenance does the groundwork, roofing, plastering, kitchens and bathrooms, so a customer deals with one firm from the first visit to the handover. They had posted a job in Guildford on Facebook week by week. The website had to turn those posts into the proof.",
    },
    built: [
      {
        title: "A build diary, week by week",
        detail: "One house in Guildford: before, footings, roof, plaster, fit-out and done, each stage with the Facebook post it came from.",
      },
      {
        title: "Before and after, from two earlier jobs",
        detail: "Frames from their own videos: a conservatory replaced by a brick extension, and a vaulted room fitted out as a kitchen.",
      },
      { title: "Eight more projects", detail: "Renovations, a loft conversion, extensions and a deck, each with its photos in order." },
      {
        title: "Every service linked to the proof",
        detail: "Each service points to the week of the diary that shows it: the footings, the roof, the plastering, the kitchen.",
      },
      { title: "How a job runs", detail: "Visit and quote, build, finish and handover, in four plain steps." },
      {
        title: "A quote form with photos",
        detail: "Photos of the house, the postcode and what the customer has in mind, with drawings or planning permission if they have them.",
      },
      { title: "Launched on their domain", detail: "jrbuildingmaintenance.co.uk, with SSL, a sitemap and structured data for search." },
    ],
    pagesLead: "It is one page, built to be read from the top: the build diary first, then the before and after.",
    pages: [
      {
        key: "diary",
        path: "/",
        href: "/#diary",
        shot: { src: "/site/cases/jr-diary.webp", width: 1500, height: 938, alt: "The build diary on jrbuildingmaintenance.co.uk" },
        caption: "The build diary: one house in Guildford, week by week, in their own Facebook posts.",
      },
      {
        key: "before-after",
        path: "/",
        href: "/#before-after",
        shot: { src: "/site/cases/jr-before-after.webp", width: 1500, height: 938, alt: "Before and after on jrbuildingmaintenance.co.uk" },
        caption: "Before and after from two earlier jobs, as frames from their own videos.",
      },
    ],
  },
};

const gracewood: UkCase = {
  slug: "gracewood-carpentry",
  domain: "gracewoodcarpentry.co.uk",
  url: "https://www.gracewoodcarpentry.co.uk",
  name: "Gracewood Carpentry",
  nameA: "Gracewood Carpentry.",
  nameB: "Cardiff and South Wales.",
  label: "Client work, Cardiff",
  summary:
    "Rich Williams, a carpenter in Cardiff who builds alcoves, media walls, wardrobes and kitchens into the room. A warm, quiet website where each finished room has its photographs and a line on how it was made.",
  desktop: {
    src: "/site/cases/gracewood-top.webp",
    width: 1680,
    height: 1050,
    alt: "gracewoodcarpentry.co.uk on a computer: kitchens, media walls and fitted furniture in Cardiff",
  },
  phone: { src: "/site/cases/gracewood-top-m.webp", width: 600, height: 1298, alt: "gracewoodcarpentry.co.uk on a phone" },
  page: {
    metaTitle: "Gracewood Carpentry: a website for a carpenter in Cardiff",
    metaDescription:
      "How Gracewood Carpentry in Cardiff got a website: finished rooms in Rich's own photos, a Howdens kitchen and an alcove job told stage by stage, his no-deposit promise and a quote form that takes photos, live on gracewoodcarpentry.co.uk.",
    titleA: "Gracewood Carpentry.",
    titleB: "A\u00a0website for a carpenter in Cardiff.",
    lead: "Rich Williams makes alcove units, media walls, libraries and wardrobes to measure on site, and fits kitchens across South Wales. A light, warm website where the rooms he has finished do the talking.",
    heroCaption: "The home page: a kitchen under a vaulted ceiling, with the call and the quote on the first screen.",
    facts: [
      { k: "Client", v: "Gracewood Carpentry" },
      { k: "Business", v: "Fitted furniture, media walls, kitchens and carpentry" },
      { k: "Area", v: "Cardiff and South Wales" },
      { k: "Website", v: "gracewoodcarpentry.co.uk", href: "https://www.gracewoodcarpentry.co.uk" },
    ],
    brief: {
      titleA: "The brief.",
      titleB: "Rooms that look like they were always there.",
      lead: "Rich's customers come by word of mouth, and many come back year after year. His photos and their recommendations were on Facebook, and Howdens had put one of his kitchens on their own page. The website had to show those rooms properly and make asking for a quote simple.",
    },
    built: [
      {
        title: "The rooms, in his own photos",
        detail: "A corner library, an arched media wall, alcoves, wardrobes under the slope and storage under the stairs, each with a line on how it was made.",
      },
      {
        title: "Two jobs told in full",
        detail: "A Howdens kitchen with a drinks station under the slope, and alcoves either side of a log burner, from a bare chimney breast to lit shelves.",
      },
      {
        title: "What Rich does",
        detail: "Media walls and alcoves, wardrobes, kitchen fitting, panelling and doors, floors and outside carpentry.",
      },
      { title: "His promise, said plainly", detail: "No deposit, you pay on completion: his own policy, on the first screen and beside the form." },
      { title: "Reviews, word for word", detail: "Facebook recommendations, and a customer's message a year after their kitchen, as Rich shared it." },
      { title: "A quote form with photos", detail: "The job, the area and a photo of the room, with the phone and WhatsApp beside it." },
      { title: "Launched on his domain", detail: "gracewoodcarpentry.co.uk, with SSL, a sitemap and structured data for search." },
    ],
    pagesLead: "Two jobs have pages of their own, told stage by stage in Rich's photos.",
    pages: [
      {
        key: "howdens",
        path: "/job-howdens-kitchen.html",
        shot: { src: "/site/cases/gracewood-howdens.webp", width: 1500, height: 938, alt: "The Howdens kitchen page on gracewoodcarpentry.co.uk" },
        caption: "A Howdens kitchen in Frome Ash Green, with a drinks station under the slope.",
      },
      {
        key: "alcoves",
        path: "/job-alcoves.html",
        shot: { src: "/site/cases/gracewood-alcoves.webp", width: 1500, height: 938, alt: "The alcoves page on gracewoodcarpentry.co.uk" },
        caption: "Alcoves either side of the log burner, from a bare chimney breast to lit floating shelves.",
      },
    ],
  },
};

const fev: UkCase = {
  slug: "fev-electrical",
  domain: "fevelectrical.co.uk",
  url: "https://fevelectrical.co.uk",
  name: "FEV Electrical",
  nameA: "FEV Electrical.",
  nameB: "Leeds, Wakefield and West Yorkshire.",
  label: "Client work, West Yorkshire",
  summary:
    "Karl, a NAPIT registered electrician based in Morley. A dark, precise website where a switch turns on each service, before and after photos light up, and solar and battery storage get a page of their own.",
  desktop: {
    src: "/site/cases/fev-top.webp",
    width: 1680,
    height: 1050,
    alt: "fevelectrical.co.uk on a computer: electrician in Leeds, Wakefield and across West Yorkshire",
  },
  phone: { src: "/site/cases/fev-top-m.webp", width: 600, height: 1298, alt: "fevelectrical.co.uk on a phone" },
  page: {
    metaTitle: "FEV Electrical: a website for an electrician in Leeds and Wakefield",
    metaDescription:
      "How FEV Electrical in Morley got a website: every service behind a switch, before and after photos from real jobs, a solar and battery page, a kitchen rewire written up and the towns covered, live on fevelectrical.co.uk.",
    titleA: "FEV Electrical.",
    titleB: "A\u00a0website for an electrician in West Yorkshire.",
    lead: "Karl is a NAPIT registered electrician covering Leeds, Wakefield, Pontefract, Castleford and Ossett, from a new socket to solar and battery storage. A dark website in the electric blue of his logo, with the work shown in his own photographs.",
    heroCaption: "The home page: a rewired kitchen, with his registrations and the call on the first screen.",
    facts: [
      { k: "Client", v: "FEV Electrical" },
      { k: "Business", v: "Electrical installations, testing, solar and EV chargers" },
      { k: "Area", v: "Leeds, Wakefield and West Yorkshire" },
      { k: "Website", v: "fevelectrical.co.uk", href: "https://fevelectrical.co.uk" },
    ],
    brief: {
      titleA: "The brief.",
      titleB: "An electrician people can check.",
      lead: "Karl works in homes, rented property, offices and workshops, and installs solar panels, batteries and EV chargers. His photos and reviews were on Facebook. The website had to show his registrations up front, explain the bigger jobs clearly and keep a free quote one tap away.",
    },
    built: [
      {
        title: "Every service behind a switch",
        detail: "Ten services, from installs and repairs to commercial work: switch on a circuit and the work appears.",
      },
      { title: "Before and after, at the press of a switch", detail: "Five rooms from real jobs, before and after." },
      {
        title: "Solar and battery storage, explained",
        detail: "A page of its own, with daytime and evening side by side, so customers see where the power goes.",
      },
      {
        title: "A kitchen rewire, written up",
        detail: "A new mains board, hidden sockets for the appliances, downlights and under-counter lighting in a shaker kitchen.",
      },
      { title: "Projects and areas", detail: "Recent work from EV chargers to garden rooms, and the towns he covers, each on a page of its own." },
      {
        title: "Registrations up front",
        detail: "NAPIT registered, City & Guilds and 18th Edition qualified and fully insured, on the first screen.",
      },
      { title: "Launched on his domain", detail: "fevelectrical.co.uk, with SSL, a sitemap and structured data for search." },
    ],
    pagesLead: "The bigger jobs have pages of their own.",
    pages: [
      {
        key: "solar",
        path: "/solar-battery.html",
        shot: { src: "/site/cases/fev-solar.webp", width: 1500, height: 938, alt: "The solar and battery storage page on fevelectrical.co.uk" },
        caption: "Solar PV and battery storage: how the system works, daytime and evening.",
      },
      {
        key: "kitchen",
        path: "/project-kitchen-rewire.html",
        shot: { src: "/site/cases/fev-kitchen.webp", width: 1500, height: 938, alt: "The kitchen rewire project page on fevelectrical.co.uk" },
        caption: "A full kitchen rewire with a new mains board, written up as a project.",
      },
    ],
  },
};

const tucks: UkCase = {
  slug: "tucks-joinery",
  domain: "tucksjoinery.co.uk",
  url: "https://www.tucksjoinery.co.uk",
  name: "Tucks Joinery",
  nameA: "Tucks Joinery.",
  nameB: "Lairg, Sutherland.",
  label: "Client work, Highlands",
  summary:
    "A joinery and construction company in Lairg, working across Sutherland and the Highlands. A bold, plain website: new builds, extensions and roofs in their own photos, and each project on a page of its own.",
  desktop: {
    src: "/site/cases/tucks-top.webp",
    width: 1680,
    height: 1050,
    alt: "tucksjoinery.co.uk on a computer: all aspects of joinery and construction",
  },
  phone: { src: "/site/cases/tucks-top-m.webp", width: 600, height: 1298, alt: "tucksjoinery.co.uk on a phone" },
  page: {
    metaTitle: "Tucks Joinery: a website for a joinery firm in Sutherland",
    metaDescription:
      "How Tucks Joinery Ltd in Lairg got a website: new builds, extensions and renovations, four project pages from roof structures to a house re-clad in timber, a gallery and a quote form that takes photos, live on tucksjoinery.co.uk.",
    titleA: "Tucks Joinery.",
    titleB: "A\u00a0website for joiners in the Highlands.",
    lead: "Tucks Joinery Ltd builds new homes, extensions and roofs, and does all aspects of joinery across Sutherland and the Highlands. A bold, plain website in their own words, with the work shown in their own photos.",
    heroCaption: "The home page: a roof structure going up, with the quote and the phone on the first screen.",
    facts: [
      { k: "Client", v: "Tucks Joinery Ltd" },
      { k: "Business", v: "New builds, extensions, renovations and joinery" },
      { k: "Area", v: "Lairg, Sutherland and the Highlands" },
      { k: "Website", v: "tucksjoinery.co.uk", href: "https://www.tucksjoinery.co.uk" },
    ],
    brief: {
      titleA: "The brief.",
      titleB: "A Highland firm, shown properly.",
      lead: "Tucks Joinery takes on new builds, home extensions, renovations and joinery inside and out. Their work and their customers' recommendations were on Facebook. The website had to say what they do in their own words, show the projects and make a quote easy to ask for from a phone.",
    },
    built: [
      {
        title: "The services, in their own words",
        detail: "New builds, home extensions, renovations and refurbishments, property improvements, and internal and external joinery.",
      },
      {
        title: "Four project pages",
        detail: "A house re-clad in timber, a roof structure in Kinlochbervie, a coach house re\u2060-roof and a reception fit-out for Highland Tyre Services.",
      },
      { title: "A gallery", detail: "From roof structure to finishing joinery, in their own photos." },
      { title: "A customer's words", detail: "A Facebook recommendation, word for word." },
      { title: "A quote form with photos", detail: "Name, postcode, the job and photos, with WhatsApp and the phone beside it." },
      { title: "Launched on their domain", detail: "tucksjoinery.co.uk, with SSL, a sitemap and structured data for search." },
    ],
    pagesLead: "Every project has its own page, and the gallery holds the rest.",
    pages: [
      {
        key: "re-clad",
        path: "/house-re-clad",
        shot: { src: "/site/cases/tucks-re-clad.webp", width: 1500, height: 938, alt: "The house re-clad project page on tucksjoinery.co.uk" },
        caption: "A house re-clad in timber: the old shingles off, vertical boards on and new windows in.",
      },
      {
        key: "gallery",
        path: "/gallery",
        shot: { src: "/site/cases/tucks-gallery.webp", width: 1500, height: 938, alt: "The gallery on tucksjoinery.co.uk" },
        caption: "The gallery: from roof structure to finishing joinery.",
      },
    ],
  },
};

/** The six UK cases, in the order /work shows them. */
export const moreCasesEn: readonly UkCase[] = [iw, penman, jr, gracewood, fev, tucks];

/* ── The US site ─────────────────────────────────────────── */

/** American spelling for the words these cases use. Applied to the words
 *  around the client, never to a proper name, an address or a path. */
const US_WORDS: ReadonlyArray<[RegExp, string]> = [
  [/\bA quote form\b/g, "An estimate form"],
  [/\ba quote form\b/g, "an estimate form"],
  [/\bthe quote\b/g, "the estimate request"],
  [/\ba quote\b/g, "an estimate"],
  [/\bfree quote\b/g, "free estimate"],
  [/\bpostcode\b/g, "postal code"],
  [/\bmetres\b/g, "meters"],
  [/\btwo-storey\b/g, "two-story"],
  [/\bring\b/g, "call"],
];

function us(text: string): string {
  return US_WORDS.reduce((t, [re, to]) => t.replace(re, to), text);
}

function toUs(k: UkCase, place: Place): UkCase {
  const p = k.page;
  return {
    ...k,
    nameB: place.nameB,
    label: place.label,
    summary: us(k.summary),
    page: {
      ...p,
      metaTitle: place.metaTitle,
      metaDescription: us(p.metaDescription),
      titleB: place.titleB,
      lead: us(p.lead),
      heroCaption: us(p.heroCaption),
      facts: p.facts.map((f) => (f.k === "Area" ? { ...f, v: place.area } : f)),
      brief: { ...p.brief, titleB: us(p.brief.titleB), lead: us(p.brief.lead) },
      built: p.built.map((b) => ({ title: us(b.title), detail: us(b.detail) })),
      pagesLead: us(p.pagesLead),
      pages: p.pages.map((pg) => ({ ...pg, caption: us(pg.caption) })),
    },
  };
}

export const moreCasesUs: readonly UkCase[] = [
  toUs(iw, {
    nameB: "Hoddesdon, Hertfordshire, England.",
    label: "Client work, Hertfordshire, England",
    titleB: "A\u00a0website for an extension builder in Hertfordshire, England.",
    area: "Hoddesdon, Cheshunt and Hertfordshire, England",
    metaTitle: "IW Brickwork: a website for an extension builder in Hertfordshire, England",
  }),
  toUs(penman, {
    nameB: "Glenrothes, Fife, Scotland.",
    label: "Client work, Fife, Scotland",
    titleB: "A\u00a0website for drainage specialists in Fife, Scotland.",
    area: "Fife, Tayside and Edinburgh, Scotland",
    metaTitle: "Penman Plumbing & Drainage: a website for a drainage company in Fife, Scotland",
  }),
  toUs(jr, {
    nameB: "Woking, Surrey and Hampshire, England.",
    label: "Client work, Surrey, England",
    titleB: "A\u00a0website for a builder in Surrey and Hampshire, England.",
    area: "Woking, Surrey and Hampshire, England",
    metaTitle: "JR Building & Maintenance: a website for a builder in Surrey and Hampshire, England",
  }),
  toUs(gracewood, {
    nameB: "Cardiff and South Wales.",
    label: "Client work, Cardiff, Wales",
    titleB: "A\u00a0website for a carpenter in Cardiff, Wales.",
    area: "Cardiff and South Wales",
    metaTitle: "Gracewood Carpentry: a website for a carpenter in Cardiff, Wales",
  }),
  toUs(fev, {
    nameB: "Leeds, Wakefield and West Yorkshire, England.",
    label: "Client work, West Yorkshire, England",
    titleB: "A\u00a0website for an electrician in West Yorkshire, England.",
    area: "Leeds, Wakefield and West Yorkshire, England",
    metaTitle: "FEV Electrical: a website for an electrician in Leeds and Wakefield, England",
  }),
  toUs(tucks, {
    nameB: "Lairg, Sutherland, Scotland.",
    label: "Client work, Highlands, Scotland",
    titleB: "A\u00a0website for joiners in the Scottish Highlands.",
    area: "Lairg, Sutherland and the Highlands, Scotland",
    metaTitle: "Tucks Joinery: a website for a joinery company in Sutherland, Scotland",
  }),
];

/* ── The Lithuanian site ─────────────────────────────────── */

export const tsp: UkCase = {
  slug: "tsp-statyba",
  domain: "tspstatyba.lt",
  url: "https://www.tspstatyba.lt",
  name: "TSP Statyba",
  nameA: "TSP Statyba.",
  nameB: "Statyba ir apdaila Šiauliuose.",
  label: "Kliento darbas, Šiauliai",
  summary:
    "Šiaulių statybos įmonė: vidaus apdaila, šiltinimas, klinkerio fasadai ir NT vystymas. Tamsi, solidi svetainė su jų pačių objektų nuotraukomis, kiekviena paslauga savo puslapyje, o naujausi įrašai iš Facebook rodomi pačioje svetainėje.",
  facts: [
    { a: "Keturi paslaugų puslapiai.", b: "Kiekviena paslauga savo adresu." },
    { a: "Darbų eiga penkiais žingsniais.", b: "Nuo užklausos iki perdavimo." },
    { a: "Naujienos iš Facebook.", b: "Naujausi įrašai pačioje svetainėje." },
    { a: "Užklausa su nuotraukomis.", b: "Objekto nuotraukas galima pridėti." },
  ],
  desktop: {
    src: "/site/cases/tsp-top.webp",
    width: 1680,
    height: 1050,
    alt: "tspstatyba.lt kompiuteryje: statybos ir apdailos darbai Šiauliuose",
  },
  phone: { src: "/site/cases/tsp-top-m.webp", width: 600, height: 1298, alt: "tspstatyba.lt telefone" },
  page: {
    metaTitle: "TSP Statyba: svetainė statybos įmonei Šiauliuose",
    metaDescription:
      "Kaip TSP Statyba Šiauliuose gavo svetainę: objektų nuotraukos, keturi paslaugų puslapiai, darbų eiga, atsiliepimai ir naujienos iš Facebook, užklausos forma su nuotraukomis. Svetainė veikia tspstatyba.lt.",
    titleA: "TSP Statyba.",
    titleB: "Svetainė statybos įmonei Šiauliuose.",
    lead: "MB „TSP Statyba“ atlieka vidaus apdailą, šiltinimą, klinkerio klijavimą ir vysto nekilnojamąjį turtą Šiauliuose ir regione. Svetainė su jų pačių objektų nuotraukomis, aiškiai aprašytomis paslaugomis ir užklausa, kurią patogu išsiųsti telefonu.",
    heroCaption: "Pradinis puslapis: klinkerio fasadas vakare, o pasiūlymo mygtukas jau pirmame ekrane.",
    facts: [
      { k: "Klientas", v: "MB „TSP Statyba“" },
      { k: "Veikla", v: "Vidaus apdaila, šiltinimas, klinkeris ir NT" },
      { k: "Vieta", v: "Šiauliai ir regionas" },
      { k: "Svetainė", v: "tspstatyba.lt", href: "https://www.tspstatyba.lt" },
    ],
    brief: {
      titleA: "Užduotis.",
      titleB: "Objektai, kurie internete turi atrodyti taip pat gerai.",
      lead: "TSP Statyba objektų nuotraukas ir darbų eigą skelbė Facebook, ten buvo ir klientų atsiliepimai. Svetainė turėjo parodyti užbaigtus objektus, aiškiai papasakoti apie paslaugas ir leisti greitai paprašyti pasiūlymo.",
    },
    built: [
      {
        title: "Objektai jų pačių nuotraukose",
        detail: "Šiltinimas ir dekoratyvinis tinkavimas, vidaus apdaila iki rakto, klinkerio fasadai ir NT statyba, kiekvienas su savo aprašymu.",
      },
      {
        title: "Keturi paslaugų puslapiai",
        detail: "Vidaus apdaila, fasadai ir klinkeris, šiltinimas, renovacija ir statyba: kiekviena paslauga savo adresu.",
      },
      { title: "Kaip dirbame", detail: "Penki žingsniai: užklausa, apžiūra objekte, sąmata, darbai ir perdavimas." },
      { title: "Atsiliepimai žodis žodin", detail: "Klientų atsiliepimai iš Facebook, su vardais." },
      { title: "Naujienos iš Facebook", detail: "Naujausi įmonės įrašai rodomi pačioje svetainėje." },
      { title: "Užklausa su nuotraukomis", detail: "Vardas, kontaktas, darbo tipas ir objekto nuotraukos vienoje formoje." },
      { title: "Paleista kliento domene", detail: "tspstatyba.lt su SSL, svetainės žemėlapiu ir struktūriniais duomenimis paieškai." },
    ],
    pagesLead: "Kiekviena paslauga turi savo puslapį, kad ją būtų galima rasti atskirai.",
    pages: [
      {
        key: "klinkeris",
        path: "/paslaugos/fasadai-ir-klinkeris/",
        shot: { src: "/site/cases/tsp-klinkeris.webp", width: 1500, height: 938, alt: "Fasadų ir klinkerio puslapis tspstatyba.lt" },
        caption: "Fasadai ir klinkeris: klinkerio klijavimas, siūlės ir fasado apdaila.",
      },
      {
        key: "apdaila",
        path: "/paslaugos/vidaus-apdaila/",
        shot: { src: "/site/cases/tsp-apdaila.webp", width: 1500, height: 938, alt: "Vidaus apdailos puslapis tspstatyba.lt" },
        caption: "Vidaus apdaila: nuo pilkų sienų iki paruošto gyventi namo.",
      },
    ],
  },
};

export const ltCases: readonly UkCase[] = [tsp];
