import type { Locale } from "@/i18n/config";

/* The 3D work, wherever the site shows it: the home page and /darbai
   (sections/Works.tsx), the larger-websites part of /kainos and the footer.
   It lives at /demo/iris (components/watch). What it is is said on its own
   page; here it carries a name and one line, no label. */

type WorksCopy = {
  titleA: string;
  titleB: string;
  /** The quiet link to the full work page. */
  more: string;
  name: string;
  line: string;
};

const lt: WorksCopy = {
  titleA: "3D svetainė.",
  titleB: "Daiktas juda, kai\u00a0slenkate.",
  more: "Visi darbai",
  name: "Iris.",
  line: "Laikrodis, kuris atsiveria ir parodo mechanizmą.",
};

const en: WorksCopy = {
  titleA: "A 3D website.",
  titleB: "The object moves as you\u00a0scroll.",
  more: "All work",
  name: "Iris.",
  line: "A watch that opens to show its movement.",
};

export const works: Record<Locale, WorksCopy> = { lt, en, us: en };

export const WORK_PATH = "/demo/iris";
/** The picture: 21:9, and 4:5 for the phone. */
export const card = "/3d/iris/card.webp";
export const cardTall = "/3d/iris/card-m.webp";
