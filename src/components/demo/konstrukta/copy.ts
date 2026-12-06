import type { Locale } from "@/i18n/config";
import {
  konstruktaLt,
  type KonstruktaCopy,
} from "@/i18n/dictionaries/lt/konstrukta";
import { konstruktaEn } from "@/i18n/dictionaries/en/konstrukta";
import { konstruktaUs } from "@/i18n/dictionaries/us/konstrukta";

/* The Konstrukta demo's words in each language. Server components get
   `locale` as a prop from KonstruktaPage; client components read it with
   useLocale(). Either way they pick their words here. */

export const konstruktaCopy: Record<Locale, KonstruktaCopy> = {
  lt: konstruktaLt,
  en: konstruktaEn,
  us: konstruktaUs,
};

export function getKonstruktaCopy(locale: Locale) {
  return konstruktaCopy[locale];
}
