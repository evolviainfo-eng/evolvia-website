import { eur, gbp, pricesFor, usd } from "@/i18n/prices";
import { searchOf, ukCaseBySlug, type Shot } from "./uk-cases";

/* Words of the home "what is included" section: the statement, the four
   bento cells and the strings inside their live mini UIs. Prices come from
   i18n/prices.ts: euros for lt, pounds for en, dollars for us. The phone
   cell shows a client's real phone page (TSP Statyba, FEV Electrical). The search
   cell shows a client's real search result, in the client's own words:
   Minerda's (Lithuanian) on the Lithuanian site, Gilt Edged Bathrooms' on
   the English-language ones (the <title> and meta description of
   giltedgedbathrooms.co.uk, from copy/uk-cases.ts, written in British
   English by the client, hence en-GB on both). */

const GILT = ukCaseBySlug("gilt-edged-bathrooms");
const FEV = ukCaseBySlug("fev-electrical");
const TSP = ukCaseBySlug("tsp-statyba", "lt");

const LT = pricesFor.lt;
const EN = pricesFor.en;
const US = pricesFor.us;

type Cell = { key: "dizainas" | "telefonas" | "paieska" | "paleidimas"; title: string };

export type IncludedCopy = {
  lead: string;
  cells: readonly [Cell, Cell, Cell, Cell];
  /** The phone cell: a client's real phone page. */
  phone: { name: string; shot: Shot };
  /** The search cell: one real result. `lang` is the language it is
   *  written in, for the cell's lang attribute. */
  snippet: { host: string; title: string; desc: string; lang: string };
  launch: { rows: readonly { label: string; chip?: string; value?: string }[]; year1: string; later: string };
};

const lt: IncludedCopy = {
  lead: `Viena svetainė už ${eur(LT.site)}, mokama vieną kartą.`,
  cells: [
    { key: "dizainas", title: "Individualus dizainas ir programavimas" },
    { key: "telefonas", title: "Telefonui ir planšetei" },
    { key: "paieska", title: "Google paieškai" },
    {
      key: "paleidimas",
      title: "Paleidimas jūsų domene",
    },
  ],
  phone: { name: TSP.name, shot: TSP.phone },
  snippet: {
    host: "minerda.lt",
    title: "Minerda | Įlenkimų šalinimas be dažymo Kaune",
    desc: "Meninis lyginimas (PDR) be dažymo, kėbulo poliravimas ir keraminė nanodanga.",
    lang: "lt",
  },
  launch: {
    rows: [
      { label: "Domenas", chip: "jūsų-domenas.lt", value: "nukreiptas" },
      { label: "SSL sertifikatas", value: "Galioja" },
      { label: "Google Search Console", value: "Prijungta" },
      { label: "Svetainė paleista" },
    ],
    year1: "Pirmi metai: įskaičiuota",
    later: `Toliau: ${eur(LT.renewalPerYear)} per metus`,
  },
};

const en: IncludedCopy = {
  lead: `One website for ${gbp(EN.site)}, paid once.`,
  cells: [
    { key: "dizainas", title: "Designed and coded by hand" },
    { key: "telefonas", title: "Made for phone and tablet" },
    { key: "paieska", title: "Ready for Google search" },
    {
      key: "paleidimas",
      title: "Launched on your domain",
    },
  ],
  phone: { name: FEV.name, shot: FEV.phone },
  snippet: {
    host: GILT.domain,
    title: searchOf(GILT).title,
    desc: searchOf(GILT).description,
    lang: "en-GB",
  },
  launch: {
    rows: [
      { label: "Domain", chip: "your-business.co.uk", value: "connected" },
      { label: "SSL certificate", value: "Valid" },
      { label: "Google Search Console", value: "Connected" },
      { label: "Website live" },
    ],
    year1: "First year: included",
    later: `After that: ${gbp(EN.renewalPerYear)} a year`,
  },
};

const us: IncludedCopy = {
  lead: `One website for ${usd(US.site)}, paid once.`,
  cells: [
    { key: "dizainas", title: "Designed and coded by hand" },
    { key: "telefonas", title: "Made for phone and tablet" },
    { key: "paieska", title: "Ready for Google search" },
    {
      key: "paleidimas",
      title: "Launched on your domain",
    },
  ],
  phone: { name: FEV.name, shot: FEV.phone },
  snippet: {
    host: GILT.domain,
    title: searchOf(GILT).title,
    desc: searchOf(GILT).description,
    lang: "en-GB",
  },
  launch: {
    rows: [
      { label: "Domain", chip: "your-business.com", value: "connected" },
      { label: "SSL certificate", value: "Valid" },
      { label: "Google Search Console", value: "Connected" },
      { label: "Website live" },
    ],
    year1: "First year: included",
    later: `After that: ${usd(US.renewalPerYear)} a year`,
  },
};

export const included = { lt, en, us } as const;
