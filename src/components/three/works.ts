import type { Locale } from "@/i18n/config";

/* The four 3D product pages at /demo/<slug>: the words and the playhead of
   each. The player is player.js, the media lives in public/3d/<slug>. The
   statement that the products are Evolvia's own invention stands in the footer
   of these pages and nowhere else on the site. */

export type WorkSlug = "glasses" | "ring" | "scent" | "chair";

type Words = { lt: string; en: string };
type Side = "left" | "right";
/** Where a line stands: from which screen to which, and on which side of the product. */
type Line = { at: readonly [number, number]; text: Words; side?: Side; phone?: "top" };

export type Work = {
  /** The colour of the set, under the picture while it loads. */
  ground: string;
  /** The product's name, large on the first screen. */
  name: Words;
  /** One sentence beside the name. */
  intro: Words;
  description: Words;
  /** What the pictures show, for a visitor who cannot see them. */
  alt: Words;
  /** Page length in screens. */
  screens: number;
  /** Until which screen the name stays. */
  nameUntil: number;
  lines: readonly Line[];
  /** The last line, next to what the visitor can do there. */
  end: { text: Words; side?: Side };
  finishes?: ReadonlyArray<{ key: string; name: Words }>;
  player: {
    /** [scroll in screens, film frame] */
    map: ReadonlyArray<readonly [number, number]>;
    finale: "spin" | "hour" | "finish";
    /** The film frames the pointer moves between at the end. */
    hours?: readonly [number, number];
    /** The hours of the day at the first and the last film frame. */
    day?: readonly [number, number];
    /** Film frames whose picture is dark, so the words turn light. */
    darkAt?: ReadonlyArray<readonly [number, number]>;
    /** The point of the picture that stays in view when the sides are cut. */
    focus?: readonly [number, number];
  };
};

export const works3d: Record<WorkSlug, Work> = {
  glasses: {
    ground: "#d99a2b",
    name: { lt: "Niekas", en: "Nobody" },
    intro: { lt: "Akiniai, kuriuos nešioja šešėlis.", en: "Sunglasses, worn by a shadow." },
    description: { lt: "Akiniai, kuriuos nešioja šešėlis. 3D darbas, Evolvia.", en: "Sunglasses worn by a shadow. A 3D work by Evolvia." },
    alt: {
      lt: "Raginiai akiniai nuo saulės geltoname kambaryje. Jie pakyla nuo grindų ir pakimba ore, o ant sienos juos užsideda žmogaus šešėlis.",
      en: "Tortoiseshell sunglasses in a yellow room. They rise from the floor and stop in the air, and on the wall a person's shadow puts them on.",
    },
    screens: 8,
    nameUntil: 0.9,
    lines: [
      { at: [1.6, 2.8], text: { lt: "Kambaryje nieko nėra.", en: "There is no one in the room." }, side: "left" },
      { at: [3.6, 4.9], text: { lt: "Bet kažkas juos užsidėjo.", en: "But someone put them on." }, side: "left" },
    ],
    end: { text: { lt: "Pasirinkite rėmelius.", en: "Choose the frame." }, side: "left" },
    finishes: [
      { key: "tortoise", name: { lt: "Raginiai", en: "Tortoise" } },
      { key: "black", name: { lt: "Juodi", en: "Black" } },
      { key: "clear", name: { lt: "Skaidrūs", en: "Clear" } },
    ],
    player: { map: [[0, 0], [3, 60], [6, 120]], finale: "finish" },
  },
  ring: {
    ground: "#3a0509",
    name: { lt: "57", en: "57" },
    intro: { lt: "Žiedas, pavadintas pagal deimanto briaunas.", en: "A ring named after the facets of its diamond." },
    description: { lt: "Nuo deimanto vidaus iki viso žiedo. 3D darbas, Evolvia.", en: "From inside the diamond to the whole ring. A 3D work by Evolvia." },
    alt: {
      lt: "Aukso žiedas su deimantu raudoname fone. Kamera pradeda deimanto viduje ir atsitraukia, kol matosi visas žiedas.",
      en: "A gold ring with a diamond on deep red. The camera starts inside the diamond and pulls back until the whole ring is in view.",
    },
    screens: 8,
    nameUntil: 0.9,
    lines: [
      { at: [1.3, 2.3], text: { lt: "Jūs esate deimanto viduje.", en: "You are inside the diamond." }, side: "left" },
      { at: [3.4, 4.7], text: { lt: "Vienas akmuo. Vienas žiedas.", en: "One stone. One ring." }, side: "left" },
    ],
    end: { text: { lt: "Pasukite jį.", en: "Turn it." }, side: "left" },
    player: { map: [[0, 0], [2.4, 48], [4, 74], [6, 120]], finale: "spin", darkAt: [[-1, 2000]] },
  },
  scent: {
    ground: "#cdbfae",
    name: { lt: "Diena", en: "Day" },
    intro: { lt: "Kvepalai nuo saulėtekio iki nakties.", en: "A perfume from sunrise to night." },
    description: { lt: "Vienas buteliukas nuo saulėtekio iki nakties. 3D darbas, Evolvia.", en: "One bottle, from sunrise to night. A 3D work by Evolvia." },
    alt: {
      lt: "Kvepalų buteliukas prie šviesios sienos. Saulė pereina per dangų ir pro gintaro spalvos skystį meta šviesą ant sienos, tada sutemsta.",
      en: "A perfume bottle by a pale wall. The sun crosses the sky and throws light through the amber liquid, then night falls.",
    },
    screens: 8,
    nameUntil: 0.9,
    lines: [],
    end: { text: { lt: "Pasirinkite valandą.", en: "Pick the hour." }, side: "left" },
    player: { map: [[0, 0], [6, 120]], finale: "hour", hours: [18, 114], day: [5.5, 23] },
  },
  chair: {
    ground: "#c3ccd2",
    name: { lt: "Vienas", en: "One" },
    intro: { lt: "Kėdė iš vieno ąžuolo gabalo.", en: "A chair from one block of oak." },
    description: { lt: "Kėdė iš vieno ąžuolo gabalo. 3D darbas, Evolvia.", en: "A chair cut from a single block of oak. A 3D work by Evolvia." },
    alt: {
      lt: "Ąžuolo gabalas. Iš jo išslenka dalys, pakimba ore ir susijungia į kėdę.",
      en: "A block of oak. Parts slide out of it, hang in the air and join into a chair.",
    },
    screens: 8,
    nameUntil: 0.9,
    lines: [{ at: [2.4, 3.8], text: { lt: "Visa kėdė jau buvo jame.", en: "The whole chair was already in it." }, side: "left" }],
    end: { text: { lt: "Pasirinkite apdailą.", en: "Choose the finish." }, side: "left" },
    finishes: [
      { key: "oak", name: { lt: "Ąžuolas", en: "Oak" } },
      { key: "smoked", name: { lt: "Dūmintas", en: "Smoked" } },
      { key: "black", name: { lt: "Juodas", en: "Black" } },
    ],
    player: { map: [[0, 0], [3.2, 60], [6, 120]], finale: "finish" },
  },
};

export const say = (w: Words, locale: Locale) => (locale === "lt" ? w.lt : w.en);
