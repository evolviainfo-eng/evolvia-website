"use client";

/**
 * ScrollFilm: a short film played by the scroll position, the way Apple's
 * product pages do it. Scroll down and the film runs forward, scroll up and
 * it rewinds. The film is a sequence of WebP frames drawn to a canvas inside
 * a sticky stage; nothing plays on its own and nothing re-renders React while
 * you scroll.
 *
 * 1. Make the frames (once per film, from the Higgsfield mp4):
 *
 *      node scripts/film/frames.mjs --in hero.mp4 --out public/demo/forma/film/hero
 *      node scripts/film/frames.mjs --in hero-9x16.mp4 --out public/demo/forma/film/hero --variant m
 *      (or, with only the 16:9 clip:  --variant m --focus 0.55,0.5)
 *
 *    That writes d/0001.webp…, m/0001.webp…, poster.jpg, poster-m.jpg and
 *    manifest.json. Add --fit to bring a set under budget (7 MB d, 3.5 MB m).
 *
 * 2. Import the manifest (static JSON, so the poster and the blurred
 *    placeholder are in the server HTML) and render the film as a direct
 *    child of <main>. It renders its own <section>.
 *
 * Props
 *   film        the imported manifest.json                       (required)
 *   alt         poster alt text; "" when the overlay says it all (required)
 *   length      track height in svh, default 220, capped at 280. The film
 *               plays while the stage is pinned: length minus one screen.
 *   range       [from, to] part of that progress the film plays over,
 *               default [0, 1]. [0, 0.8] leaves the last frame resting for
 *               the final fifth.
 *   focus       desktop focal point [x, y] in 0..1, default [0.5, 0.5]
 *   focusPhone  phone focal point, default = focus
 *   top         sticky offset, default "var(--demo-bar-h, 0px)" (under the
 *               honesty bar). The stage is 100svh minus this.
 *   priority    hero: eager, high-priority poster and frames fetched at
 *               once. Otherwise frames load within 1.5 viewports.
 *   still       reduced motion shows this point of the film (0..1) as a
 *               still, default 0 (the poster). --p is set to it as well.
 *   ease        per-frame catch-up toward the scroll position at 60 fps,
 *               default 0.3. Lower is softer and lags more.
 *   onProgress  (p) => void, called on every change. Prefer --p in CSS.
 *   children    the overlay, absolutely positioned over the stage.
 *
 * --p and --film-static
 *   The root carries --p, 0 when the stage pins and 1 when it lets go,
 *   written every frame while it changes. Animate the overlay with it in CSS,
 *   using opacity and transform only (they never trigger layout).
 *   When the film does not play (reduced motion: no pin, no canvas; or no
 *   JS) --p is `still` (no JS: 0) and --film-static is 1, otherwise 0. An
 *   overlay that only appears later in the film should use it, so it is
 *   still shown when nothing plays:
 *     opacity: max(var(--film-static), calc((var(--p) - 0.4) * 5));
 *
 * Example: a hero film whose headline fades out as --p goes from 0 to 0.25.
 *
 *   // FormaHero.tsx
 *   import heroFilm from "../../../../public/demo/forma/film/hero/manifest.json";
 *   import { ScrollFilm } from "@/components/demo/film/ScrollFilm";
 *   import s from "./FormaHero.module.css";
 *
 *   <main>
 *     <ScrollFilm film={heroFilm} alt="" priority length={240} focus={[0.5, 0.6]}>
 *       <div className={s.copy}>
 *         <h1 className={s.title}>Houses drawn around the light</h1>
 *       </div>
 *     </ScrollFilm>
 *     …
 *   </main>
 *
 *   // FormaHero.module.css: opacity is 1 at --p 0 and 0 from --p 0.25 on
 *   // (opacity clamps itself), and the title drifts up 40px meanwhile.
 *   .copy  { position: absolute; inset: auto 0 0; padding: 0 24px 48px; }
 *   .title {
 *     opacity: calc(1 - var(--p) * 4);
 *     translate: 0 calc(min(var(--p), 0.25) * -160px);
 *     will-change: opacity, translate;
 *   }
 *
 * Behaviour
 *   - Server HTML (and no JS) shows the poster: phone and desktop sources in
 *     a <picture>, object-fit cover at the focal point, over a blurred
 *     placeholder. Without JS the track collapses to one screen.
 *   - The canvas fades in over the poster once its first frame is decoded.
 *   - Phone set below 768px wide or in portrait; Save-Data plays every 2nd
 *     frame.
 *   - Lenis is supported (window.__lenis): it moves the real scroll
 *     position, and its own value is read without a layout read.
 *   - ?filmdebug in the URL exposes window.__filmDebug[name]: live bitmaps,
 *     decodes, frames loaded, the frame on screen and the one wanted.
 *   - Do not put the film inside an element with overflow hidden or auto
 *     (use overflow: clip); the pin would stick to that element instead.
 */

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import {
  FilmEngine,
  PHONE_QUERY,
  frameUrl,
  type FilmManifest,
  type FilmVariant,
} from "./engine";
import styles from "./ScrollFilm.module.css";

