import type { Metadata } from "next";
import { displayHost, isEnglish, localizePath, type Locale } from "@/i18n/config";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { EnquiryLink, Footer, Nav } from "@/components/site/Chrome";
import { Arrow, Chapter, External } from "@/components/site/ui/Primitives";
import { minerdaWork, work } from "@/components/site/copy/work";
import { HOME_CASES, ukCasesCopyFor, ukCasesFor, type UkCase } from "@/components/site/copy/uk-cases";
import { Device } from "./work/Device";
import s from "./Work.module.css";

/* /darbai. The order is the argument: the sites real companies paid for
   and use come first, each on its own band with its real domain in the
   window (Minerda and TSP Statyba on the Lithuanian page; on the English
   ones the two home-page clients as bands, then six more in a grid); the four demo sites follow, each labelled Demo
   or Koncepcija, each with its real first screen, what it is, what to try
   in it and the link to try it. Then one centred closing line with the
   enquiry.

   Motion: headlines fade up once (data-split), small text enters once
   (data-in), the demo rows rise with the scroll (data-scrub). The first
   client window is on the first screen, so it only fades in once (a
   scrubbed panel there would sit half revealed until the visitor scrolls);
   the second client's window rises with the scroll like the demo rows. */

const PATH = "/darbai";

export function workMetadata(locale: Locale): Metadata {
  const c = work[locale];
  return pageMetadata({ locale, title: c.metaTitle, description: c.metaDescription, path: PATH });
}

