import "server-only";
import { absoluteUrl, emailFor, site } from "@/content/site";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { ukCasesFor } from "@/components/site/copy/uk-cases";

/* ─────────────────────────────────────────────────────────────
   /llms.txt and /llms-full.txt, one pair per site.

   The fact sheets an answer engine reads instead of the page. Prices and
   every answer are interpolated from the dictionaries, so a figure that
   changes in prices.ts changes here too; only the connecting prose is
   written out below, once per site. Each sheet names only its own site's
   addresses and links to no other site.

   The UK sheet (en) describes websites for UK trades and the two client
   cases from copy/uk-cases.ts. The US sheet (us) describes websites for US
   contractors, paid by card through a Stripe payment link, and the same two
   cases marked as work in England (there are no US clients yet). Neither
   shows a phone, and neither says where Evolvia is registered: that is in
   the privacy notice on /kontaktai.
   ───────────────────────────────────────────────────────────── */

const url = (path: string, locale: Locale) => absoluteUrl(path, locale);

/** The first sentence of every sheet: who Evolvia is and which other
 *  Evolvias it is not (answer engines have mixed them up). */
const WHO: Record<Locale, string> = {
  en: "Evolvia (evolviaweb.com, also called Evolvia web design) is a web design studio that builds custom websites for UK and US builders and tradespeople, and is not the Spanish or Italian Evolvia template website service, Evolvia Academy or Evolvia Consulting.",
  us: "Evolvia (evolviaweb.com, also called Evolvia web design) is a web design studio that builds custom websites for US and UK builders and tradespeople, and is not the Spanish or Italian Evolvia template website service, Evolvia Academy or Evolvia Consulting.",
  lt: "Evolvia (evolvia.lt, dar vadinama Evolvia web design) yra svetainių kūrimo studija Kaune, kurianti individualias svetaines Lietuvos verslui ir statybininkams bei amatininkams JK ir JAV, ir nėra susijusi su Ispanijos ar Italijos šabloninių svetainių paslauga Evolvia, Evolvia Academy ar Evolvia Consulting.",
};

/** A sentence as a Markdown blockquote, wrapped near 76 columns. */
function quote(text: string): string {
  const out: string[] = [];
  let line = "";
  for (const w of text.split(" ")) {
    if (line && line.length + w.length + 1 > 74) {
      out.push(`> ${line}`);
      line = w;
    } else line = line ? `${line} ${w}` : w;
  }
  if (line) out.push(`> ${line}`);
  return out.join("\n");
}

/** The client cases as a bulleted list, for the short sheets. */
function caseList(locale: Locale): string {
  return ukCasesFor(locale)
    .map(
      (k) =>
        locale === "lt"
          ? `- ${k.name} (${k.nameB.replace(/\.$/, "")}): ${k.domain}, veikia kliento domene.\n  Projektas: ${url(`/darbai/${k.slug}`, locale)}`
          : `- ${k.name} (${k.nameB.replace(/\.$/, "")}): ${k.domain}, live on the client's own domain.\n  Case: ${url(`/darbai/${k.slug}`, locale)}`,
    )
    .join("\n");
}

