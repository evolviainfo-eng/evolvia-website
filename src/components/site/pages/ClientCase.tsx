import type { Metadata } from "next";
import { localizePath, type Locale } from "@/i18n/config";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { EnquiryLink, Footer, Nav } from "@/components/site/Chrome";
import { Arrow, Chapter, External } from "@/components/site/ui/Primitives";
import { ukCaseBySlug, ukCasesCopyFor, type UkCase } from "@/components/site/copy/uk-cases";
import { Device } from "./work/Device";
import s from "./MinerdaCase.module.css";
import cc from "./ClientCase.module.css";

/* /work/<slug> on the UK and US sites: a client case, English-language
   sites only (the Lithuanian site has Minerda instead; content/site.ts
   lists which page exists where). The US site gets the same two clients in
   its own words, marked as work in England (copy/uk-cases.ts).
   Built from copy/uk-cases.ts in the grammar of /darbai/minerda and on its
   stylesheet: written to be checkable rather than impressive, every
   screenshot is the client's real page and links to it.

   Sections: head (back link, h1, lead), the live home page on desktop and
   phone with the caption and the facts under it, the brief and what was
   built, the real pages, the closing line. Left chapters throughout; the
   closing is the one centred section. */

const pathOf = (slug: UkCase["slug"]) => `/darbai/${slug}`;

export function clientCaseMetadata(slug: UkCase["slug"], locale: Locale = "en"): Metadata {
  const k = ukCaseBySlug(slug, locale);
  return pageMetadata({ locale, title: k.page.metaTitle, description: k.page.metaDescription, path: pathOf(slug) });
}

export function ClientCase({ slug, locale = "en" }: { slug: UkCase["slug"]; locale?: Locale }) {
  const k = ukCaseBySlug(slug, locale);
  const c = ukCasesCopyFor(locale);
  const p = k.page;
  const path = pathOf(slug);
  const workHref = localizePath("/darbai", locale);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: c.crumbWork, path: "/darbai" },
          { name: k.name, path },
        ])}
      />
      <Nav path={path} />
      <main id="main">
        {/* ── Head ── */}
        <section className={s.head} data-tone="dark" aria-labelledby="case-h1">
          <div className="wrap">
            <a className={s.back} href={workHref}>
              <Arrow />
              {c.back}
            </a>
            <h1 id="case-h1" className={`t-hero ${s.h1}`} data-split="now">
              {p.titleA} <span className="dim">{p.titleB}</span>
            </h1>
            <p className={`t-lead ${s.lead}`} data-in="">
              {p.lead}
            </p>
          </div>
        </section>

        {/* ── The live home page ── */}
        <div className={s.hero} data-tone="dark">
          <div className="wrap">
            <figure className={s.heroFig}>
              <a className={s.shot} href={k.url} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true" data-in="fade">
                <Device address={k.domain} ratio="16 / 10" phoneFirst eager desktop={k.desktop} phone={k.phone} />
              </a>
              <figcaption className={s.caption} data-in="">
                {p.heroCaption}
              </figcaption>
            </figure>

            <dl className={s.facts} data-stagger="0.06">
              {p.facts.map((f) => (
                <div key={f.k} className={s.fact} data-in="">
                  <dt>{f.k}</dt>
                  <dd>
                    {f.href ? (
                      <a className={s.factLink} href={f.href} target="_blank" rel="noopener">
                        {f.v}
                        <External />
                        <span className="sr-only"> {c.newWindow}</span>
                      </a>
                    ) : (
                      f.v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* ── Brief and what was built ── */}
        <section className="sec" data-tone="dark" aria-labelledby="brief-h">
          <div className="wrap">
            <Chapter id="brief-h" a={p.brief.titleA} b={p.brief.titleB} lead={p.brief.lead} />

            <div className={s.built}>
              <div className={s.builtHead} data-in="">
                <h3 className="t-h3">{c.builtTitle}</h3>
                <p className={s.builtLead}>{c.builtLead}</p>
              </div>
              <ol className={s.list} data-stagger="0.05">
                {p.built.map((w) => (
                  <li key={w.title} className={s.item} data-in="">
                    <h4 className={s.itemTitle}>{w.title}</h4>
                    <p className={s.itemDetail}>{w.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── The real pages ── */}
        <section className="sec" data-tone="dark" aria-labelledby="pages-h">
          <div className="wrap">
            <Chapter id="pages-h" a={c.pagesTitleA} b={c.pagesTitleB} lead={p.pagesLead} />

            <div className={s.pages}>
              {p.pages.map((pg) => {
                const href = `${k.url}${pg.href ?? pg.path}`;
                return (
                  <figure key={pg.key} className={s.page} data-scrub="">
                    <a className={s.shot} href={href} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                      <Device address={`${k.domain}${pg.path === "/" ? "" : pg.path}`} ratio="16 / 10" desktop={pg.shot} />
                    </a>
                    <figcaption className={s.pageCap}>
                      <span>{pg.caption}</span>
                      <a className={s.pageLink} href={href} target="_blank" rel="noopener">
                        {c.open}
                        <span className="sr-only">
                          {" "}
                          {k.domain}
                          {pg.path} {c.newWindow}
                        </span>
                        <External />
                      </a>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Closing: fully centred ── */}
        <section className={`sec ${s.closing}`} data-tone="dark" aria-labelledby="result-h">
          <div className="wrap">
            <h2 id="result-h" className={`t-statement ${s.statement} ${cc.domainLine}`} data-words="">
              {k.domain} {c.resultA} <span className="dim">{c.resultB}</span>
            </h2>
            <div className={`actions ${s.resultActions}`} data-in="">
              <EnquiryLink className="btn btn-primary btn-lg" />
              <a className="btn btn-ghost btn-lg" href={k.url} target="_blank" rel="noopener">
                {c.openPrefix} {k.domain}
                <External />
                <span className="sr-only"> {c.newWindow}</span>
              </a>
            </div>
            <a className={s.all} href={workHref} data-in="">
              {c.all}
              <Arrow />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
