import { Arrow, Chapter, External, Window } from "@/components/site/ui/Primitives";
import { localizePath, type Locale } from "@/i18n/config";
import { HOME_CASES, ukCasesCopyFor, ukCasesFor, type UkCase } from "@/components/site/copy/uk-cases";
import s from "./Minerda.module.css";
import u from "./UkCases.module.css";

/* English home, client work: the UK counterpart of the Minerda band, in the
   same grammar (left chapter, then the client's real home page in a browser
   window with the phone on its corner and four captions beside it, then one
   quiet row with the domain, the case link and the live site). Two clients
   follow each other; the second mirrors the first, captions on the right,
   so the pair reads as two objects rather than a repeated row. The US site
   shows the same two clients in its own words (copy/uk-cases.ts). */
export function UkCases({ locale = "en" }: { locale?: Locale } = {}) {
  const c = ukCasesCopyFor(locale);
  const cases = ukCasesFor(locale).slice(0, HOME_CASES);
  return (
    <section id="clients" className={`sec ${s.band}`} data-tone="dark" aria-labelledby="clients-h">
      <div className="wrap">
        <Chapter
          id="clients-h"
          a={
            <>
              {c.titleA}
              <br />
            </>
          }
          b={c.titleB}
          lead={c.lead}
        />
      </div>

      {cases.map((k, i) => (
        <article key={k.slug} className={u.client} aria-labelledby={`client-${k.slug}`}>
          <CaseStory k={k} mirror={i % 2 === 1} />
          <div className="wrap">
            <div className={s.after} data-in="">
              <p className={s.client}>
                <span id={`client-${k.slug}`} className={u.name}>
                  {k.name}
                </span>{" "}
                · {k.nameB.replace(/\.$/, "")}
              </p>
              <div className={s.links}>
                <a className={`${s.link} ${s.quiet}`} href={localizePath(`/darbai/${k.slug}`, locale)}>
                  {c.caseLink}
                  <Arrow />
                </a>
                <a className={s.link} href={k.url} target="_blank" rel="noopener">
                  {c.openPrefix} {k.domain}
                  <External />
                  <span className="sr-only"> {c.newWindow}</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

function CaseStory({ k, mirror }: { k: UkCase; mirror: boolean }) {
  return (
    <div className={s.story}>
      <div className={`${s.stage} ${mirror ? u.mirror : ""}`}>
        <div className={s.side}>
          <div className={s.caps} data-stagger="0.08">
            {(k.captions ?? []).map((cap) => (
              <p key={cap.a} className={s.cap} data-in="">
                {cap.a} <span className="dim">{cap.b}</span>
              </p>
            ))}
          </div>
        </div>

        <div className={s.frame} data-scrub="">
          <div className={s.device}>
            <div className={s.winBox}>
              <Window className={s.win} address={k.domain}>
                <div className={s.screen}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, files are pre-sized */}
                  <img
                    className={s.page}
                    src={k.desktop.src}
                    width={k.desktop.width}
                    height={k.desktop.height}
                    alt={k.desktop.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </Window>
            </div>

            <div className={s.phone}>
              <div className={s.phScreen}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, files are pre-sized */}
                <img
                  className={s.page}
                  src={k.phone.src}
                  width={k.phone.width}
                  height={k.phone.height}
                  alt={k.phone.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className={s.island} aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