export function Work({ locale }: { locale: Locale }) {
  const c = work[locale];
  const en = isEnglish(locale);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(locale, [{ name: c.crumb, path: PATH }])} />
      <Nav path={PATH} />
      <main id="main">
        {/* ── Page head: fully left, Linear chapter grammar ── */}
        <section className={s.head} data-tone="dark" aria-labelledby="darbai-h1">
          <div className="wrap">
            <header className={`chapter ${s.chapterHead}`}>
              <h1 id="darbai-h1" className={`t-hero ${s.h1}`} data-split="now">
                {c.titleA} <span className="dim">{c.titleB}</span>
              </h1>
              <p className={`t-lead chapter-lead ${s.lead}`} data-in="">
                {c.lead}
              </p>
            </header>
          </div>
        </section>

        {/* ── The client work. English-language sites: the two home-page
             clients as full bands, then the other six in a grid. Lithuanian
             site: Minerda, then TSP Statyba, both as full bands. ── */}
        {en ? (
          <>
            {ukCasesFor(locale)
              .slice(0, HOME_CASES)
              .map((k, i) => (
                <CaseBand key={k.slug} k={k} locale={locale} first={i === 0} />
              ))}
            <MoreClients cases={ukCasesFor(locale).slice(HOME_CASES)} locale={locale} />
          </>
        ) : (
          <>
            <ClientBlock
              id="minerda-h"
              first
              caseHref={localizePath("/darbai/minerda", locale)}
              site="https://minerda.lt"
              domain="minerda.lt"
              desktop={{ src: "/site/minerda-top.webp", width: 1680, height: 1050, alt: minerdaWork.altDesktop }}
              phone={{ src: "/site/minerda-top-m.webp", width: 600, height: 1300, alt: minerdaWork.altPhone }}
              label={minerdaWork.label}
              nameA={minerdaWork.nameA}
              nameB={minerdaWork.nameB}
              summary={minerdaWork.summary}
              caseLink={minerdaWork.caseLink}
              open={minerdaWork.open}
              newWindow={minerdaWork.newWindow}
              facts={minerdaWork.facts}
            />
            {ukCasesFor(locale).map((k) => (
              <CaseBand key={k.slug} k={k} locale={locale} first={false} />
            ))}
          </>
        )}

        {/* ── The four demo sites ── */}
        <section className={`sec ${s.demos}`} data-tone="dark" aria-labelledby="demos-h">
          <div className="wrap">
            <Chapter id="demos-h" a={c.demos.titleA} b={c.demos.titleB} lead={c.demos.lead} />

            <ol className={s.rows}>
              {c.demos.items.map((d) => {
                const href = localizePath(`/demo/${d.slug}`, locale);
                const shot = `/work/shot-${d.slug}${en ? "-en" : ""}`;
                const name = d.name.replace(/\.$/, "");
                return (
                  <li key={d.slug} className={s.row}>
                    <div className={s.text} data-in="">
                      <p className={s.label}>
                        {d.label} <span aria-hidden="true">·</span> {d.sector}
                      </p>
                      <h3 id={`demo-${d.slug}`} className={`t-h3 ${s.demoName}`}>
                        {d.name}
                      </h3>
                      <p className={s.tagline}>{d.tagline}</p>
                      <p className={s.try}>
                        {c.demos.tryLabel} <span className="dim">{d.feature}</span>
                      </p>
                      <ul className={s.scope}>
                        {d.scope.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                      <a className={`btn btn-ghost ${s.open}`} href={href}>
                        {c.demos.open} <span className={s.openName}>{name}</span>
                        <Arrow />
                      </a>
                    </div>
                    <a className={s.shot} href={href} tabIndex={-1} aria-hidden="true" data-scrub="">
                      <Device
                        address={`${displayHost(locale)}${localizePath(`/demo/${d.slug}`, locale)}`}
                        desktop={{ src: `${shot}.webp`, width: 1500, height: 938, alt: "" }}
                        phone={{ src: `${shot}-m.webp`, width: 360, height: 735, alt: "" }}
                      />
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ── Closing: fully centred ── */}
        <section className={`sec ${s.close}`} data-tone="dark" aria-labelledby="darbai-close">
          <div className="wrap">
            <h2 id="darbai-close" className={`t-h2 ${s.closeH}`} data-split="">
              <span className="ln">{c.close.lineA}</span> <span className="ln dim">{c.close.lineB}</span>
            </h2>
            <p className={`t-lead ${s.closeSub}`} data-in="">
              {c.close.sub}
            </p>
            <div className={`actions ${s.closeActions}`} data-in="">
              <EnquiryLink className="btn btn-primary btn-lg" />
              <a className="btn btn-ghost btn-lg" href={localizePath("/kainos", locale)}>
                {c.close.prices}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

type Shot = { src: string; width: number; height: number; alt: string };

/** A client case from copy/uk-cases.ts as a full band. */
function CaseBand({ k, locale, first }: { k: UkCase; locale: Locale; first: boolean }) {
  const c = ukCasesCopyFor(locale);
  return (
    <ClientBlock
      id={`${k.slug}-h`}
      first={first}
      ratio="16 / 10"
      caseHref={localizePath(`/darbai/${k.slug}`, locale)}
      site={k.url}
      domain={k.domain}
      desktop={k.desktop}
      phone={k.phone}
      label={k.label}
      nameA={k.nameA}
      nameB={k.nameB}
      summary={k.summary}
      caseLink={c.caseLink}
      open={`${c.openPrefix} ${k.domain}`}
      newWindow={c.newWindow}
      facts={k.facts ?? []}
    />
  );
}

/** The clients after the first two: a two-column grid, each with its real
 *  home page in a window (the phone on its corner), the label, the
 *  two-tone name, the summary, the case and the live site. The same pieces
 *  as a full band, at half the width. */
function MoreClients({ cases, locale }: { cases: readonly UkCase[]; locale: Locale }) {
  if (!cases.length) return null;
  const c = ukCasesCopyFor(locale);
  return (
    <section className={`sec ${s.more}`} data-tone="dark" aria-labelledby="more-clients-h">
      <div className="wrap">
        <Chapter id="more-clients-h" a={c.moreTitleA} b={c.moreTitleB} lead={c.moreLead || undefined} />
        <ul className={s.grid}>
          {cases.map((k) => {
            const caseHref = localizePath(`/darbai/${k.slug}`, locale);
            return (
              <li key={k.slug} className={s.tile} aria-labelledby={`${k.slug}-h`}>
                <a className={s.shot} href={caseHref} tabIndex={-1} aria-hidden="true" data-scrub="">
                  <Device address={k.domain} ratio="16 / 10" phoneFirst desktop={k.desktop} phone={k.phone} />
                </a>
                <div className={s.tileText} data-in="">
                  <p className={s.label}>{k.label}</p>
                  <h3 id={`${k.slug}-h`} className={`t-h3 ${s.tileName}`}>
                    {k.nameA} <span className="dim">{k.nameB}</span>
                  </h3>
                  <p className={s.tileSummary}>{k.summary}</p>
                  <div className={`actions ${s.tileActions}`}>
                    <a className={`btn btn-ghost ${s.open}`} href={caseHref}>
                      {c.caseLink}
                      <Arrow />
                    </a>
                    <a className={s.ext} href={k.url} target="_blank" rel="noopener">
                      {c.openPrefix} {k.domain}
                      <External />
                      <span className="sr-only"> {c.newWindow}</span>
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** One client: the real home page in a window with the phone on its
 *  corner (on a phone, the phone alone), the label and two-tone name, the
 *  summary with the case and the live site, and four facts. */
function ClientBlock({
  id,
  first,
  ratio = "16 / 9",
  caseHref,
  site,
  domain,
  desktop,
  phone,
  label,
  nameA,
  nameB,
  summary,
  caseLink,
  open,
  newWindow,
  facts,
}: {
  id: string;
  first: boolean;
  /** The window screen's ratio: Minerda's crop is 16 / 9; the UK
   *  screenshots are a whole 16 / 10 first screen, buttons included. */
  ratio?: string;
  caseHref: string;
  site: string;
  domain: string;
  desktop: Shot;
  phone: Shot;
  label: string;
  nameA: string;
  nameB: string;
  summary: string;
  caseLink: string;
  open: string;
  newWindow: string;
  facts: ReadonlyArray<{ a: string; b: string }>;
}) {
  return (
    <section className={`sec ${s.case}`} data-tone="dark" aria-labelledby={id}>
      <div className="wrap">
        <a
          className={s.shot}
          href={caseHref}
          tabIndex={-1}
          aria-hidden="true"
          data-in={first ? "fade" : undefined}
          data-scrub={first ? undefined : ""}
        >
          <Device address={domain} ratio={ratio} phoneFirst eager={first} desktop={desktop} phone={phone} />
        </a>

        <div className={s.caseMeta}>
          <div className={s.caseName} data-in="">
            <p className={s.label}>{label}</p>
            <h2 id={id} className="t-h2">
              {nameA} <span className="dim">{nameB}</span>
            </h2>
          </div>
          <div className={s.caseSide} data-in="">
            <p className="t-lead">{summary}</p>
            <div className={`actions ${s.caseActions}`}>
              <a className="btn btn-primary btn-lg" href={caseHref}>
                {caseLink}
                <Arrow />
              </a>
              <a className={s.ext} href={site} target="_blank" rel="noopener">
                {open}
                <External />
                <span className="sr-only"> {newWindow}</span>
              </a>
            </div>
          </div>
        </div>

        <ul className={s.facts} data-stagger="0.06">
          {facts.map((f) => (
            <li key={f.a} className={s.fact} data-in="">
              {f.a} <span className="dim">{f.b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