export type { FilmManifest, FilmVariant };

export type ScrollFilmProps = {
  film: FilmManifest;
  alt: string;
  length?: number | string;
  range?: readonly [number, number];
  focus?: readonly [number, number];
  focusPhone?: readonly [number, number];
  top?: string;
  priority?: boolean;
  still?: number;
  ease?: number;
  onProgress?: (p: number) => void;
  children?: ReactNode;
  id?: string;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
};

const REDUCED = "(prefers-reduced-motion: reduce)";

function trackLength(length: number | string | undefined): number {
  const n =
    typeof length === "number" ? length : length ? parseFloat(String(length)) : 220;
  return Math.min(280, Math.max(100, Number.isFinite(n) ? n : 220));
}

export function ScrollFilm({
  film,
  alt,
  length,
  range = [0, 1],
  focus = [0.5, 0.5],
  focusPhone,
  top = "var(--demo-bar-h, 0px)",
  priority = false,
  still = 0,
  ease = 0.3,
  onProgress,
  children,
  id,
  className,
  style,
  "aria-label": ariaLabel,
}: ScrollFilmProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(onProgress);

  useEffect(() => {
    progressRef.current = onProgress;
  }, [onProgress]);

  const d = (film.d ?? film.m) as FilmVariant;
  const m = film.d ? film.m : undefined;
  const [r0, r1] = range;
  const [fx, fy] = focus;
  const [fxm, fym] = focusPhone ?? focus;

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const media = mediaRef.current;
    const canvas = canvasRef.current;
    if (!root || !stage || !media || !canvas) return;

    const reduced = window.matchMedia(REDUCED);
    let engine: FilmEngine | null = null;
    const sync = () => {
      if (reduced.matches) {
        engine?.destroy();
        engine = null;
        return;
      }
      if (engine) return;
      try {
        engine = new FilmEngine({ root, stage, media, canvas }, film, {
          range: [r0, r1],
          ease,
          priority,
          focus: [fx, fy],
          focusPhone: [fxm, fym],
          onProgress: (p) => progressRef.current?.(p),
          debug: /[?&]filmdebug(?:[=&]|$)/.test(window.location.search),
        });
      } catch (err) {
        // No canvas or no manifest: the poster stays, which is a fine page.
        if (process.env.NODE_ENV !== "production") console.warn(err);
        engine = null;
      }
    };
    sync();
    const legacy = typeof reduced.addEventListener !== "function";
    if (legacy) reduced.addListener(sync);
    else reduced.addEventListener("change", sync);
    return () => {
      if (legacy) reduced.removeListener(sync);
      else reduced.removeEventListener("change", sync);
      engine?.destroy();
    };
  }, [film, r0, r1, ease, priority, fx, fy, fxm, fym]);

  const stillIndex = (v: FilmVariant) => Math.round(Math.min(1, Math.max(0, still)) * (v.count - 1));

  const rootStyle = {
    ...style,
    "--film-len": trackLength(length),
    "--film-top": top,
    "--film-still": Math.min(1, Math.max(0, still)),
    "--fx": fx,
    "--fy": fy,
    "--fxm": fxm,
    "--fym": fym,
    ...(d.blur ? { "--film-blur-d": `url("${d.blur}")` } : null),
    ...(m?.blur ? { "--film-blur-m": `url("${m.blur}")` } : null),
  } as CSSProperties;

  /* No JS: one screen with the poster, like reduced motion. */
  const noJs = `.${styles.root}{height:auto;--film-static:1}.${styles.stage}{position:relative;top:auto}.${styles.media}{height:100%}.${styles.canvas}{display:none}`;

  return (
    <section
      ref={rootRef}
      id={id}
      className={className ? `${styles.root} ${className}` : styles.root}
      style={rootStyle}
      aria-label={ariaLabel}
      data-film={film.name ?? ""}
    >
      <noscript>
        <style>{noJs}</style>
      </noscript>
      <div ref={stageRef} className={styles.stage}>
        <div ref={mediaRef} className={styles.media}>
          <picture>
            {m && <source media={PHONE_QUERY} type={`image/${m.ext}`} srcSet={frameUrl(m, 0)} />}
            {m?.poster && <source media={PHONE_QUERY} srcSet={m.poster} />}
            <source type={`image/${d.ext}`} srcSet={frameUrl(d, 0)} />
            <img
              className={styles.poster}
              src={d.poster ?? frameUrl(d, 0)}
              alt={alt}
              width={d.width}
              height={d.height}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              decoding="async"
            />
          </picture>
          {still > 0 && (
            <picture className={styles.still}>
              {m && (
                <source
                  media={PHONE_QUERY}
                  type={`image/${m.ext}`}
                  srcSet={frameUrl(m, stillIndex(m))}
                />
              )}
              <img
                src={frameUrl(d, stillIndex(d))}
                alt=""
                width={d.width}
                height={d.height}
                loading="lazy"
                decoding="async"
              />
            </picture>
          )}
          <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
        </div>
        {children != null && <div className={styles.overlay}>{children}</div>}
      </div>
    </section>
  );
}
