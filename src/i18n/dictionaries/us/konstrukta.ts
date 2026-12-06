import type { KonstruktaCopy } from "@/i18n/dictionaries/lt/konstrukta";

/* ─────────────────────────────────────────────────────────────
   Konstrukta demo, American English. Same shape as lt/konstrukta.ts
   (TypeScript enforces it). American spelling, the same short and plain
   voice, no em dashes.

   The US page speaks to American contractors, so the same fictional firm
   is a general contractor in Denver working across the Denver metro area:
   Colorado places and project names, permit and building code terms,
   prices in dollars. The calculator's rates in dollars per sq ft live in
   Estimator.tsx next to the euro ones. The phone number is in the
   reserved 555-0100 to 555-0199 range, so it can never ring a real line.
   Floor areas are in square feet, as US estimates give them.
   ───────────────────────────────────────────────────────────── */

export const konstruktaUs: KonstruktaCopy = {
  meta: {
    title: "Konstrukta: general contractor in Denver",
    description:
      "Demo website: a general contractor in Denver with a working estimate calculator. The company is fictional, the website is real.",
  },

  objectTypes: {
    namas: "House",
    butas: "Condo",
    komercija: "Commercial building",
    kita: "Other",
  },

  nav: {
    label: "Main navigation",
    links: {
      paslaugos: "Services",
      objektai: "Projects",
      eiga: "Process",
      samata: "Estimate",
      kontaktai: "Contact",
    },
    ctaShort: "Estimate",
    ctaLong: "Get an estimate",
    menu: "Menu",
  },

  photos: {
    flank: "Wood roof trusses seen from below against a blue sky",
    phases: "A builder tying a reinforcement mesh before the concrete pour",
    svcFrame: "A wood house frame with scaffolding against a blue sky",
    svcMasonry: "A bricklayer laying a block on mortar",
    svcFacade: "A renewed brick façade and roof edge against the sky",
    svcInterior: "A bright finished living room with oak floors",
  },

  flank: {
    left: "Timber",
    right: "Masonry",
  },

  hero: {
    alt: "A finished two-story house with wood siding and large windows under a blue sky",
    eyebrow: "General contractor · Denver",
    title: ["We build", "what lasts."],
    lead: "Wood-frame and masonry builds, renovation, interior finishing. One contractor, one schedule, from excavation to the certificate of occupancy.",
    primary: "Get an estimate",
    secondary: "See our projects",
    /* "Denver", not "Denver metro": the longer name breaks onto
       two lines in the phone hero at 360px. The service area is spelled
       out in the company facts and the contact lead. */
    facts: ["Since 2009", "Denver", "40 projects", "Team of 12"],
  },

  company: {
    label: "Company",
    title: "One team, one point of responsibility.",
    lead: "Konstrukta has been building in Denver since 2009. We take on each project as the general contractor: we draw up the schedule, hire the subcontractors and answer for it ourselves if anything goes off track. The client has one number to call and one person who knows the whole project.",
    facts: [
      ["Founded", "2009"],
      ["Legal form", "LLC"],
      ["Activity", "General contracting"],
      ["Service area", "Denver metro area"],
      ["Team", "12 permanent staff"],
      ["Projects since 2009", "40"],
      ["Workmanship warranty", "5 years"],
      ["Site visit", "Free"],
    ],
    alt: "An exposed concrete column and cantilevered slab against a pale sky",
    caption:
      "Unfinished in-situ concrete · we leave the surface exposed only when the formwork deserves it",
  },

  services: {
    label: "What we build",
    title: "Four areas, not a ‘we can do that too’ among them.",
    lead: "We only take on work that our own crew or a tried and tested subcontractor can do. A shorter list means fewer surprises in the schedule.",
    alt: "A wood house frame with scaffolding on a building site",
    caption: "Frame · Evergreen · 11 working days to a weathertight shell",
    items: [
      {
        no: "01",
        title: "Wood-frame construction",
        body: "The wood frame is cut to the shop drawing and assembled on site. A weathertight shell 3-5 weeks after the foundation.",
        specs: ["Kiln-dried lumber", "16 in. on center", "R-40 walls"],
      },
      {
        no: "02",
        title: "Masonry construction",
        body: "Brick and block walls with concrete floors. Heavier and slower, but built to last a century.",
        specs: ["Brick and block", "Insulated cavity", "Energy Star"],
      },
      {
        no: "03",
        title: "Renovation and façades",
        body: "Insulating older houses, stucco and rainscreen façades, re-roofing. We start with a thermal image, not a catalog.",
        specs: ["Stucco system", "Rainscreen cladding", "Thermal imaging survey"],
      },
      {
        no: "04",
        title: "Interior finishing",
        body: "Electrical, plumbing, ventilation, drywall, flooring, painting. The same team that built the walls, so there is no one else to blame.",
        specs: ["Building services", "Finishing works", "Project handover"],
      },
    ],
  },

  projects: {
    label: "Projects",
    title: "Four projects out of forty.",
    lead: "Each entry shows what actually matters: area, year, duration and the one technical factor that shaped the solution.",
    items: {
      ringaudai: {
        title: "Single-family house, Evergreen",
        body: "A wood-frame house with a half-sunken terrace. The lot has an 8 ft fall, so the foundation was stepped and no soil had to be hauled off site.",
        alt: "A single-family house with dark wood siding and a pitched roof",
        specs: [
          ["Area", "2,000 sq ft"],
          ["Year", "2024"],
          ["Type", "Turnkey wood-frame build"],
          ["Duration", "7 months"],
          ["Status", "Completed"],
        ],
      },
      domeikava: {
        title: "House with full-height glazing, Golden",
        body: "A masonry house with a south wall that is almost entirely glass. The floor slab is cast in situ, as nothing else would have carried the 16 ft span over the living room.",
        alt: "A modern brick house with large windows and a lawn",
        specs: [
          ["Area", "2,300 sq ft"],
          ["Year", "2023"],
          ["Type", "Masonry build"],
          ["Duration", "11 months"],
          ["Status", "Completed"],
        ],
      },
      aleksotas: {
        title: "Office building, RiNo, Denver",
        body: "A three-story commercial building for small businesses. The façade is exposed concrete, so the formwork was bought new rather than rented.",
        alt: "An office building: exposed concrete and a pale façade with wood shutters",
        specs: [
          ["Area", "6,900 sq ft"],
          ["Year", "2025"],
          ["Type", "Commercial build"],
          ["Duration", "14 months"],
          ["Status", "Completed"],
        ],
      },
      garliava: {
        title: "Cast-in-place floor slabs, Aurora",
        body: "Structural work on another contractor's site. Poured in three stages, each in a single day, so there are no cold joints.",
        alt: "A cast-in-place concrete frame with floor slabs, photographed from below",
        specs: [
          ["Area", "13,300 sq ft of slabs"],
          ["Year", "2025"],
          ["Type", "Structural work"],
          ["Duration", "5 months"],
          ["Status", "In progress"],
        ],
      },
    },
  },

  phases: {
    alt: "A building site from above: reinforcement laid out before the concrete pour",
    label: "How we work",
    title: "Five stages with dates, not promises.",
    lead: "Durations are for a typical 1,900-2,400 sq ft project. The contract sets out the actual dates for your project, and each stage ends with a signed acceptance.",
    items: [
      {
        no: "01",
        title: "Site visit and estimate",
        body: "We visit the site, take measurements and ask openly about the budget. Then we come back with an estimate that shows every line, not a single total at the bottom.",
        time: "1-2 weeks",
      },
      {
        no: "02",
        title: "Design and approvals",
        body: "Drawings, building permits, code review, utility connections. We handle the paperwork; all the client has to do is sign.",
        time: "4-8 weeks",
      },
      {
        no: "03",
        title: "Foundation and structure",
        body: "Excavation, foundation, walls, floor slabs. From this stage on there is work on site every day, and every Friday you get photos and a weekly report.",
        time: "6-12 weeks",
      },
      {
        no: "04",
        title: "Roof, façade, building systems",
        body: "The shell is made weathertight, then come the electrical, plumbing and ventilation. The building is ready for finishing before the first hard freeze. That is what the schedule is for.",
        time: "8-14 weeks",
      },
      {
        no: "05",
        title: "Finishing and handover",
        body: "Interior finishing, tidied grounds, the certificate of occupancy, the keys and a folder with the documentation for every material used.",
        time: "6-10 weeks",
      },
    ],
  },

  estimator: {
    label: "Estimate calculator",
    title: "Check the ballpark before you call.",
    lead: "Enter the area and tick the work packages: the range updates straight away. These are the same rates we start from when we price a real estimate.",
    typeLegend: "Property type",
    areaLabel: "Area, sq ft",
    areaSlider: "Floor area in square feet",
    worksLegend: "Scope of works",
    works: {
      pamatai: {
        label: "Foundations",
        note: "Excavation, footings, waterproofing",
      },
      karkasas: {
        label: "Frame and walls",
        note: "Structure, floor slabs",
      },
      stogas: {
        label: "Roof",
        note: "Trusses, roofing, gutters",
      },
      fasadas: {
        label: "Façade",
        note: "Insulation, siding, windows",
      },
      apdaila: {
        label: "Interior finishing",
        note: "From drywall to flooring",
      },
      inzinerija: {
        label: "Building systems",
        note: "Electrical, plumbing, ventilation",
      },
    },
    finishLevel: "Finish level",
    finishes: {
      standartine: "Standard",
      aukstesne: "Enhanced",
      premium: "Premium",
    },
    finishHint:
      "The level only changes the rates for interior finishing and building systems. The structure costs the same either way.",
    resultTitle: "Preliminary estimate",
    from: "from",
    to: "to",
    emptyTotal: "$ -",
    emptyPrompt: "Tick at least one work package.",
    groups: (n) => (n === 1 ? "1 work package" : `${n} work packages`),
    breakdown: "Breakdown",
    breakdownUnit: "Your project, $/sq ft",
    breakdownEmpty:
      "No work package is ticked, so the estimate has no lines yet. Tick one on the left and the range appears straight away.",
    finishNone: "-",
    finishNotIncluded: "Not included",
    disclaimer:
      "Rates cover labor and materials, before sales tax where it applies. The exact price comes after a site visit and a look at the plans. The figure does not include landscaping, furniture or design fees.",
    cta: "Get an exact estimate",
    ctaDisabledNote: "Tick a work package to continue",
    ctaNote: "Details carry over to the inquiry form",
    /** "262,800" → "$262,800"; "262,800-401,400" → "$262,800-401,400". */
    price: (amount) => `$${amount}`,
    /** "22-32" → "$22-32/sq ft". */
    pricePerM2: (amount) => `$${amount}/sq ft`,
    message: (d) =>
      [
        `Property type: ${d.type}`,
        `Area: ${d.area} sq ft`,
        `Scope of works: ${d.works.join(", ")}`,
        `Finish level: ${d.finish}`,
        `Preliminary estimate: ${d.total} (${d.perM2})`,
        "",
        "I would like an exact estimate after a site visit.",
      ].join("\n"),
  },

  craft: {
    label: "Craft",
    title: "Quality shows where nobody is looking.",
    lead: "Four details from ordinary working days. Nothing staged for the camera, just what a tidy site looks like.",
    prev: "Previous detail",
    next: "Next detail",
    shots: {
      cut: {
        alt: "Cutting concrete with a diamond blade, dust rising",
        caption:
          "Openings are cut with a diamond blade. No hammering, so no cracks are left around the cut.",
      },
      worker: {
        alt: "A builder working on a wood frame structure",
        caption:
          "The frame is assembled to the shop drawing. Every joint has its own number and its own bolt.",
      },
      truss: {
        alt: "Roof trusses seen from inside",
        caption:
          "Trusses at 24 in. on center, kiln-dried lumber, treated with preservative while still in the yard.",
      },
      scaffold: {
        alt: "Scaffolding against a building façade at dusk",
        caption:
          "Scaffolding goes up with safety netting, and the site is tidied up at the end of every stage.",
      },
    },
  },

  contact: {
    label: "Contact",
    title: "We start with a site visit, not a contract.",
    lead: "We visit lots and buildings across the Denver metro area, free of charge. After the visit you get an itemized estimate and a realistic schedule.",
    tag: "Sample contact details",
    details: [
      ["Phone", "(303) 555-0142"],
      ["Email", "info@konstrukta.demo"],
      ["License number", "000000"],
      ["EIN", "00-0000000"],
    ],
    hoursTitle: "Working hours",
    hours: [
      ["Mon-Thu", "8am-5pm"],
      ["Fri", "8am-3pm"],
      ["Sat-Sun", "Closed"],
    ],
    note: "Calls are answered by the site manager, not a receptionist. If you can't get through, it means we're up on a roof. Send us a message and we'll call you back the same day.",
  },

  form: {
    title: "Site visit request",
    replyTime: "Reply within 1 working day",
    prefilled: "Details copied from the calculator",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    phoneLabel: "Phone",
    typeLabel: "Property type",
    areaLabel: "Area, sq ft",
    messageLabel: "Your project",
    messagePlaceholder:
      "Lot, timeline, what you already have (plans, permits, an estimate)…",
    submit: "Send inquiry",
    demoNote: "Demo form: nothing is sent anywhere.",
    sentEyebrow: "Inquiry prepared",
    sentTitle: "The form works, but nothing was sent.",
    sentBody:
      "This is a demo website, so the inquiry went nowhere and nobody will call. On a real website it would already be in your inbox, with every setting from the calculator.",
    back: "Back to the form",
  },

  footer: {
    backToTop: "Back to top",
    contacts: "Sample contact details · (303) 555-0142 · info@konstrukta.demo",
  },
};
