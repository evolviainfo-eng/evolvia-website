import type { Locale } from "@/i18n/config";

/* The 3D work, wherever the site shows it: the home page and /darbai
   (sections/Works.tsx), the larger-websites part of /kainos and the footer.
   It lives at /demo/iris (components/watch). What it is is said on its own
   page; here it carries its name and nothing else. */

type WorksCopy = {
  title: string;
  /** The quiet link to the full work page. */
  more: string;
  name: string;
  /** For llms.txt only; the pages show the name alone. */
  line: string;
};

const lt: WorksCopy = {
  title: "3D svetainė",
  more: "Visi darbai",
  name: "Iris",
  line: "mechaninio laikrodžio puslapis.",
};

const en: WorksCopy = {
  title: "3D website",
  more: "All work",
  name: "Iris",
  line: "a page for a mechanical watch.",
};

export const works: Record<Locale, WorksCopy> = { lt, en, us: en };

export const WORK_PATH = "/demo/iris";
/** The picture: 21:9, and 4:5 for the phone. */
export const card = "/3d/iris/card.webp";
export const cardTall = "/3d/iris/card-m.webp";
