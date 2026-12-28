/* Home, Minerda: the real client case. Facts only (evolvia-facts.md). The
   screenshots are of the client's Lithuanian site, so the English alt text
   says what they show without translating the client's words. Minerda is
   shown on the Lithuanian site only; the en and us entries keep the shape
   and leave out where the client is. */

type MinerdaCopy = {
  titleA: string;
  titleB: string;
  lead: string;
  captions: readonly string[];
  altDesktop: string;
  altPhone: string;
  client: string;
  /** The quiet link to the full case page. */
  caseLink: string;
  open: string;
  newWindow: string;
};

const lt: MinerdaCopy = {
  titleA: "Minerda.",
  titleB: "Nuo nulio iki\u00a0paieškos.",
  lead: "Kėbulo studija Kaune. Svetainės iki tol neturėjo.",
  captions: [
    "Struktūra, tekstai, nuotraukos ir kodas",
    "Prieš ir po iš jų pačių darbų",
    "Keturi straipsniai Google paieškai",
    "Veikia kliento serveryje",
  ],
  altDesktop: "minerda.lt kompiuteryje: įlenkimų šalinimas be dažymo Kaune",
  altPhone: "minerda.lt telefone",
  client: "minerda.lt · Klientas",
  caseLink: "Visas projektas",
  open: "Atidaryti minerda.lt",
  newWindow: "(atsidaro naujame lange)",
};

const en: MinerdaCopy = {
  titleA: "Minerda.",
  titleB: "From nothing to\u00a0search.",
  lead: "A paintless dent repair studio that had no website.",
  captions: [
    "Structure, copy, photos and code",
    "Before and after from their own jobs",
    "Four articles for Google",
    "Runs on the client's own server",
  ],
  altDesktop: "minerda.lt on a computer: paintless dent repair",
  altPhone: "minerda.lt on a phone",
  client: "minerda.lt · Client",
  caseLink: "The full case",
  open: "Open minerda.lt",
  newWindow: "(opens in a new window)",
};

const us: MinerdaCopy = {
  titleA: "Minerda.",
  titleB: "From nothing to\u00a0search.",
  lead: "A paintless dent repair studio that had no website.",
  captions: [
    "Structure, copy, photos and code",
    "Before and after from their own jobs",
    "Four articles for Google",
    "Runs on the client's own server",
  ],
  altDesktop: "minerda.lt on a computer: paintless dent repair",
  altPhone: "minerda.lt on a phone",
  client: "minerda.lt · Client",
  caseLink: "The full case",
  open: "Open minerda.lt",
  newWindow: "(opens in a new window)",
};

export const minerda = { lt, en, us };
