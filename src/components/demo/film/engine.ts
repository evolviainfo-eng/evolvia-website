/* The imperative half of <ScrollFilm>: scroll progress, frame loading,
 * on-demand decoding and canvas drawing. No React in here, so nothing on the
 * scroll path can cause a re-render. See ScrollFilm.tsx for the API.
 *
 * Memory model
 *   Every frame is kept as its compressed WebP Blob (about 30 to 70 KB). Only
 *   a small window of frames around the playhead is decoded into ImageBitmaps
 *   (16 on a laptop, 10 on a phone), prefetched in the scroll direction and
 *   closed as soon as they fall out of the window. 120 decoded 1600x900
 *   frames would be about 700 MB; the window is about 90 MB, and nothing at
 *   all once the film is more than half a viewport away (the downloaded
 *   Blobs stay, so coming back only costs a few decodes).
 *
 * Threads
 *   Frames are fetched and decoded in a small Web Worker (createImageBitmap
 *   there, bitmap transferred back), so a decode can never block a scroll
 *   frame, whichever browser it is. Without worker decoding the same store
 *   runs on the main thread (createImageBitmap, or <img> + decode()).
 */

export type FilmVariant = {
  /** Frames in the folder: 0001.webp to count. */
  count: number;
  width: number;
  height: number;
  /** Public URL of the folder holding the frames. */
  path: string;
  ext: string;
  /** Digits in the file names (4 means 0001.webp). */
  pad?: number;
  /** JPEG of the first frame, for browsers without WebP. */
  poster?: string;
  /** Tiny blurred first frame as a data URI, painted before anything loads. */
  blur?: string;
  bytes?: number;
  /** Content hash of the set. Frame URLs carry it as ?v=, so the files can
   *  be cached as immutable and a regenerated film is never mixed with an
   *  old one from the cache. */
  rev?: string;
};

export type FilmManifest = {
  version: number;
  name?: string;
  poster?: string;
  /** Desktop set (landscape). */
  d?: FilmVariant;
  /** Phone set (portrait). */
  m?: FilmVariant;
};

/** When the phone set plays: narrow or portrait. The poster's <source media>
 *  uses the same string, so the poster and the frames always agree. */
export const PHONE_QUERY = "(max-width: 767px), (orientation: portrait)";

export function frameUrl(v: FilmVariant, i: number): string {
  const file = `${v.path}/${String(i + 1).padStart(v.pad ?? 4, "0")}.${v.ext}`;
  return v.rev ? `${file}?v=${v.rev}` : file;
}

export function pickVariant(film: FilmManifest, phone: boolean): FilmVariant {
  const v = phone ? (film.m ?? film.d) : (film.d ?? film.m);
  if (!v) throw new Error("ScrollFilm: the manifest has neither a d nor an m set");
  return v;
}

/* ------------------------------------------------------------------ */
/* Frame sources                                                       */
/* ------------------------------------------------------------------ */

type Frame = { img: CanvasImageSource; w: number; h: number; close: () => void };

type SourceEvents = {
  loaded: (i: number) => void;
  /** This source cannot work in this browser; fall back to the next one. */
  failed: () => void;
};

interface Source {
  readonly kind: "worker" | "main";
  /** Starts fetching, in this order (frame indices). */
  load(order: number[]): void;
  decode(i: number): Promise<Frame | null>;
  dispose(): void;
}

function bitmapFrame(b: ImageBitmap): Frame {
  return { img: b, w: b.width, h: b.height, close: () => b.close() };
}

/* Runs in the worker. Plain ES5-ish on purpose: it is shipped as a string
   and never passes through the bundler. Absolute URLs only (a blob: worker
   cannot resolve relative ones). */
