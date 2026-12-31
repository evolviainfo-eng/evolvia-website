import type { CSSProperties } from "react";
import { Arrow, Chapter, External } from "@/components/site/ui/Primitives";
import { localizePath, type Locale } from "@/i18n/config";
import { clientsCopy, clientTiles } from "@/components/site/copy/clients";
import blur from "@/components/site/copy/blur.json";
import s from "./Clients.module.css";

/* Home, the rest of the clients: under the lead band (Minerda, or the two UK
   clients), on the same ground, one grid of real home pages from Lithuania,
   the UK and the USA. Each tile is the picture, the name and one line with the trade
   and the place. Three across on the English-language sites (nine); on the
   Lithuanian one (ten) two large ones, then four across. Below 1024 px the pictures are the
   phone pages, cropped to 4:5; on a phone two across, and an odd first tile
   takes the whole row with its desktop page.

   The pictures do not fade in: a blurred stand-in (copy/blur.json) is there
   from the start and the picture lands on top of it. */

const soft = blur as Record<string, string>;

export function Clients({ locale }: { locale: Locale }) {
  const c = clientsCopy[locale];
  const tiles = clientTiles(locale);
  const odd = tiles.length % 2 === 1;
  return (
    <section
      id={locale === "lt" ? "klientai" : "all-clients"}
      className={`sec ${s.band}`}
      data-tone="dark"
      aria-labelledby="all-clients-h"
    >
      <div className="wrap">
        <Chapter
          id="all-clients-h"
          a={
            <>
              {c.titleA}{" "}
              <br />
            </>
          }
          b={c.titleB}
        />
        <ul className={s.grid} data-cols={locale === "lt" ? 4 : 3}>
          {tiles.map((t, i) => {
            const wide = odd && i === 0;
            const big = locale === "lt" && i < 2;
            const link = t.casePath
              ? { href: localizePath(t.casePath, locale) }
              : { href: t.url, target: "_blank", rel: "noopener" };
            const vars = {
              "--soft": `url("${soft[t.desktop.src]}")`,
              "--soft-m": `url("${soft[wide ? t.desktop.src : t.phone.src]}")`,
              "--crop": t.crop,
            } as CSSProperties;
            return (
              <li key={t.key} className={wide ? s.wide : big ? s.big : undefined}>
                <a className={s.tile} {...link}>
                  <span className={s.shot} style={vars}>
                    <picture>
                      {wide ? <source media="(max-width: 719px)" srcSet={t.desktop.src} /> : null}
                      {big ? <source media="(min-width: 720px)" srcSet={t.desktop.src} /> : null}
                      <source media="(max-width: 1023px)" srcSet={t.phone.src} />
                      <img src={t.desktop.src} alt="" loading="lazy" decoding="async" />
                    </picture>
                  </span>
                  <h3 className={s.name}>
                    <span>{t.name}</span>
                    {t.casePath ? <Arrow /> : <External />}
                  </h3>
                  <p className={s.line}>{t.line}</p>
                  {t.casePath ? null : <span className="sr-only">{c.newWindow}</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
