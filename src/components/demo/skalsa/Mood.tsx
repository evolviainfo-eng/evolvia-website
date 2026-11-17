import type { Locale } from "@/i18n/config";
import { ScrollFilm } from "@/components/demo/film/ScrollFilm";
import ignite from "../../../../public/demo/skalsa/film/ignite/manifest.json";
import { getSkalsaCopy } from "./copy";

/** Evening, as a scroll film: a real slow-motion macro of a candle being lit
 *  (Pexels 7033609, Tima Miroshnichenko, Pexels licence), warm-graded to the
 *  page. Scrolling brings the flame to the wick; once it has caught and
 *  settled, the short story arrives in the corner, the way the still version
 *  had it. Reduced motion shows the settled flame with the text in place. */
export function Mood({ locale }: { locale: Locale }) {
  const copy = getSkalsaCopy(locale);
  const t = copy.mood;

  return (
    <ScrollFilm film={ignite} alt="" length={200} range={[0, 0.8]} still={1} focus={[0.47, 0.35]}>
      <div data-sk-tone="dark" className="absolute inset-0 text-[#F2EFEA]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(42,20,16,0.55),rgba(42,20,16,0)_45%)]"
        />
        <div
          className="absolute inset-x-0 bottom-0 px-[30px] pb-[40px] lg:left-1/2 lg:px-[60px] lg:pb-[60px]"
          style={{
            opacity: "max(var(--film-static, 0), min(1, calc((var(--p, 0) - 0.62) * 6)))",
            transform: "translateY(calc((1 - max(var(--film-static, 0), min(1, calc((var(--p, 0) - 0.62) * 6)))) * 16px))",
          }}
        >
          <h2 className="sk-serif text-[1.75rem] leading-[1.1]">{t.eyebrow}</h2>
          <p className="mt-4 max-w-[36ch] text-[1rem] leading-[1.55] text-pretty">{t.quote}</p>
          <a href="#katalogas" className="sk-link mt-6 inline-block">
            {copy.discover}
          </a>
        </div>
      </div>
    </ScrollFilm>
  );
}