const WORKER_SRC = `"use strict";
var base="",pad=4,ext="webp",rev="",conc=6,queue=[],active=0,blobs=[];
function url(i){var s=String(i+1);while(s.length<pad)s="0"+s;return base+"/"+s+"."+ext+(rev?"?v="+rev:"");}
function pump(){
  while(active<conc&&queue.length){
    var i=queue.shift();
    if(blobs[i])continue;
    active++;
    get(i);
  }
}
function get(i){
  var init={credentials:"same-origin"};
  if(i!==0)init.priority="low";
  fetch(url(i),init).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.blob();})
  .then(function(b){blobs[i]=b;postMessage({t:"loaded",i:i});},function(){postMessage({t:"error",i:i});})
  .then(function(){active--;pump();});
}
onmessage=function(e){
  var m=e.data;
  if(m.t==="init"){base=m.base;pad=m.pad;ext=m.ext;rev=m.rev||"";conc=m.conc;
    postMessage({t:"ready",ok:typeof createImageBitmap==="function"});}
  else if(m.t==="load"){queue=m.order.slice();pump();}
  else if(m.t==="decode"){
    var b=blobs[m.i];
    if(!b){postMessage({t:"frame",id:m.id,b:null});return;}
    createImageBitmap(b).then(function(bmp){
      try{postMessage({t:"frame",id:m.id,b:bmp},[bmp]);}
      catch(err){bmp.close();postMessage({t:"noTransfer"});}
    },function(){postMessage({t:"frame",id:m.id,b:null});});
  }
};`;

class WorkerSource implements Source {
  readonly kind = "worker" as const;
  private worker: Worker;
  private url: string;
  private seq = 0;
  private waiting = new Map<number, (f: Frame | null) => void>();
  private dead = false;

  constructor(v: FilmVariant, conc: number, private ev: SourceEvents) {
    this.url = URL.createObjectURL(new Blob([WORKER_SRC], { type: "text/javascript" }));
    try {
      this.worker = new Worker(this.url);
    } catch (e) {
      URL.revokeObjectURL(this.url);
      throw e;
    }
    this.worker.onmessage = (e: MessageEvent) => this.onMessage(e.data);
    this.worker.onerror = (e) => {
      e.preventDefault();
      this.fail();
    };
    this.worker.postMessage({
      t: "init",
      base: new URL(v.path, window.location.href).href,
      pad: v.pad ?? 4,
      ext: v.ext,
      rev: v.rev ?? "",
      conc,
    });
  }

  private onMessage(m: { t: string; i?: number; id?: number; ok?: boolean; b?: ImageBitmap | null }) {
    if (m.t === "loaded" && m.i !== undefined) this.ev.loaded(m.i);
    else if (m.t === "frame" && m.id !== undefined) {
      const resolve = this.waiting.get(m.id);
      this.waiting.delete(m.id);
      if (!resolve || this.dead) m.b?.close();
      else resolve(m.b ? bitmapFrame(m.b) : null);
    } else if ((m.t === "ready" && !m.ok) || m.t === "noTransfer") this.fail();
  }

  private fail() {
    if (!this.dead) this.ev.failed();
  }

  load(order: number[]) {
    this.worker.postMessage({ t: "load", order });
  }

  decode(i: number): Promise<Frame | null> {
    if (this.dead) return Promise.resolve(null);
    const id = ++this.seq;
    return new Promise((resolve) => {
      this.waiting.set(id, resolve);
      this.worker.postMessage({ t: "decode", i, id });
    });
  }

  dispose() {
    this.dead = true;
    this.worker.terminate();
    URL.revokeObjectURL(this.url);
    for (const resolve of this.waiting.values()) resolve(null);
    this.waiting.clear();
  }
}

class MainSource implements Source {
  readonly kind = "main" as const;
  private blobs: (Blob | undefined)[] = [];
  private queue: number[] = [];
  private active = 0;
  private dead = false;
  private abort = typeof AbortController === "function" ? new AbortController() : null;

  constructor(
    private v: FilmVariant,
    private conc: number,
    private ev: SourceEvents,
  ) {}

  load(order: number[]) {
    this.queue = order.slice();
    this.pump();
  }

