import type { CSSProperties } from "react";
import { Arrow } from "@/components/site/ui/Primitives";
import { localizePath, type Locale } from "@/i18n/config";
import { card, cardTall, works } from "@/components/site/copy/works";
import blur from "@/components/site/copy/blur.json";
import s from "./Works.module.css";

/* Darbai: the four 3D works, pictures only. The sunglasses wide across the top
   (21:9, on a phone 4:5), the other three upright in a row under it (4:5; on
   a phone one below the other). The name and one line under each picture;
   the whole of it is the link to the work. Used by the home page and by
   /darbai, which leaves out the link to itself.

   The pictures stand still and never fade in; a blurred stand-in is under
   each one while it loads. */

const soft = blur as Record<string, string>;

export function Works({ locale = "lt", more = true }: { locale?: Locale; more?: boolean } = {}) {
  const c = works[locale];
  return (
    <section id="darbai" className="sec" data-tone="dark" aria-labelledby="darbai-h">
      <div className="wrap">
        <header className={s.head}>
          <h2 id="darbai-h" className="t-h2" data-split>
            {c.titleA}{" "}
            <br />
            <span className="dim">{c.titleB}</span>
          </h2>
        </header>

        <div className={s.grid}>
          {c.items.map((w) => {
            const tall = cardTall(w.slug);
            const wide = tall !== card(w.slug);
            const vars = {
              "--soft": `url("${soft[card(w.slug)]}")`,
              "--soft-m": `url("${soft[tall]}")`,
            } as CSSProperties;
            return (
              <a key={w.slug} className={`${s.card} ${wide ? s.wide : ""}`} href={localizePath(`/demo/${w.slug}`, locale)}>
                <span className={s.shot} style={vars}>
                  <picture>
                    {wide ? <source media="(max-width: 767px)" srcSet={tall} /> : null}
                    <img src={card(w.slug)} alt="" loading="lazy" decoding="async" />
                  </picture>
                </span>
                <h3 className={s.line}>
                  {w.name} <span className="dim">{w.line}</span>
                </h3>
              </a>
            );
          })}
        </div>

        {more ? (
          <p className={s.more} data-in>
            <a className={s.moreLink} href={localizePath("/darbai", locale)}>
              {c.more}
              <Arrow />
            </a>
          </p>
        ) : null}
      </div>
    </section>
  );
}
