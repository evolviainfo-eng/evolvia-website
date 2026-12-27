import type { Locale } from "@/i18n/config";
import { ltCases, moreCasesEn, tsp } from "./more-cases";
import { ukCases, ukCasesFor, HOME_CASES, type CaseSlug, type Shot, type UkCase } from "./uk-cases";

/* Every client on every site: the two in Lithuania and the eight in the UK.
   The home page shows the ones its lead band does not (sections/Clients.tsx),
   /darbai shows them larger (pages/Work.tsx, MoreClients).

   A tile links to the case page where the site has one (/darbai/<slug>) and
   otherwise straight to the client's live website. There are no Lithuanian
   pages about the UK clients and no English ones about the Lithuanian two.

   Facts only, the same ones as copy/uk-cases.ts, more-cases.ts and
   minerda*.ts, said in the site's own language. Nothing is added here. */

type Pair = { desktop: Shot; phone: Shot };

const MINERDA: Pair & { name: string; domain: string; url: string } = {
  name: "Minerda",
  domain: "minerda.lt",
  url: "https://minerda.lt",
  desktop: { src: "/site/minerda-top.webp", width: 1680, height: 1050, alt: "" },
  phone: { src: "/site/minerda-top-m.webp", width: 600, height: 1300, alt: "" },
};

type Key = CaseSlug | "minerda";

/** Trade and place, one short line per client. */
const LINES: Record<Locale, Partial<Record<Key, string>>> = {
  lt: {
    "tsp-statyba": "Statyba ir apdaila, Šiauliai",
    "gilt-edged-bathrooms": "Vonios kambariai, Eseksas, Anglija",
    "af-building-solutions": "Mūrininkas, Ročdeilas, Anglija",
    "iw-brickwork": "Namų priestatai, Hartfordšyras, Anglija",
    "penman-plumbing-drainage": "Nuotekos ir santechnika, Faifas, Škotija",
    "jr-building-maintenance": "Statyba ir renovacija, Saris, Anglija",
    "gracewood-carpentry": "Stalius, Kardifas, Velsas",
    "fev-electrical": "Elektrikas, Lidsas, Anglija",
    "tucks-joinery": "Stalystė ir statyba, Škotija",
  },
  en: {
    "iw-brickwork": "Home extensions, Hertfordshire",
    "penman-plumbing-drainage": "Drainage and plumbing, Fife",
    "jr-building-maintenance": "Extensions and renovations, Surrey",
    "gracewood-carpentry": "Fitted furniture and kitchens, Cardiff",
    "fev-electrical": "Electrician, West Yorkshire",
    "tucks-joinery": "Joinery and construction, Highlands",
    minerda: "Dent repair, Kaunas, Lithuania",
    "tsp-statyba": "Building and finishing, Šiauliai, Lithuania",
  },
  us: {
    "iw-brickwork": "Home extensions, Hertfordshire, England",
    "penman-plumbing-drainage": "Drainage and plumbing, Fife, Scotland",
    "jr-building-maintenance": "Extensions and renovations, Surrey, England",
    "gracewood-carpentry": "Fitted furniture and kitchens, Cardiff, Wales",
    "fev-electrical": "Electrician, West Yorkshire, England",
    "tucks-joinery": "Joinery and construction, Highlands, Scotland",
    minerda: "Dent repair, Kaunas, Lithuania",
    "tsp-statyba": "Building and finishing, Šiauliai, Lithuania",
  },
};

/** How far down the phone screenshot its 4:5 crop starts (object-position,
 *  y). From the top, except where that would cut a headline in half. */
const PHONE_CROP: Partial<Record<Key, string>> = {
  "gilt-edged-bathrooms": "46%",
  "jr-building-maintenance": "45%",
  "tucks-joinery": "31%",
};

export type ClientTile = Pair & {
  key: Key;
  name: string;
  line: string;
  url: string;
  /** Language-neutral path of the case page, where this site has one. */
  casePath?: string;
  crop?: string;
};

function lineOf(key: Key, locale: Locale): string {
  const line = LINES[locale][key];
  if (!line) throw new Error(`No ${locale} line for client ${key}`);
  return line;
}

