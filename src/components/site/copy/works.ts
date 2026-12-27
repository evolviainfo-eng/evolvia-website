import type { Locale } from "@/i18n/config";

/* The four 3D works, wherever the site shows them: the home page and /darbai
   (sections/Works.tsx), the larger-websites part of /kainos and the footer.
   Each lives at /demo/<slug> (components/three). What they are is said on
   their own pages; here they carry a name and one line, no label. */

export type WorkSlug = "glasses" | "ring" | "scent" | "chair";

type Work = { slug: WorkSlug; name: string; line: string };

type WorksCopy = {
  titleA: string;
  titleB: string;
  /** The quiet link to the full work page. */
  more: string;
  items: readonly [Work, Work, Work, Work];
};

const lt: WorksCopy = {
  titleA: "3D svetainės.",
  titleB: "Daiktas juda, kai\u00a0slenkate.",
  more: "Visi darbai",
  items: [
    { slug: "glasses", name: "Akiniai.", line: "Juos nešioja šešėlis." },
    { slug: "ring", name: "Žiedas.", line: "Nuo deimanto vidaus iki viso žiedo." },
    { slug: "scent", name: "Kvapas.", line: "Vienas buteliukas nuo saulėtekio iki nakties." },
    { slug: "chair", name: "Kėdė.", line: "Iš vieno ąžuolo gabalo." },
  ],
};

const en: WorksCopy = {
  titleA: "3D websites.",
  titleB: "The object moves as you\u00a0scroll.",
  more: "All work",
  items: [
    { slug: "glasses", name: "Shades.", line: "Worn by a shadow." },
    { slug: "ring", name: "Ring.", line: "From inside the diamond to the whole ring." },
    { slug: "scent", name: "Scent.", line: "One bottle, from sunrise to night." },
    { slug: "chair", name: "Chair.", line: "Cut from a single block of oak." },
  ],
};

export const works: Record<Locale, WorksCopy> = { lt, en, us: en };

/** The pictures. `card` is 4:5, except the sunglasses', which is 21:9 for the
 *  wide place at the top; `cardTall` is their 4:5. */
export const card = (slug: WorkSlug) => `/3d/${slug}/card.webp`;
export const cardTall = (slug: WorkSlug) => (slug === "glasses" ? "/3d/glasses/card-m.webp" : card(slug));