  private pump() {
    while (!this.dead && this.active < this.conc && this.queue.length) {
      const i = this.queue.shift()!;
      if (this.blobs[i]) continue;
      this.active++;
      fetch(frameUrl(this.v, i), { credentials: "same-origin", signal: this.abort?.signal })
        .then((r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.blob();
        })
        .then(
          (b) => {
            if (this.dead) return;
            this.blobs[i] = b;
            this.ev.loaded(i);
          },
          () => {},
        )
        .then(() => {
          this.active--;
          this.pump();
        });
    }
  }

  decode(i: number): Promise<Frame | null> {
    const b = this.blobs[i];
    if (!b || this.dead) return Promise.resolve(null);
    if (typeof createImageBitmap === "function") {
      return createImageBitmap(b).then(bitmapFrame, () => null);
    }
    const url = URL.createObjectURL(b);
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    const ready: Promise<void> =
      typeof img.decode === "function"
        ? img.decode()
        : new Promise((res, rej) => {
            img.onload = () => res();
            img.onerror = rej;
          });
    return ready.then(
      () => {
        URL.revokeObjectURL(url);
        return {
          img,
          w: img.naturalWidth,
          h: img.naturalHeight,
          close: () => {
            img.removeAttribute("src");
          },
        };
      },
      () => {
        URL.revokeObjectURL(url);
        return null;
      },
    );
  }

  dispose() {
    this.dead = true;
    this.abort?.abort();
    this.blobs = [];
    this.queue = [];
  }
}

/* ------------------------------------------------------------------ */
/* Engine                                                              */
/* ------------------------------------------------------------------ */

export type EngineOptions = {
  /** Part of the track progress the film plays over. */
  range: [number, number];
  /** Per-frame lerp toward the scroll target at 60 fps (0..1). */
  ease: number;
  /** Fetch frames at once instead of when the track comes near. */
  priority: boolean;
  /** Cover-fit focal points (0..1), desktop and phone. */
  focus: [number, number];
  focusPhone: [number, number];
  onProgress?: (p: number) => void;
  debug?: boolean;
};

type Elements = {
  root: HTMLElement;
  stage: HTMLElement;
  media: HTMLElement;
  canvas: HTMLCanvasElement;
};

export type FilmDebug = {
  name: string;
  variant: "d" | "m";
  source: string;
  count: number;
  loaded: number;
  live: number;
  maxLive: number;
  decodes: number;
  evictions: number;
  draws: number;
  want: number;
  drawn: number;
  p: number;
  start: number;
  dist: number;
  canvas: string;
};

/** Frames start downloading within 1.5 viewports, and are decoded (and kept
 *  decoded) only within half a viewport, where the stage can actually pin. */
const LOAD_MARGIN = "150% 0px 150% 0px";
const NEAR_MARGIN = "50% 0px 50% 0px";
const LOAD_CONCURRENCY = 6;

type Lenisish = { animatedScroll?: number };

function scrollTop(): number {
  // Lenis moves the real scroll position, but its own value needs no layout
  // read, and it is already up to date when this frame's callbacks run.
  const l = (window as unknown as { __lenis?: Lenisish }).__lenis;
  return l && typeof l.animatedScroll === "number" ? l.animatedScroll : window.scrollY;
}

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

function onChange(mq: MediaQueryList, fn: () => void): () => void {
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }
  mq.addListener(fn);
  return () => mq.removeListener(fn);
}

/** content-visibility:auto on an ancestor replaces the whole track with a
 *  1200px placeholder whenever it is off screen, so the page height jumps
 *  and the pin starts in the wrong place. The module CSS already exempts the
 *  film's own section; this catches a wrapper section. */
function unblockAncestors(root: HTMLElement) {
  for (let el = root.parentElement; el && el !== document.body; el = el.parentElement) {
    const cs = getComputedStyle(el);
    if ((cs as CSSStyleDeclaration & { contentVisibility?: string }).contentVisibility === "auto") {
      el.style.setProperty("content-visibility", "visible");
      el.style.setProperty("contain-intrinsic-size", "none");
    }
    if (process.env.NODE_ENV !== "production") {
      const o = `${cs.overflowX} ${cs.overflowY}`;
      if (/hidden|auto|scroll/.test(o))
        console.warn(
          `ScrollFilm: an ancestor has overflow ${o}; position:sticky pins to it instead of the page. Use overflow: clip.`,
          el,
        );
    }
  }
}