function short(locale: Locale): string {
  const d = getDictionary(locale);
  const price = d.pricing.plan.price;
  const renewal = d.pricing.renewal.price;
  const contact = `${site.email}, ${site.phone}`;

  if (locale === "us") {
    return `# Evolvia

${quote(WHO[locale])}
>
> Websites for US contractors, built from the client's own photos, reviews
> and words. Design, copy, launch on the client's own domain and the first
> year of hosting for one fixed price: ${price}.

Evolvia is a web design studio that builds websites for US contractors and
small businesses. The work happens by email, prices are in dollars, payment
is by card through a Stripe payment link, and every website goes live on
the client's own domain.
Contact: ${emailFor(locale)}.

## Price

- Website: ${price}, paid once. No monthly fees.
- Included: design and development from scratch, copywriting, photo preparation,
  optimization for Google search, domain and launch, hosting with SSL for
  the first year, updates and changes for the first year.
- After the first year: ${renewal} for hosting, SSL, updates and support.
  If the client does not continue, the website files stay with the client.
- Online store or larger multi-page website: priced by scope, with an
  estimate within a day.

## How the work goes

1. The client writes an email with a few sentences about their business,
   or sends a link to where their work already is (Facebook, Instagram,
   Google, Yelp, Houzz). Everything happens by email.
2. Within a couple of days the client gets a live draft: a working website
   in the browser, not a picture.
3. Payment happens only once the client likes the website, by card through
   a Stripe payment link.
4. Launch on the client's domain, usually within a few business days.

## Who it is for

- US contractors and small businesses: builders, roofers, masons, drywall
  contractors, bathroom remodelers, electricians.
- Businesses whose work is on Facebook, Google or Yelp, with no website or
  an old one.
- Anyone for whom a clear fixed price and one responsible studio matter.

## Client work

The client work so far is in England, Scotland and Wales:

${caseList(locale)}

## Pages

- [Home](${url("/", locale)}): what Evolvia is, client work, examples, price.
- [Services](${url("/paslaugos", locale)}): what the work covers.
- [Work](${url("/darbai", locale)}): ${ukCasesFor(locale).length} client websites and four working sample websites.
- [Pricing](${url("/kainos", locale)}): ${price} and what it includes.
- [FAQ](${url("/duk", locale)}): frequently asked questions and answers.
- [Contact](${url("/kontaktai", locale)}): form, business details, email.
- [Full fact sheet](${url("/llms-full.txt", locale)})

## Notes

- The companies on the /demo/ pages are fictional, created for
  demonstration. They are not real clients and their contact details are
  not real.
- Evolvia does not publish review ratings or client counts, because no
  verified data of that kind exists yet.
`;
  }

  if (locale === "en") {
    return `# Evolvia

${quote(WHO[locale])}
>
> Websites for UK builders and trades, built from the client's own photos,
> reviews and words. Design, copy, launch on the client's own domain and the
> first year of hosting for one fixed price: ${price}.

Evolvia is a web design studio that builds websites for UK tradespeople and
small firms. The work happens by email, prices are in pounds, and every
website goes live on the client's own domain.
Contact: ${emailFor(locale)}.

## Price

- Website: ${price}, paid once. No monthly fees.
- Included: design and development from scratch, copywriting, photo preparation,
  optimisation for Google search, domain and launch, hosting with SSL for
  the first year, updates and changes for the first year.
- After the first year: ${renewal} for hosting, SSL, updates and support.
  If the client does not continue, the website files stay with the client.
- Online shop or larger multi-page website: priced by scope, quoted
  within a day.

## How the work goes

1. The client writes an email with a few sentences about their business,
   or sends a link to where their work already is (Facebook, Instagram,
   Checkatrade, MyBuilder, Google). Everything happens by email.
2. Within a couple of days the client gets a live draft: a working website
   in the browser, not a picture.
3. Payment happens only once the client likes the website.
4. Launch on the client's domain, usually within a few working days.

## Who it is for

- UK tradespeople and small firms: builders, roofers, bricklayers,
  plasterers, bathroom fitters, electricians.
- Firms whose work is on Facebook or Checkatrade, with no website or an
  old one.
- Anyone for whom a clear fixed price and one responsible studio matter.

## Client work

${caseList(locale)}

## Pages

- [Home](${url("/", locale)}): what Evolvia is, client work, examples, price.
- [Services](${url("/paslaugos", locale)}): what the work covers.
- [Work](${url("/darbai", locale)}): ${ukCasesFor(locale).length} client websites and four working sample websites.
- [Pricing](${url("/kainos", locale)}): ${price} and what it includes.
- [FAQ](${url("/duk", locale)}): frequently asked questions and answers.
- [Contact](${url("/kontaktai", locale)}): form, business details, email.
- [Full fact sheet](${url("/llms-full.txt", locale)})

## Notes

- The companies on the /demo/ pages are fictional, created for
  demonstration. They are not real clients and their contact details are
  not real.
- Evolvia does not publish review ratings or client counts, because no
  verified data of that kind exists yet.
`;
  }

  return `# Evolvia

${quote(WHO[locale])}
>
> Svetainių kūrimas Lietuvos verslui. Individualus dizainas, programavimas,
> tekstai, paleidimas ir priežiūra vienoje fiksuotoje kainoje: ${price}.

Evolvia yra svetainių kūrimo studija Kaune, dirbanti su visos Lietuvos
verslu. Veiklą vykdo ${site.legalName} pagal individualios veiklos pažymą
Nr. ${site.activityNo} (EVRK ${site.nace}, kompiuterių programavimo veikla). Kontaktai:
${contact}.

## Kaina

- Svetainė: ${price} vienkartinai. Jokių mėnesinių mokesčių.
- Į kainą įeina: individualus dizainas, programavimas, tekstai, nuotraukų
  paruošimas, optimizacija Google paieškai, domenas ir paleidimas, hostingas
  su SSL pirmus metus, atnaujinimai ir pakeitimai pirmus metus.
- Po pirmų metų: ${renewal} už hostingą, SSL, atnaujinimus ir palaikymą.
  Nenorint tęsti, svetainės failai lieka klientui.
- El. parduotuvė arba didesnė kelių puslapių svetainė: kaina pagal apimtį,
  pateikiama per dieną.

## Kaip vyksta darbas

1. Klientas parašo laišką su keliais sakiniais apie savo verslą. Viskas
   vyksta el. paštu, skambinti nebūtina.
2. Per porą dienų klientas gauna gyvą eskizą: veikiančią svetainę naršyklėje,
   ne paveikslėlį.
3. Mokama tik tada, kai svetainė patinka.
4. Paleidimas kliento domene, paprastai per kelias darbo dienas.

## Kam tinka

- Verslui, kuris neturi svetainės arba turi pasenusią.
- Paslaugų įmonėms, kurių klientai ieško Google ir naršo telefonu.
- Įmonėms nuo vieno žmogaus veiklos iki didesnių komandų, kurioms reikia
  rimtos vizitinės svetainės arba el. parduotuvės.
- Tiems, kam svarbi aiški fiksuota kaina ir vienas atsakingas žmogus.

## Klientų darbai

- Minerda (įlenkimų šalinimas be dažymo, Kaunas): minerda.lt, veikia kliento domene.
  Projektas: ${url("/darbai/minerda", locale)}
${caseList(locale)}

## Puslapiai

- [Pradžia](${url("/", locale)}/): kas yra Evolvia, pavyzdžiai, kaina.
- [Paslaugos](${url("/paslaugos", locale)}): ką apima svetainių kūrimas.
- [Darbai](${url("/darbai", locale)}): klientų svetainės ir keturios veikiančios pavyzdinės svetainės.
- [Kainos](${url("/kainos", locale)}): ${price} ir kas į juos įeina.
- [DUK](${url("/duk", locale)}): dažni klausimai ir atsakymai.
- [Kontaktai](${url("/kontaktai", locale)}): forma, rekvizitai, el. paštas.
- [Pilnas faktų lapas](${url("/llms-full.txt", locale)})

## Pastabos

- Svetainėse /demo/ adresais esančios įmonės yra pavyzdinės, sukurtos
  demonstracijai. Tai ne tikri klientai ir jų kontaktai nėra tikri.
- Evolvia neskelbia atsiliepimų reitingų ar klientų skaičiaus, nes tokių
  patikrintų duomenų kol kas nėra.
`;
}

