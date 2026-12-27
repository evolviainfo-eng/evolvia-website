/* /darbai: the words of the page itself. The clients come first, then the
   3D works (copy/works.ts). The client texts are facts only: Minerda's band
   below (its phone number and street address never appear), the UK clients
   and TSP Statyba in copy/uk-cases.ts and more-cases.ts, and the grid in
   copy/clients.ts. The US page marks places with their country. */

type WorkCopy = {
  metaTitle: string;
  metaDescription: string;
  crumb: string;
  titleA: string;
  titleB: string;
  lead: string;
  /** The heading over the client grid. */
  more: { titleA: string; titleB: string; lead: string };
  close: { lineA: string; lineB: string; sub: string; prices: string };
};

/** The Minerda block on the Lithuanian /darbai. */
type MinerdaWork = {
  label: string;
  nameA: string;
  nameB: string;
  summary: string;
  facts: ReadonlyArray<{ a: string; b: string }>;
  caseLink: string;
  open: string;
  newWindow: string;
  altDesktop: string;
  altPhone: string;
};

const lt: WorkCopy = {
  metaTitle: "Darbai",
  metaDescription:
    "Klientų svetainės Lietuvoje ir Britanijoje: Kauno kėbulo studija, Šiaulių statybos įmonė, mūrininkai, elektrikas, staliai. Ir 3D svetainės, kuriose daiktas juda slenkant.",
  crumb: "Darbai",
  titleA: "Darbai.",
  titleB: "Klientų svetainės ir\u00a03D.",
  lead: "Pirmiausia klientai: nuo kėbulo studijos Kaune iki stalių Škotijos šiaurėje. Kiekvieno svetainė gyva ir veikia jo domene, tad atidarykite bet kurią. Po jų 3D svetainės.",
  more: {
    titleA: "Klientai Britanijoje.",
    titleB: "Anglija, Škotija ir\u00a0Velsas.",
    lead: "Mūrininkas, elektrikas, staliai, statybos įmonės. Kiekvienos svetainė anglų kalba ir veikia jos pačios domene.",
  },
  close: {
    lineA: "Pamatote svetainę gyvai.",
    lineB: "Tik tada mokate.",
    sub: "Parašykite kelis sakinius apie savo verslą. Gausite gyvą eskizą, kurį atidarysite taip pat, kaip šias svetaines.",
    prices: "Žiūrėti kainas",
  },
};

export const minerdaWork: MinerdaWork = {
  label: "Kliento darbas, Kaunas",
  nameA: "Minerda.",
  nameB: "Įlenkimų šalinimas be dažymo.",
  summary:
    "Veikianti įmonė be svetainės. Svetainė nuo nulio, keturi straipsniai, DUK puslapis, struktūriniai duomenys ir paleidimas kliento serveryje su galiojančiu SSL.",
  facts: [
    { a: "Svetainė nuo nulio.", b: "Be šablono ir be konstruktoriaus." },
    { a: "Keturi straipsniai ir DUK.", b: "Kiekvienas puslapis savo adresu." },
    { a: "Užklausų forma.", b: "Užklausa ateina į įmonės el. paštą." },
    { a: "Randama Google.", b: "Search Console prijungta, puslapiai suindeksuoti." },
  ],
  caseLink: "Visas projektas",
  open: "Atidaryti minerda.lt",
  newWindow: "(atsidaro naujame lange)",
  altDesktop: "minerda.lt kompiuteryje: įlenkimų šalinimas be dažymo Kaune",
  altPhone: "minerda.lt telefone",
};

const en: WorkCopy = {
  metaTitle: "Work",
  metaDescription:
    "Client websites in the UK and Lithuania, from a bathroom company in Essex to joiners in the Highlands, each live on its own domain. And 3D websites that move as you scroll.",
  crumb: "Work",
  titleA: "Work.",
  titleB: "Client websites and\u00a03D.",
  lead: "Clients first, from a bathroom company in Essex to a dent repair studio in Kaunas, Lithuania. Every one of their websites is live on the client's own domain, so open any of them. After them, 3D websites.",
  more: {
    titleA: "More client websites.",
    titleB: "The UK and\u00a0Lithuania.",
    lead: "Extensions, drainage, fitted furniture, electrics, joinery, dent repair and interior finishing, each on the client's own domain.",
  },
  close: {
    lineA: "See it live.",
    lineB: "Only then do you pay.",
    sub: "Write a few sentences about your business. You get a live draft that you can open just like these websites.",
    prices: "See pricing",
  },
};

const us: WorkCopy = {
  metaTitle: "Work",
  metaDescription:
    "Client websites for trades in England, Scotland, Wales and Lithuania, each live on its own domain. And 3D websites that move as you scroll.",
  crumb: "Work",
  titleA: "Work.",
  titleB: "Client websites and\u00a03D.",
  lead: "Clients first, from a bathroom company in Essex, England, to a dent repair studio in Kaunas, Lithuania. Every one of their websites is live on the client's own domain, so open any of them. After them, 3D websites.",
  more: {
    titleA: "More client websites.",
    titleB: "The UK and\u00a0Lithuania.",
    lead: "Home extensions, drainage, fitted furniture, electrical, joinery, dent repair and interior finishing, each on the client's own domain.",
  },
  close: {
    lineA: "See it live.",
    lineB: "Only then do you pay.",
    sub: "Write a few sentences about your business. You get a live draft that you can open just like these websites.",
    prices: "See pricing",
  },
};

export const work = { lt, en, us };