export class FilmEngine {
  private ctx: CanvasRenderingContext2D;
  private phoneMq: MediaQueryList;
  private v: FilmVariant;
  private phone: boolean;

  /* Playable slots: frame index per slot (every 2nd frame under Save-Data). */
  private slots: number[] = [];
  private slotOf: Int32Array = new Int32Array(0);
  private loaded: Uint8Array = new Uint8Array(0);
  private loadedCount = 0;

  private source: Source | null = null;
  private workerFailed = false;
  private loadRequested = false;
  private gen = 0;

  /* Decoded window. */
  private cache = new Map<number, Frame>();
  private inflight = new Set<number>();
  private cap: number;
  private ahead: number;
  private back: number;
  private maxInflight: number;

  /* Geometry. */
  private start = 0;
  private dist = 1;
  private boxW = 0;
  private boxH = 0;
  private dpr = 1;
  private bw = 0;
  private bh = 0;
  private fitDirty = true;

  /* Playhead: progress, eased slot position and its target. */
  private p = -1;
  private f = 0;
  private target = 0;
  private want = -1;
  private drawn = -1;
  private dir = 1;
  private shown = false;

  /* Loop. */
  private raf = 0;
  private lastT = 0;
  private idle = 0;
  private near = false;
  private dead = false;

  private ioLoad: IntersectionObserver | null = null;
  private ioNear: IntersectionObserver | null = null;
  private ro: ResizeObserver | null = null;
  private offPhone: () => void;
  private revealTimer = 0;
  private dbg: FilmDebug | null = null;

  constructor(
    private el: Elements,
    private film: FilmManifest,
    private o: EngineOptions,
  ) {
    const ctx = el.canvas.getContext("2d", { alpha: false });
    if (!ctx) throw new Error("ScrollFilm: no 2D canvas");
    this.ctx = ctx;

    this.phoneMq = window.matchMedia(PHONE_QUERY);
    this.phone = this.phoneMq.matches;
    this.v = pickVariant(film, this.phone);
    this.offPhone = onChange(this.phoneMq, this.onPhoneChange);

    // A phone gets a smaller window: less memory, and its frames are smaller.
    const small = this.phone || window.innerWidth < 768;
    this.cap = small ? 10 : 16;
    this.back = small ? 2 : 3;
    this.ahead = this.cap - this.back - 1;
    this.maxInflight = small ? 2 : 3;

    if (o.debug) {
      const w = window as unknown as { __filmDebug?: Record<string, FilmDebug> };
      w.__filmDebug ??= {};
      const name = el.root.id || film.name || "film";
      this.dbg = {
        name,
        variant: "d",
        source: "none",
        count: 0,
        loaded: 0,
        live: 0,
        maxLive: 0,
        decodes: 0,
        evictions: 0,
        draws: 0,
        want: -1,
        drawn: -1,
        p: 0,
        start: 0,
        dist: 0,
        canvas: "",
      };
      w.__filmDebug[name] = this.dbg;
    }

    unblockAncestors(el.root);
    this.buildSlots();
    this.measure();
    this.boxW = el.media.clientWidth;
    this.boxH = el.media.clientHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Start on the right frame (a reload mid-page restores the scroll).
    this.p = this.progressAt(scrollTop());
    this.f = this.target = this.targetFor(this.p);
    this.p = -1; // so the first tick writes --p

    if (typeof IntersectionObserver === "function") {
      this.ioLoad = new IntersectionObserver(this.onLoadZone, { rootMargin: LOAD_MARGIN });
      this.ioLoad.observe(el.root);
      this.ioNear = new IntersectionObserver(this.onNearZone, { rootMargin: NEAR_MARGIN });
      this.ioNear.observe(el.root);
    } else {
      this.near = true;
      this.startLoad();
    }
    if (typeof ResizeObserver === "function") {
      this.ro = new ResizeObserver(this.onResizeObserved);
      this.ro.observe(el.media);
      this.ro.observe(el.root);
      this.ro.observe(document.body);
    }
    window.addEventListener("scroll", this.onScroll, { passive: true });
    window.addEventListener("resize", this.onWindowResize);
    window.addEventListener("load", this.onLayoutChange);
    document.fonts?.ready.then(this.onLayoutChange, () => {});

    if (o.priority) this.startLoad();
    this.wake();
  }