function tile(k: Pair & { name: string; url: string }, key: Key, locale: Locale, casePath?: string): ClientTile {
  return { key, name: k.name, line: lineOf(key, locale), url: k.url, casePath, crop: PHONE_CROP[key], desktop: k.desktop, phone: k.phone };
}

/** The clients under the lead band of the home page, in order. */
export function clientTiles(locale: Locale): readonly ClientTile[] {
  if (locale === "lt")
    return [
      ...ltCases.map((k) => tile(k, k.slug, locale, `/darbai/${k.slug}`)),
      ...[...ukCases, ...moreCasesEn].map((k) => tile(k, k.slug, locale)),
    ];
  return [
    ...ukCasesFor(locale)
      .slice(HOME_CASES)
      .map((k) => tile(k, k.slug, locale, `/darbai/${k.slug}`)),
    tile(MINERDA, "minerda", locale),
    tile(tsp, "tsp-statyba", locale),
  ];
}

/** The heading over that grid. */
export const clientsCopy: Record<Locale, { titleA: string; titleB: string; lead: string; newWindow: string }> = {
  lt: {
    titleA: "Klientų svetainės",
    titleB: "Lietuvoje ir\u00a0Britanijoje.",
    lead: "Tikros įmonės, kiekvienos svetainė veikia jos pačios domene. Paspauskite ir apžiūrėkite.",
    newWindow: "(atsidaro naujame lange)",
  },
  en: {
    titleA: "More client websites",
    titleB: "in the UK and\u00a0Lithuania.",
    lead: "Real companies, each with a website live on its own domain. Open any of them and look around.",
    newWindow: "(opens in a new window)",
  },
  us: {
    titleA: "More client websites",
    titleB: "in the UK and\u00a0Lithuania.",
    lead: "Real companies, each with a website live on its own domain. Open any of them and look around.",
    newWindow: "(opens in a new window)",
  },
};

/* ── /darbai: the clients after the full bands ───────────── */

export type WorkTile = Pair & {
  key: Key;
  name: string;
  /** Trade and place, the home grid's short line (llms.txt). */
  line: string;
  domain: string;
  url: string;
  casePath?: string;
  label: string;
  nameA: string;
  nameB: string;
  summary: string;
};

type Words = Pick<WorkTile, "label" | "nameB" | "summary">;