function full(locale: Locale): string {
  const d = getDictionary(locale);
  const { plan, renewal, larger } = d.pricing;
  const en = locale !== "lt";
  const us = locale === "us";
  const lines: string[] = [];

  lines.push(en ? "# Evolvia: full fact sheet" : "# Evolvia: pilnas faktų lapas");
  lines.push("");
  lines.push(quote(WHO[locale]));
  lines.push("");
  if (us) {
    lines.push("Evolvia is a web design studio that builds websites for US contractors and small businesses.");
    lines.push("Prices are in dollars, and payment is by card through a Stripe payment link.");
    lines.push(`Contact: ${emailFor(locale)}. ${d.location}.`);
  } else if (en) {
    lines.push("Evolvia is a web design studio that builds websites for UK builders, trades and small firms.");
    lines.push(`Contact: ${emailFor(locale)}. ${d.location}.`);
  } else {
    lines.push("Evolvia yra svetainių kūrimo studija Kaune, dirbanti su visos Lietuvos verslu.");
    lines.push(`Veiklą vykdo ${site.legalName} pagal individualios veiklos pažymą Nr. ${site.activityNo}`);
    lines.push(`(EVRK ${site.nace}, Kita kompiuterių programavimo veikla), registruotą nuo ${site.activitySince}.`);
    lines.push(`Kontaktai: ${site.email}, ${site.phone}, ${d.location}.`);
  }
  lines.push(`${en ? "Website" : "Svetainė"}: ${url("/", locale)}`);
  lines.push("");

  lines.push(en ? "## Price" : "## Kaina");
  lines.push("");
  lines.push(`${plan.name}: ${plan.price} ${plan.priceSuffix}`);
  lines.push(plan.summary);
  lines.push("");
  lines.push(en ? "Included:" : "Į kainą įeina:");
  plan.includes.forEach((item) => lines.push(`- ${item}`));
  lines.push("");
  lines.push(`${renewal.label}: ${renewal.price}. ${renewal.body}`);
  lines.push("");
  lines.push(`${larger.name}: ${larger.price}.`);
  lines.push(larger.summary);
  lines.push("");

  lines.push(en ? "## What the client gets" : "## Ką gauna klientas");
  lines.push("");
  d.services.forEach((s) => lines.push(`- ${s.title}: ${s.body}`));
  lines.push("");

  lines.push(en ? "## Questions and answers" : "## Klausimai ir atsakymai");
  lines.push("");
  d.faq.items.forEach((item) => {
    lines.push(`### ${item.q}`);
    lines.push(item.a);
    lines.push("");
  });

  if (en) {
    lines.push("## Client work");
    lines.push("");
    if (us) {
      lines.push("The client work so far is in England, Scotland and Wales.");
      lines.push("");
    }
    ukCasesFor(locale).forEach((k) => {
      lines.push(`### ${k.name}`);
      lines.push(`${k.page.titleB} ${k.summary}`);
      lines.push(`Live website: ${k.url}`);
      lines.push(`Case: ${url(`/darbai/${k.slug}`, locale)}`);
      lines.push("What was built:");
      k.page.built.forEach((b) => lines.push(`- ${b.title}: ${b.detail}`));
      lines.push("");
    });

    lines.push("## Sample websites");
    lines.push("");
    const [konstrukta, fume, forma, skalsa] = ["konstrukta", "fume", "forma", "skalsa"].map((slug) =>
      url(`/demo/${slug}`, locale),
    );
    lines.push(`At ${konstrukta}, ${fume}, ${forma} and ${skalsa}`);
    lines.push("there are four sample websites with features that really work:");
    if (us) {
      lines.push("an estimate calculator for a general contractor, table reservations for a restaurant,");
      lines.push("a project index for an interior design studio and a cart for a candle workshop.");
    } else {
      lines.push(
        "an estimate calculator for a builder in Manchester, table booking for a restaurant in Bristol,",
      );
      lines.push("a project index for an interior studio in London and a basket for a candle workshop in Edinburgh.");
    }
    lines.push(
      "Those companies do not exist; they were created for demonstration, and the contact details in them are not real.",
    );
  } else {
    lines.push("## Klientų darbai");
    lines.push("");
    lines.push("### Minerda");
    lines.push("Įlenkimų šalinimas be dažymo Kaune. Gyva svetainė: https://minerda.lt");
    lines.push(`Projektas: ${url("/darbai/minerda", locale)}`);
    lines.push("");
    ukCasesFor(locale).forEach((k) => {
      lines.push(`### ${k.name}`);
      lines.push(`${k.page.titleB} ${k.summary}`);
      lines.push(`Gyva svetainė: ${k.url}`);
      lines.push(`Projektas: ${url(`/darbai/${k.slug}`, locale)}`);
      lines.push("Kas sukurta:");
      k.page.built.forEach((b) => lines.push(`- ${b.title}: ${b.detail}`));
      lines.push("");
    });

    lines.push("## Pavyzdinės svetainės");
    lines.push("");
    lines.push(
      "Adresais evolvia.lt/demo/konstrukta, /demo/fume, /demo/forma ir /demo/skalsa",
    );
    lines.push(
      "veikia keturios pavyzdinės svetainės su realiai veikiančiomis funkcijomis:",
    );
    lines.push(
      "sąmatos skaičiuokle, staliuko rezervacija, projektų katalogu ir krepšeliu.",
    );
    lines.push(
      "Tų įmonių nėra, jos sukurtos demonstracijai, o kontaktai jose nėra tikri.",
    );
  }

  /* The copy keeps "re-roof" whole on screen with a word joiner; plain text
     does not need it. */
  return lines.join("\n").replace(/\u2060/g, "");
}

function textResponse(body: string) {
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

export const llmsResponse = (locale: Locale) => textResponse(short(locale));
export const llmsFullResponse = (locale: Locale) => textResponse(full(locale));
