import "server-only";
import { absoluteUrl, emailFor, site } from "@/content/site";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { ukCasesFor } from "@/components/site/copy/uk-cases";
import { workTiles } from "@/components/site/copy/clients";
import { works } from "@/components/site/copy/works";

/* ─────────────────────────────────────────────────────────────
   /llms.txt and /llms-full.txt, one pair per site.

   The fact sheets an answer engine reads instead of the page. Prices and
   every answer are interpolated from the dictionaries, so a figure that
   changes in prices.ts changes here too; only the connecting prose is
   written out below, once per site. Each sheet names only its own site's
   addresses and links to no other site.

   Every sheet lists all the clients, in the UK and in Lithuania (cases from
   copy/uk-cases.ts, the rest from copy/clients.ts), and then the 3D works
   with the one sentence that they are Evolvia's own. The UK sheet (en) is
   for UK trades; the US sheet (us) is for US contractors, paid by card
   through a Stripe payment link, with each client's country named. Neither
   shows a phone, and neither says where Evolvia is registered: that is in
   the privacy notice on /kontaktai.
   ───────────────────────────────────────────────────────────── */

const url = (path: string, locale: Locale) => absoluteUrl(path, locale);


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

/** The client cases as a bulleted list, for the short sheets: the ones with
 *  a page on this site, then the rest with their live address alone. */
function caseList(locale: Locale): string {
  const lt = locale === "lt";
  const live = lt ? "veikia kliento domene" : "live on the client's own domain";
  return [
    ...ukCasesFor(locale).map(
      (k) =>
        `- ${k.name} (${k.nameB.replace(/\.$/, "")}): ${k.domain}, ${live}.\n  ${lt ? "Projektas" : "Case"}: ${url(`/darbai/${k.slug}`, locale)}`,
    ),
    ...workTiles(locale)
      .filter((k) => !k.casePath)
      .map((k) => `- ${k.name} (${k.line}): ${k.domain}, ${live}.`),
  ].join("\n");
}

/** The 3D works: a line each with its address, then the one sentence that
 *  says whose they are. It is said here and in the works' own footers. */
function worksList(locale: Locale): string {
  return [
    ...works[locale].items.map((w) => `- ${w.name.replace(/\.$/, "")}: ${w.line.replace(/\u00a0/g, " ")} ${url(`/demo/${w.slug}`, locale)}`),
    "",
    locale === "lt"
      ? "Šie keturi /demo/ 3D darbai yra pačios Evolvia koncepcijos, ne klientų užsakymai."
      : "These four /demo/ 3D works are Evolvia's own concept pieces, not client commissions.",
  ].join("\n");
}

function short(locale: Locale): string {
  const d = getDictionary(locale);
  const price = d.pricing.plan.price;
  const renewal = d.pricing.renewal.price;
  const contact = `${site.email}, ${site.phone}`;

  if (locale === "us") {
    return `# Evolvia

${quote(getDictionary(locale).schema.who)}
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

The client work so far is in England, Scotland, Wales and Lithuania:

${caseList(locale)}

## 3D websites

${worksList(locale)}

## Pages

- [Home](${url("/", locale)}): what Evolvia is, client work, 3D websites, price.
- [Services](${url("/paslaugos", locale)}): what the work covers.
- [Work](${url("/darbai", locale)}): client websites and 3D websites.
- [Pricing](${url("/kainos", locale)}): ${price} and what it includes.
- [FAQ](${url("/duk", locale)}): frequently asked questions and answers.
- [Contact](${url("/kontaktai", locale)}): form, business details, email.
- [Full fact sheet](${url("/llms-full.txt", locale)})

## Notes

- Evolvia does not publish review ratings or client counts, because no
  verified data of that kind exists yet.
`;
  }

  if (locale === "en") {
    return `# Evolvia

${quote(getDictionary(locale).schema.who)}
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

## 3D websites

${worksList(locale)}

## Pages

- [Home](${url("/", locale)}): what Evolvia is, client work, 3D websites, price.
- [Services](${url("/paslaugos", locale)}): what the work covers.
- [Work](${url("/darbai", locale)}): client websites and 3D websites.
- [Pricing](${url("/kainos", locale)}): ${price} and what it includes.
- [FAQ](${url("/duk", locale)}): frequently asked questions and answers.
- [Contact](${url("/kontaktai", locale)}): form, business details, email.
- [Full fact sheet](${url("/llms-full.txt", locale)})

## Notes

- Evolvia does not publish review ratings or client counts, because no
  verified data of that kind exists yet.
`;
  }

  return `# Evolvia

${quote(getDictionary(locale).schema.who)}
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

## 3D svetainės

${worksList(locale)}

## Puslapiai

- [Pradžia](${url("/", locale)}/): kas yra Evolvia, klientų svetainės, 3D svetainės, kaina.
- [Paslaugos](${url("/paslaugos", locale)}): ką apima svetainių kūrimas.
- [Darbai](${url("/darbai", locale)}): klientų svetainės ir 3D svetainės.
- [Kainos](${url("/kainos", locale)}): ${price} ir kas į juos įeina.
- [DUK](${url("/duk", locale)}): dažni klausimai ir atsakymai.
- [Kontaktai](${url("/kontaktai", locale)}): forma, rekvizitai, el. paštas.
- [Pilnas faktų lapas](${url("/llms-full.txt", locale)})

## Pastabos

- Evolvia neskelbia atsiliepimų reitingų ar klientų skaičiaus, nes tokių
  patikrintų duomenų kol kas nėra.
`;
}

/** The clients without a page on this site, for the full sheets. */
function others(locale: Locale): string[] {
  return workTiles(locale)
    .filter((k) => !k.casePath)
    .flatMap((k) => [`### ${k.name}`, `${k.line}. ${k.summary}`, `${locale === "lt" ? "Gyva svetainė" : "Live website"}: ${k.url}`, ""]);
}

function full(locale: Locale): string {
  const d = getDictionary(locale);
  const { plan, renewal, larger } = d.pricing;
  const en = locale !== "lt";
  const us = locale === "us";
  const lines: string[] = [];

  lines.push(en ? "# Evolvia: full fact sheet" : "# Evolvia: pilnas faktų lapas");
  lines.push("");
  lines.push(quote(getDictionary(locale).schema.who));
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
      lines.push("The client work so far is in England, Scotland, Wales and Lithuania.");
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

    others(locale).forEach((l) => lines.push(l));
    lines.push("## 3D websites");
    lines.push("");
    lines.push(worksList(locale));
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

    others(locale).forEach((l) => lines.push(l));
    lines.push("## 3D svetainės");
    lines.push("");
    lines.push(worksList(locale));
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