/** The UK clients in Lithuanian. */
const UK_IN_LT: Partial<Record<CaseSlug, Words>> = {
  "gilt-edged-bathrooms": {
    label: "Kliento darbas, Eseksas",
    nameB: "Vonios kambariai Esekse.",
    summary:
      "Įmonė iš Billericay projektuoja, tiekia ir įrengia vonios kambarius. Tamsi svetainė su auksiniais akcentais: kiekvienas baigtas projektas turi savo puslapį, o vaizdai prieš ir po sudėti iš jų pačių nuotraukų.",
  },
  "af-building-solutions": {
    label: "Kliento darbas, Ročdeilas",
    nameB: "Mūrininkas prie Ročdeilo.",
    summary:
      "Andy Foster yra kvalifikuotas mūrininkas, plytas mūrijantis pats. Šviesi, paprasta svetainė: baigti darbai per visą ekraną, vaizdai prieš ir po iš jo telefono ir atskiras puslapis kiekvienam naujausiam darbui.",
  },
  "iw-brickwork": {
    label: "Kliento darbas, Hartfordšyras",
    nameB: "Namų priestatai Hartfordšyre.",
    summary:
      "Ian Warren pagal amatą yra mūrininkas, o jo komanda pastato visą priestatą. Svetainė parodo vieną priestatą nuo pamatų tranšėjos iki virtuvės, o kiekvienas baigtas projektas turi savo puslapį.",
  },
  "penman-plumbing-drainage": {
    label: "Kliento darbas, Faifas",
    nameB: "Nuotekos ir santechnika Škotijoje.",
    summary:
      "Jamie Penman nuotekų įmonė iš Glenrothes, turinti savo aukšto slėgio plovimo įrangą ir vamzdžių kamerą. Svetainėje matyti, ką kamera rodo vamzdyje, kiekviena paslauga turi savo puslapį, o darbai aprašyti taip, kaip juos skelbė pats Jamie.",
  },
  "jr-building-maintenance": {
    label: "Kliento darbas, Saris",
    nameB: "Statyba ir renovacija Saryje.",
    summary:
      "Statybos įmonė iš Woking, kuri namą sutvarko nuo pamatų iki baigto vonios kambario. Svetainės pagrindas yra statybos dienoraštis: vienas namas Guildford mieste, savaitė po savaitės, jų pačių žodžiais iš Facebook.",
  },
  "gracewood-carpentry": {
    label: "Kliento darbas, Kardifas",
    nameB: "Stalius Kardife.",
    summary:
      "Rich Williams gamina ir įrengia nišų baldus, sieneles televizoriui, spintas ir virtuves. Šilta, rami svetainė, kurioje kiekvienas baigtas kambarys turi savo nuotraukas ir sakinį, kaip jis padarytas.",
  },
  "fev-electrical": {
    label: "Kliento darbas, Vakarų Jorkšyras",
    nameB: "Elektrikas Lidse ir aplink.",
    summary:
      "Karl yra NAPIT registruotas elektrikas iš Morley. Tamsi, tiksli svetainė: kiekviena paslauga įjungiama jungikliu, nuotraukos prieš ir po nušvinta, o saulės elektrinės su baterijomis turi atskirą puslapį.",
  },
  "tucks-joinery": {
    label: "Kliento darbas, Škotija",
    nameB: "Stalystė ir statyba Škotijoje.",
    summary:
      "Stalių ir statybos įmonė iš Lairg, dirbanti Škotijos šiaurėje. Drąsi, paprasta svetainė: nauji namai, priestatai ir stogai jų pačių nuotraukose, o kiekvienas projektas turi savo puslapį.",
  },
};

/** The two Lithuanian clients in English. */
const LT_IN_EN: Record<"minerda" | "tsp-statyba", Words> = {
  minerda: {
    label: "Client work, Kaunas, Lithuania",
    nameB: "Paintless dent repair.",
    summary:
      "A dent repair studio that had no website. One built from scratch, with before and after comparisons from their real jobs, four articles and an FAQ page for search, running on the client's own server.",
  },
  "tsp-statyba": {
    label: "Client work, Šiauliai, Lithuania",
    nameB: "Building and finishing.",
    summary:
      "A building company in Šiauliai: interior finishing, insulation, clinker facades and property development. A dark, solid website with photos of their own projects, each service on a page of its own and their latest Facebook posts on the site itself.",
  },
};

const fromCase = (k: UkCase, locale: Locale, casePath?: string, words?: Words): WorkTile => ({
  key: k.slug,
  name: k.name,
  line: lineOf(k.slug, locale),
  domain: k.domain,
  url: k.url,
  casePath,
  label: k.label,
  nameA: k.nameA,
  nameB: k.nameB,
  summary: k.summary,
  /* The tile's picture is a hidden twin of the link beside it. */
  desktop: { ...k.desktop, alt: "" },
  phone: { ...k.phone, alt: "" },
  ...words,
});

/** The clients /darbai shows in the two-column grid, in order. */
export function workTiles(locale: Locale): readonly WorkTile[] {
  if (locale === "lt")
    return [...ukCases, ...moreCasesEn].map((k) => {
      const words = UK_IN_LT[k.slug];
      if (!words) throw new Error(`No Lithuanian words for client ${k.slug}`);
      return fromCase(k, locale, undefined, words);
    });
  return [
    ...ukCasesFor(locale)
      .slice(HOME_CASES)
      .map((k) => fromCase(k, locale, `/darbai/${k.slug}`)),
    { ...MINERDA, key: "minerda", line: lineOf("minerda", locale), nameA: "Minerda.", ...LT_IN_EN.minerda },
    fromCase(tsp, locale, undefined, LT_IN_EN["tsp-statyba"]),
  ];
}
