import { localeInfo, type Locale } from "@/i18n/config";
import { getSkalsaCopy } from "./copy";

/** Skalsa, katalogo duomenys.
 *
 *  Išgalvota dirbtuvė. Kainos, kvapai ir degimo trukmės yra pavyzdiniai ,
 *  bendri visiems komponentams, kad krepšelis ir katalogas visada sutaptų.
 *
 *  Čia gyvena tik tai, kas nuo kalbos nepriklauso: id, kainos, trukmės,
 *  svoriai ir nuotraukos. Pavadinimai, kvapų aprašai ir alt tekstai yra
 *  žodyne (i18n/dictionaries/{lt,en}/skalsa.ts) po tuo pačiu id, o
 *  getProducts(), getBundles() ir getCatalog() juos sujungia vienai kalbai.
 */

type ProductId = "p-1" | "p-2" | "p-3" | "p-4" | "p-5" | "p-6";
type BundleId = "b-1" | "b-2";

interface ProductData {
  id: ProductId;
  /** Degimo trukmė valandomis. */
  burn: number;
  /** Neto svoris gramais. */
  weight: number;
  price: number;
  img: string;
  w: number;
  h: number;
}

export interface Product extends ProductData {
  name: string;
  /** Trumpas kvapo aprašas, viena eilutė po pavadinimu. */
  scent: string;
  alt: string;
}

interface BundleData {
  id: BundleId;
  price: number;
}

export interface Bundle extends BundleData {
  name: string;
  lead: string;
  contains: string[];
  /** Papildoma eilutė po kaina (pvz. kiek kainuotų perkant atskirai). */
  note?: string;
  /** Rinkinio aprašas krepšelyje. */
  meta: string;
  alt: string;
}

export const PRODUCTS: ProductData[] = [
  {
    id: "p-1",
    burn: 45,
    weight: 220,
    price: 24,
    img: "/demo/skalsa/p-1.webp",
    w: 900,
    h: 900,
  },
  {
    id: "p-2",
    burn: 38,
    weight: 190,
    price: 21,
    img: "/demo/skalsa/p-2.webp",
    w: 900,
    h: 900,
  },
  {
    id: "p-3",
    burn: 45,
    weight: 220,
    price: 23,
    img: "/demo/skalsa/p-3.webp",
    w: 900,
    h: 900,
  },
  {
    id: "p-4",
    burn: 55,
    weight: 260,
    price: 29,
    img: "/demo/skalsa/p-4.webp",
    w: 900,
    h: 898,
  },
  {
    id: "p-5",
    burn: 30,
    weight: 160,
    price: 17,
    img: "/demo/skalsa/p-5.webp",
    w: 900,
    h: 900,
  },
  {
    id: "p-6",
    burn: 45,
    weight: 220,
    price: 25,
    img: "/demo/skalsa/p-6.webp",
    w: 900,
    h: 900,
  },
];

export const BUNDLES: BundleData[] = [
  { id: "b-1", price: 62 },
  { id: "b-2", price: 54 },
];

/** The candles in one language: numbers from here, words from the
 *  dictionary entry with the same id, the price in that page's currency. */
export function getProducts(locale: Locale): Product[] {
  const words = getSkalsaCopy(locale).products;
  return PRODUCTS.map((p) => ({
    ...p,
    price: priceOf(p.id, locale),
    ...words[p.id],
  }));
}

/** The bundles in one language, the same way. */
export function getBundles(locale: Locale): Bundle[] {
  const words = getSkalsaCopy(locale).bundles.items;
  return BUNDLES.map((b) => ({
    ...b,
    price: priceOf(b.id, locale),
    ...words[b.id],
  }));
}

/** Free-delivery threshold and the fee below it, in each page's currency:
 *  euros on the Lithuanian shop, pounds on the English (UK) one, dollars on the US one. The
 *  dictionaries repeat these figures in sentences, so change them together. */
