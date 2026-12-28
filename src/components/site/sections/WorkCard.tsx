import type { CSSProperties } from "react";
import { localizePath, type Locale } from "@/i18n/config";
import { card, cardTall, WORK_PATH, works } from "@/components/site/copy/works";
import blur from "@/components/site/copy/blur.json";
import s from "./Works.module.css";

/* The 3D work: one wide picture (21:9, on a phone 4:5) with its name and one
   line under it; the whole of it is the link. The picture stands still and
   never fades in; a blurred stand-in is under it while it loads. */

const soft = blur as Record<string, string>;
const vars = { "--soft": `url("${soft[card]}")`, "--soft-m": `url("${soft[cardTall]}")` } as CSSProperties;

export function WorkCard({ locale }: { locale: Locale }) {
  const c = works[locale];
  return (
    <a className={s.card} href={localizePath(WORK_PATH, locale)}>
      <span className={s.shot} style={vars}>
        <picture>
          <source media="(max-width: 767px)" srcSet={cardTall} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={card} alt="" loading="lazy" decoding="async" />
        </picture>
      </span>
      <h3 className={s.line}>
        {c.name} <span className="dim">{c.line}</span>
      </h3>
    </a>
  );
}
