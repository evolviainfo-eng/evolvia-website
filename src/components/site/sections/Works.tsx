import { Arrow } from "@/components/site/ui/Primitives";
import { localizePath, type Locale } from "@/i18n/config";
import { works } from "@/components/site/copy/works";
import { WorkCard } from "./WorkCard";
import s from "./Works.module.css";

/* Darbai: the 3D work, after the clients. Used by the home page and by
   /darbai, which leaves out the link to itself. */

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

        <WorkCard locale={locale} />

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