export const SHIPPING: Record<Locale, { freeFrom: number; fee: number }> = {
  lt: { freeFrom: 40, fee: 3.5 },
  en: { freeFrom: 35, fee: 3.95 },
  us: { freeFrom: 50, fee: 5.95 },
};

export interface CartItemDef {
  price: number;
  img: string;
  w: number;
  h: number;
}

/** Vienas žodynas krepšeliui: ir žvakės, ir rinkiniai. Be žodžių, todėl
 *  ShopProvider kainas skaičiuoja nepriklausomai nuo kalbos; krepšelio
 *  stalčius žodžius prideda per getCatalog(). */
export const CATALOG: Record<string, CartItemDef> = {
  ...Object.fromEntries(
    PRODUCTS.map((p): [string, CartItemDef] => [
      p.id,
      {
        price: p.price,
        img: p.img,
        w: p.w,
        h: p.h,
      },
    ]),
  ),
  "b-1": {
    price: 62,
    img: "/demo/skalsa/flat.webp",
    w: 1300,
    h: 1242,
  },
  "b-2": {
    price: 54,
    img: "/demo/skalsa/flat.webp",
    w: 1300,
    h: 1242,
  },
};

/** The English page is the same workshop in Edinburgh, selling in pounds at
 *  prices set for a UK shop rather than converted from the euros above,
 *  which stay the Lithuanian page's. The trio's "£62.00 separately" in the
 *  English dictionary is p-1 + p-2 + p-3 here. */
const GBP: Record<ProductId | BundleId, number> = {
  "p-1": 22,
  "p-2": 19,
  "p-3": 21,
  "p-4": 26,
  "p-5": 15,
  "p-6": 22,
  "b-1": 56,
  "b-2": 48,
};

/** The US page is the same workshop in Portland, Maine, selling in dollars
 *  at prices set for a US shop. The trio's "$78.00 separately" in the US
 *  dictionary is p-1 + p-2 + p-3 here. */
const USD: Record<ProductId | BundleId, number> = {
  "p-1": 28,
  "p-2": 24,
  "p-3": 26,
  "p-4": 32,
  "p-5": 19,
  "p-6": 28,
  "b-1": 68,
  "b-2": 62,
};

/** An item's price on a page, in that page's currency. */
export function priceOf(id: string, locale: Locale): number {
  if (locale === "en") return GBP[id as ProductId | BundleId] ?? 0;
  if (locale === "us") return USD[id as ProductId | BundleId] ?? 0;
  return CATALOG[id]?.price ?? 0;
}

export interface CartItem extends CartItemDef {
  name: string;
  meta: string;
  alt: string;
}

/** The basket's catalogue in one language: CATALOG plus each item's name,
 *  its short description line and its image alt text. */
export function getCatalog(locale: Locale): Record<string, CartItem> {
  const t = getSkalsaCopy(locale);
  const items: Record<string, CartItem> = {};
  for (const p of getProducts(locale)) {
    items[p.id] = {
      ...CATALOG[p.id],
      price: p.price,
      name: p.name,
      meta: t.units.specs(p.burn, p.weight),
      alt: p.alt,
    };
  }
  for (const b of getBundles(locale)) {
    items[b.id] = {
      ...CATALOG[b.id],
      price: b.price,
      name: b.name,
      meta: b.meta,
      alt: b.alt,
    };
  }
  return items;
}

/** An amount in the page's currency: 24 → „24,00 €“ (lt), "£24.00" (en), "$24.00" (us).
 *
 *  The Lithuanian format is kept exactly as it always was (no thousands
 *  separator). The English page is a UK shop and leads with the pound
 *  sign, as British shops write it. */
export function eur(value: number, locale: Locale): string {
  if (locale === "en" || locale === "us") {
    const sign = locale === "us" ? "$" : "£";
    return `${sign}${value.toLocaleString(localeInfo[locale].intl, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `${value.toFixed(2).replace(".", ",")} €`;
}