  /* ---------- geometry ---------- */

  private measure() {
    const r = this.el.root.getBoundingClientRect();
    const top = parseFloat(getComputedStyle(this.el.stage).top) || 0;
    this.start = r.top + window.scrollY - top;
    this.dist = Math.max(1, r.height - this.el.stage.offsetHeight);
    if (this.dbg) {
      this.dbg.start = Math.round(this.start);
      this.dbg.dist = Math.round(this.dist);
    }
  }

  private progressAt(y: number) {
    return clamp01((y - this.start) / this.dist);
  }

  private targetFor(p: number) {
    const n = this.slots.length;
    if (n < 2) return 0;
    const [r0, r1] = this.o.range;
    return clamp01((p - r0) / Math.max(1e-6, r1 - r0)) * (n - 1);
  }

  /** Canvas backing store: the stage in device pixels, but never more than
   *  the frame itself can fill. A 1600px frame on a 2880px Retina stage is
   *  drawn at 1600 and scaled by the compositor, which looks identical and
   *  moves a third of the pixels. */
  private applyFit() {
    this.fitDirty = false;
    const W = Math.max(1, this.boxW * this.dpr);
    const H = Math.max(1, this.boxH * this.dpr);
    const s = Math.max(W / this.v.width, H / this.v.height);
    const k = Math.max(s, 1);
    const bw = Math.max(1, Math.round(W / k));
    const bh = Math.max(1, Math.round(H / k));
    const c = this.el.canvas;
    if (c.width !== bw || c.height !== bh) {
      c.width = bw;
      c.height = bh;
    }
    this.bw = bw;
    this.bh = bh;
    if (this.dbg) this.dbg.canvas = `${bw}x${bh}`;
  }

  /* ---------- events ---------- */

  private onLoadZone = (entries: IntersectionObserverEntry[]) => {
    if (!entries[entries.length - 1].isIntersecting) return;
    this.startLoad();
    this.ioLoad?.disconnect();
  };

  private onNearZone = (entries: IntersectionObserverEntry[]) => {
    const e = entries[entries.length - 1];
    this.near = e.isIntersecting;
    if (this.near) {
      this.measure();
      this.startLoad();
      this.pump();
      this.wake();
    } else {
      // Far away: hand back every decoded bitmap. The canvas keeps the
      // frame it shows; the compressed frames stay for the way back.
      this.releaseAll();
      this.wake(); // one last tick, so --p settles at 0 or 1
    }
  };

  private onScroll = () => {
    if (this.near) this.wake();
  };

  private onLayoutChange = () => {
    if (this.dead) return;
    this.measure();
    this.wake();
  };

