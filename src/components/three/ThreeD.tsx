import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import { localizePath, type Locale } from "@/i18n/config";
import { Stage } from "./Stage";
import { say, works3d, type WorkSlug } from "./works";
import s from "./ThreeD.module.css";

/* A product page made in 3D: the product fills the screen, the scroll is its
   playhead, a few words stand beside it. The footer says plainly that the
   product is Evolvia's own invention. */

const face = Mona_Sans({ subsets: ["latin", "latin-ext"], display: "swap" });

const WORDS = {
  lt: {
    home: "Evolvia, į pradžią",
    all: "Visi darbai",
    ask: "Parašyti užklausą",
    note: "Šį gaminį sugalvojo Evolvia. Jo nusipirkti negalima, tai ne kliento užsakymas.",
    yours: "Tokį puslapį galime padaryti ir jūsų gaminiui.",
  },
  en: {
    home: "Evolvia, home",
    all: "All work",
    ask: "Send an enquiry",
    note: "Evolvia made this product up. It is not for sale and not a client commission.",
    yours: "We can make a page like this for your product.",
  },
} as const;

export function threeDMetadata(slug: WorkSlug, locale: Locale): Metadata {
  const w = works3d[slug];
  const title = `${say(w.name, locale)} · Evolvia`;
  const description = say(w.description, locale);
  return {
    title: { absolute: title },
    description,
    openGraph: { title, description, images: [{ url: `/3d/${slug}/og.jpg`, width: 1200, height: 630 }] },
  };
}

export function ThreeD({ slug, locale }: { slug: WorkSlug; locale: Locale }) {
  const w = works3d[slug];
  const c = WORDS[locale === "lt" ? "lt" : "en"];
  const dir = `/3d/${slug}`;
  const end = w.player.map[w.player.map.length - 1][0];
  return (
    <>
      <style>{`html,body{background:${w.ground}}`}</style>
      <Stage dir={dir} player={w.player} className={`${face.className} ${s.root}`}>
        <canvas className={s.canvas} role="img" aria-label={say(w.alt, locale)} style={{ "--first": `url(${dir}/first.webp)`, "--first-p": `url(${dir}/first-p.webp)`, "--still": `url(${dir}/poster.webp)` } as CSSProperties} />
        <header className={s.bar}>
          <a className={s.mark} href={localizePath("/", locale)} aria-label={c.home} />
          <a className={s.link} href={localizePath("/darbai", locale)}>
            {c.all}
          </a>
        </header>
        <main id="main" className={s.main} style={{ height: `${w.screens * 100}vh` }}>
          <div className={`${s.line} ${s.intro}`} data-at={`-1,${w.nameUntil}`}>
            <h1 className={s.name}>{say(w.name, locale)}</h1>
            <p className={s.lead}>{say(w.intro, locale)}</p>
          </div>
          {w.lines.map((l) => (
            <p key={l.text.en} className={s.line} data-at={l.at.join(",")} data-side={l.side} data-phone-pos={l.phone}>
              {say(l.text, locale)}
            </p>
          ))}
          {w.player.day ? <p className={s.clock} data-clock aria-hidden="true" /> : null}
          <div className={`${s.line} ${s.end}`} data-at={`${end - 0.05},99`} data-side={w.end.side}>
            <h2 className={s.endLine}>{say(w.end.text, locale)}</h2>
            {w.finishes ? (
              <div className={s.finishes} role="group" aria-label={say(w.end.text, locale)}>
                {w.finishes.map((f, i) => (
                  <button key={f.key} type="button" className={s.finish} data-finish={f.key} aria-pressed={i === 0}>
                    {say(f.name, locale)}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </main>
        <footer className={s.foot}>
          <p className={s.yours}>{c.yours}</p>
          <nav className={s.footLinks}>
            <a href={localizePath("/kontaktai", locale)}>{c.ask}</a>
            <a href={localizePath("/darbai", locale)}>{c.all}</a>
          </nav>
          <p className={s.note}>{c.note}</p>
        </footer>
      </Stage>
    </>
  );
}