  private onWindowResize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (dpr !== this.dpr) {
      this.dpr = dpr;
      this.fitDirty = true;
    }
    this.onLayoutChange();
  };

  private onResizeObserved = (entries: ResizeObserverEntry[]) => {
    for (const e of entries) {
      if (e.target !== this.el.media) continue;
      const w = this.el.media.clientWidth;
      const h = this.el.media.clientHeight;
      // A height-only change under 120px is the iOS toolbar sliding; the
      // canvas is object-fit: cover, so it can ride that out untouched.
      if (w === this.boxW && Math.abs(h - this.boxH) < 120) continue;
      this.boxW = w;
      this.boxH = h;
      this.fitDirty = true;
    }
    this.onLayoutChange();
  };

  private onPhoneChange = () => {
    if (this.dead) return;
    const phone = this.phoneMq.matches;
    const v = pickVariant(this.film, phone);
    this.phone = phone;
    this.fitDirty = true;
    if (v !== this.v) {
      const n = this.slots.length;
      const frac = n > 1 ? this.f / (n - 1) : 0;
      this.resetSource();
      this.v = v;
      this.buildSlots();
      this.f = this.target = frac * Math.max(0, this.slots.length - 1);
      this.want = -1;
      this.drawn = -1;
      if (this.loadRequested) {
        this.loadRequested = false;
        this.startLoad();
      }
    }
    this.wake();
  };

  /* ---------- loading ---------- */

  private buildSlots() {
    const n = this.v.count;
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ===
      true;
    const slots: number[] = [];
    for (let i = 0; i < n; i += saveData ? 2 : 1) slots.push(i);
    if (slots[slots.length - 1] !== n - 1) slots.push(n - 1);
    this.slots = slots;
    this.slotOf = new Int32Array(n).fill(-1);
    slots.forEach((frame, s) => (this.slotOf[frame] = s));
    this.loaded = new Uint8Array(slots.length);
    this.loadedCount = 0;
    if (this.dbg) {
      this.dbg.variant = this.v === this.film.m ? "m" : "d";
      this.dbg.count = slots.length;
      this.dbg.loaded = 0;
    }
  }

  /** Coarse to fine: first and last, then every 16th, 8th, 4th, 2nd, all.
   *  A fast scroll into a half-loaded film still finds a frame nearby. */
  private loadOrder(): number[] {
    const n = this.slots.length;
    const seen = new Uint8Array(n);
    const out: number[] = [];
    const add = (s: number) => {
      if (s >= 0 && s < n && !seen[s]) {
        seen[s] = 1;
        out.push(this.slots[s]);
      }
    };
    add(0);
    add(n - 1);
    for (const step of [16, 8, 4, 2, 1]) for (let s = 0; s < n; s += step) add(s);
    return out;
  }

  private startLoad() {
    this.loadRequested = true;
    if (this.source || this.dead) return;
    const gen = this.gen;
    const ev: SourceEvents = {
      loaded: (i) => {
        if (gen === this.gen) this.onLoaded(i);
      },
      failed: () => {
        if (gen === this.gen) this.onSourceFailed();
      },
    };
    let src: Source | null = null;
    if (!this.workerFailed && typeof Worker === "function" && typeof createImageBitmap === "function") {
      try {
        src = new WorkerSource(this.v, LOAD_CONCURRENCY, ev);
      } catch {
        this.workerFailed = true;
      }
    }
    src ??= new MainSource(this.v, LOAD_CONCURRENCY, ev);
    this.source = src;
    if (this.dbg) this.dbg.source = src.kind;
    src.load(this.loadOrder());
  }

  private onSourceFailed() {
    if (this.source?.kind !== "worker") return;
    this.workerFailed = true;
    this.resetSource();
    this.startLoad();
  }

  private onLoaded(frame: number) {
    const s = this.slotOf[frame];
    if (s < 0 || this.loaded[s]) return;
    this.loaded[s] = 1;
    this.loadedCount++;
    if (this.dbg) this.dbg.loaded = this.loadedCount;
    if (this.near) {
      this.pump();
      this.wake();
    }
  }

  /** Drops the source, its downloads and every decoded bitmap. */
  private resetSource() {
    this.gen++;
    this.source?.dispose();
    this.source = null;
    this.releaseAll();
    this.inflight.clear();
    this.loaded = new Uint8Array(this.slots.length);
    this.loadedCount = 0;
  }

  /* ---------- decoding ---------- */

  /** Keeps the decoded window filled: the wanted frame first, then the
   *  frames the eased playhead will land on next and where it will come to
   *  rest (on a fast scroll those are the frames that get drawn, not the
   *  neighbours of the current one), then ahead in the scroll direction,
   *  then a few behind. */
  private pump() {
    if (!this.source || !this.near) return;
    const n = this.slots.length;
    if (!n) return;
    const slot = (x: number) => Math.min(n - 1, Math.max(0, Math.round(x)));
    const c = slot(this.want < 0 ? this.f : this.want);
    const d = this.dir;
    const order: number[] = [c];
    let f = this.f;
    for (let j = 0; j < 4; j++) {
      f += (this.target - f) * this.o.ease;
      order.push(slot(f));
    }
    order.push(slot(this.target));
    if (!this.loaded[c]) {
      // Still downloading: decode the nearest frames that are here, either side.
      for (let s = c - d; s >= 0 && s < n; s -= d)
        if (this.loaded[s]) {
          order.push(s);
          break;
        }
      for (let s = c + d; s >= 0 && s < n; s += d)
        if (this.loaded[s]) {
          order.push(s);
          break;
        }
    }
    for (let j = 1; j <= this.ahead; j++) order.push(c + j * d);
    for (let j = 1; j <= this.back; j++) order.push(c - j * d);
    for (const s of order) {
      if (this.inflight.size >= this.maxInflight) break;
      if (s < 0 || s >= n || !this.loaded[s] || this.cache.has(s) || this.inflight.has(s)) continue;
      this.decode(s);
    }
  }

  private decode(s: number) {
    const src = this.source!;
    const gen = this.gen;
    this.inflight.add(s);
    src.decode(this.slots[s]).then((fr) => {
      if (fr && this.dbg) {
        this.dbg.live++;
        this.dbg.maxLive = Math.max(this.dbg.maxLive, this.dbg.live);
        this.dbg.decodes++;
        const close = fr.close;
        fr.close = () => {
          close();
          if (this.dbg) this.dbg.live--;
        };
      }
      if (gen !== this.gen || this.dead) {
        fr?.close();
        return;
      }
      this.inflight.delete(s);
      if (!fr) {
        // A frame that will not decode is dropped, not retried forever.
        if (this.loaded[s]) {
          this.loaded[s] = 0;
          this.loadedCount--;
        }
        return;
      }
      if (this.cache.has(s) || !this.near) {
        // A duplicate, or it finished after the film left: nothing holds it.
        fr.close();
        return;
      }
      this.cache.set(s, fr);
      this.evict();
      this.pump();
      this.wake();
    });
  }

  /** Over capacity: frames outside the window go first, farthest first;
   *  then frames behind the playhead; frames between the playhead and where
   *  it will come to rest go last, the farthest of them first. */
  private evict() {
    if (this.cache.size <= this.cap) return;
    const c = this.want < 0 ? Math.round(this.f) : this.want;
    const t = Math.round(this.target);
    const lo = Math.min(c, t);
    const hi = Math.max(c, t);
    const d = this.dir;
    while (this.cache.size > this.cap) {
      let worst = -1;
      let worstCost = -1;
      for (const s of this.cache.keys()) {
        if (s === this.drawn || s === c) continue;
        const a = (s - c) * d;
        const cost =
          s >= lo && s <= hi
            ? Math.abs(s - c) / 2
            : (a >= -this.back && a <= this.ahead ? 100 : 1000) + Math.abs(s - c);
        if (cost > worstCost) {
          worstCost = cost;
          worst = s;
        }
      }
      if (worst < 0) break;
      this.release(worst);
    }
  }

  private release(s: number) {
    const fr = this.cache.get(s);
    if (!fr) return;
    fr.close();
    this.cache.delete(s);
    if (this.dbg) this.dbg.evictions++;
  }

  private releaseAll() {
    for (const s of [...this.cache.keys()]) this.release(s);
  }

  /* ---------- drawing ---------- */

  /** Draws the wanted frame, or while it decodes the decoded frame nearest
   *  to it on the way from what is on screen, so the film never steps back. */
  private drawBest(): boolean {
    const want = this.want;
    if (want < 0) return false;
    if (this.drawn === want && !this.fitDirty) return false;
    let pick = -1;
    if (this.cache.has(want)) pick = want;
    else if (this.drawn < 0) {
      let best = Infinity;
      for (const s of this.cache.keys()) {
        const dd = Math.abs(s - want);
        if (dd < best) {
          best = dd;
          pick = s;
        }
      }
    } else {
      const step = want > this.drawn ? -1 : 1;
      for (let s = want + step; s !== this.drawn; s += step)
        if (this.cache.has(s)) {
          pick = s;
          break;
        }
      if (pick < 0 && this.fitDirty && this.cache.has(this.drawn)) pick = this.drawn;
    }
    if (pick < 0) return false;
    this.paint(pick);
    return true;
  }

  private paint(s: number) {
    const fr = this.cache.get(s)!;
    if (this.fitDirty) this.applyFit();
    const bw = this.bw;
    const bh = this.bh;
    const k = Math.max(bw / fr.w, bh / fr.h);
    const sw = bw / k;
    const sh = bh / k;
    const [fx, fy] = this.phone ? this.o.focusPhone : this.o.focus;
    this.ctx.drawImage(fr.img, (fr.w - sw) * fx, (fr.h - sh) * fy, sw, sh, 0, 0, bw, bh);
    this.drawn = s;
    if (this.dbg) {
      this.dbg.draws++;
      this.dbg.drawn = s;
    }
    if (!this.shown) {
      this.shown = true;
      this.el.canvas.setAttribute("data-ready", "");
      // Once the canvas has faded in, stop compositing the poster under it.
      this.revealTimer = window.setTimeout(() => this.el.root.setAttribute("data-live", ""), 700);
    }
  }

  /* ---------- loop ---------- */

  private wake() {
    if (!this.raf && !this.dead) this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    this.raf = 0;
    if (this.dead) return;
    const dt = this.lastT ? Math.min(100, now - this.lastT) : 16.67;
    this.lastT = now;
    let busy = false;

    const p = this.progressAt(scrollTop());
    if (p !== this.p) {
      this.p = p;
      this.el.root.style.setProperty("--p", p.toFixed(4));
      this.o.onProgress?.(p);
      busy = true;
    }

    const target = this.targetFor(p);
    this.target = target;
    const delta = target - this.f;
    if (Math.abs(delta) <= 0.02) this.f = target;
    else this.f += delta * (1 - Math.pow(1 - this.o.ease, dt / 16.67));
    if (delta > 0.001) this.dir = 1;
    else if (delta < -0.001) this.dir = -1;
    if (this.f !== target) busy = true;

    const want = Math.round(this.f);
    if (want !== this.want) {
      this.want = want;
      this.pump();
      busy = true;
    }
    if (this.drawBest()) busy = true;
    if (this.dbg) {
      this.dbg.p = Math.round(p * 1000) / 1000;
      this.dbg.want = this.want;
    }

    // Asleep after a few still frames; scroll, resize and decodes wake it.
    this.idle = busy ? 0 : this.idle + 1;
    if (this.idle < 6) this.raf = requestAnimationFrame(this.tick);
    else this.lastT = 0;
  };

  destroy() {
    if (this.dead) return;
    this.dead = true;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    clearTimeout(this.revealTimer);
    this.ioLoad?.disconnect();
    this.ioNear?.disconnect();
    this.ro?.disconnect();
    this.offPhone();
    window.removeEventListener("scroll", this.onScroll);
    window.removeEventListener("resize", this.onWindowResize);
    window.removeEventListener("load", this.onLayoutChange);
    this.resetSource();
    const { root, canvas } = this.el;
    root.style.removeProperty("--p");
    root.removeAttribute("data-live");
    canvas.removeAttribute("data-ready");
    // WebKit holds a canvas backing store until its size is zeroed.
    canvas.width = 0;
    canvas.height = 0;
    if (this.dbg) {
      const w = window as unknown as { __filmDebug?: Record<string, FilmDebug> };
      if (w.__filmDebug?.[this.dbg.name] === this.dbg) delete w.__filmDebug[this.dbg.name];
      this.dbg = null;
    }
  }
}
