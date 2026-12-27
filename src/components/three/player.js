import { createGL } from "./gl.js";

/* Plays one 3D work. The film is a strip of pre-rendered frames; scroll is the
   playhead. `cfg` comes from works.ts:

     dir      folder of the media, with list.json naming every file in it
     map      [scroll in screens, film frame] pairs; the curve between them is smooth
     finale   what the visitor does with the product at the end:
                spin    drag to turn it (its own strip of frames)
                hour    the pointer picks a film frame between two others
                finish  buttons change the material (stills)

   Frame numbers: the film starts at 0, the spin at SPIN. */

const SPIN = 1000;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => {
  x = clamp((x - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const pad = (n) => String(n).padStart(4, "0");

/** A curve through [x, y] points that never overshoots them. */
function curve(points) {
  const slope = points.map((k, i) => {
    if (!i || i >= points.length - 1) return 0;
    const a = (k[1] - points[i - 1][1]) / (k[0] - points[i - 1][0]);
    const b = (points[i + 1][1] - k[1]) / (points[i + 1][0] - k[0]);
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  /* the first turn of the wheel must already move the picture */
  slope[0] = (points[1][1] - points[0][1]) / (points[1][0] - points[0][0]);
  return (x) => {
    const last = points[points.length - 1];
    if (x >= last[0]) return last[1];
    x = Math.max(points[0][0], x);
    let i = 0;
    while (x > points[i + 1][0]) i++;
    const h = points[i + 1][0] - points[i][0];
    const t = (x - points[i][0]) / h;
    const a = t * t * t;
    const b = t * t;
    return (
      (2 * a - 3 * b + 1) * points[i][1] +
      (a - 2 * b + t) * h * slope[i] +
      (3 * b - 2 * a) * points[i + 1][1] +
      (a - b) * h * slope[i + 1]
    );
  };
}

export async function start(root, cfg) {
  const canvas = root.querySelector("canvas");
  const G = createGL(canvas);
  if (!G) return void root.setAttribute("data-state", "still");

  const json = (u) => fetch(u, { cache: "no-cache" }).then((r) => r.json());
  const blob = async (u) => {
    const r = await fetch(u);
    if (!r.ok) throw Error(u);
    return r.blob();
  };
  const decode = (b) => createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" });

  const dir = cfg.dir;
  const list = await json(`${dir}/list.json`);
  const has = (k) => list[k] ?? [];
  const phone = innerWidth / innerHeight < 0.8 && has("f/p").length > 20;
  const K = phone ? "p" : "d";
  const aspect = phone ? 720 / 1280 : 16 / 9;

  /* ── the strip ── */
  const film = has(`f/${K}`).map(Number);
  const spin = has(`t/${K}`).map((n) => +n + SPIN);
  const all = [...film, ...spin];
  const scaleOf = (k) => (has(`${k}/${K}`).length ? json(`${dir}/${k}/${K}/scale.json`).catch(() => ({})) : {});
  const [scaleW, scaleT] = await Promise.all([scaleOf("w"), scaleOf("wt")]);
  const id = (n) => pad(n < SPIN ? n : n - SPIN);
  const pathOf = (n) => `${dir}/${n < SPIN ? "f" : "t"}/${K}/${id(n)}.webp`;
  const flowPath = (n) => `${dir}/${n < SPIN ? "w" : "wt"}/${K}/${id(n)}.webp`;
  const flowScale = (n) => (n < SPIN ? scaleW : scaleT)[id(n)];

  /* ── loading: a coarse pass first, so any scroll position has something close by ── */
  const files = new Map();
  const flows = new Map();
  const bitmaps = new Map();
  const busy = new Set();
  let dirty = true;
  const priority = (n) => (n >= SPIN ? 4 : n % 8 ? (n % 4 ? (n % 2 ? 3 : 2) : 1) : 0);
  const queue = [...all].sort((a, b) => priority(a) - priority(b) || a - b);
  async function load(n) {
    try {
      const jobs = [blob(pathOf(n))];
      if (flowScale(n)) jobs.push(blob(flowPath(n)).then(decode).then((b) => flows.set(n, b)).catch(() => {}));
      files.set(n, (await Promise.all(jobs))[0]);
      dirty = true;
    } catch {}
  }
  const pump = async () => {
    while (queue.length) await load(queue.shift());
  };

  /** Index of the last frame at or before n. */
  const at = (n) => {
    let lo = 0;
    let hi = all.length - 1;
    while (lo < hi) {
      const m = (lo + hi + 1) >> 1;
      if (all[m] <= n) lo = m;
      else hi = m - 1;
    }
    return lo;
  };
  const firstSpin = film.length;
  /** The frame after this one; the spin closes on itself. */
  const after = (i) => (i === all.length - 1 && spin.length ? firstSpin : i === firstSpin - 1 ? -1 : i + 1);

  let pos = 0;
  /** Decode the frames the playhead is about to need. */
  function want(p, step) {
    const c = at(Math.floor(p + 1e-6));
    for (let i = 0; i < 12; i++) {
      for (const k of i < 3 ? [c + i * step, c - i * step + (step < 0 ? 1 : 0)] : [c + i * step]) {
        const n = all[pos >= SPIN ? firstSpin + ((k - firstSpin + spin.length * 4) % spin.length) : k];
        if (n === undefined || bitmaps.has(n) || busy.has(n) || !files.has(n) || busy.size > 5) continue;
        busy.add(n);
        decode(files.get(n)).then(
          (b) => {
            bitmaps.set(n, b);
            busy.delete(n);
            dirty = true;
            if (bitmaps.size > 26) {
              const far = [...bitmaps.keys()].reduce((a, q) => (Math.abs(q - pos) > Math.abs(a - pos) ? q : a));
              bitmaps.get(far).close();
              bitmaps.delete(far);
            }
          },
          () => busy.delete(n),
        );
      }
    }
  }
  const nearest = (p) => {
    let best = null;
    let d = 1e9;
    for (const k of bitmaps.keys()) if (Math.abs(k - p) < d) [best, d] = [k, Math.abs(k - p)];
    return best;
  };

  /* ── size: the picture always fills the screen, and cfg.focus says what must not be cut ── */
  let vh = 1;
  let fit = [1, 1, 0.5, 0.5];
  function size() {
    const w = innerWidth;
    const h = canvas.clientHeight;
    const d = Math.min(devicePixelRatio, w > 1900 ? 1.5 : 2);
    canvas.width = w * d;
    canvas.height = h * d;
    vh = innerHeight;
    const a = w / h;
    const [cx, cy] = cfg.focus ?? [0.5, 0.5];
    const sx = Math.min(1, a / aspect);
    const sy = Math.min(1, aspect / a);
    fit = [sx, sy, clamp(cx, sx / 2, 1 - sx / 2), clamp(cy, sy / 2, 1 - sy / 2)];
    dirty = true;
  }

  /* ── sharp stills where the picture rests ── */
  let hiWant = null;
  let hiHave = null;
  let hiA = 0;
  async function still(name) {
    if (hiWant === name || !has("s").includes(name)) return;
    hiWant = name;
    try {
      const b = await decode(await blob(`${dir}/s/${name}.webp`));
      if (hiWant === name) {
        G.upload("hi", b);
        hiHave = name;
        hiA = 0;
        dirty = true;
      }
      b.close();
    } catch {
      hiWant = null;
    }
  }

  /* ── the visitor's hand ── */
  let px = 0.5;
  let lx = px;
  let touched = -1e9;
  let turn = 0; // in frames of the spin strip
  let speed = 0;
  let grab = null;
  addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const s = e.key === "ArrowLeft" ? -1 : 1;
    speed += s * 0.35;
    px = clamp(px + s * 0.06);
    touched = performance.now();
  });
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "mouse" || grab) {
        px = e.clientX / innerWidth;
        touched = performance.now();
      }
      if (grab && grab.id === e.pointerId) {
        const dx = e.clientX - grab.x;
        grab.x = e.clientX;
        speed = (-dx / innerWidth) * spin.length * (phone ? 1.1 : 1);
        turn += speed;
        dirty = true;
      }
    },
    { passive: true },
  );
  addEventListener("pointerdown", (e) => {
    if (e.target.closest("a,button")) return;
    grab = { id: e.pointerId, x: e.clientX };
    root.toggleAttribute("data-grab", true);
  });
  for (const k of ["pointerup", "pointercancel"])
    addEventListener(k, () => {
      grab = null;
      root.removeAttribute("data-grab");
    });

  /* ── the material buttons ── */
  const buttons = [...root.querySelectorAll("[data-finish]")];
  let finish = buttons.length ? buttons[0].dataset.finish : null;
  for (const b of buttons)
    b.addEventListener("click", () => {
      finish = b.dataset.finish;
      for (const q of buttons) q.setAttribute("aria-pressed", String(q === b));
      dirty = true;
    });

  const lines = [...root.querySelectorAll("[data-at]")].map((el) => {
    const [a, b] = el.dataset.at.split(",").map(Number);
    return { el, a, b, shown: -1 };
  });
  const clock = root.querySelector("[data-clock]");
  const frameAt = curve(cfg.map);
  const [endY, endFrame] = cfg.map[cfg.map.length - 1];
  let prev = 0;
  let scrolled = -1;
  let moved = 0;
  let tone = "";
  let hour = "";

  function tick(t) {
    requestAnimationFrame(tick);
    const dt = Math.min(50, t - prev) / 16.7;
    prev = t;
    const y = scrollY / vh;
    const ended = y >= endY - 0.02;
    let p = frameAt(y);

    if (cfg.finale === "spin" && spin.length) {
      if (!grab && Math.abs(speed) > 0.0005) {
        turn += speed * dt;
        speed *= Math.pow(0.94, dt);
        dirty = true;
      }
      /* scrolling back up: return to the first position by the shorter way, then hand over to the film */
      const n = spin.length;
      if (!ended && turn !== 0) {
        turn = (((turn % n) + n * 1.5) % n) - n / 2;
        turn *= Math.pow(0.8, dt);
        if (Math.abs(turn) < 0.02) turn = 0;
        dirty = true;
      }
      if (turn !== 0) p = SPIN + (((turn % n) + n) % n);
    }
    if (cfg.finale === "hour" && y > endY) {
      /* past the end of the film the pointer takes the sun; it eases over, never jumps */
      if (t - touched > 3500) px = 0.5 + 0.36 * Math.sin(t * 0.0004);
      lx += (px - lx) * (1 - Math.pow(0.93, dt));
      p += (cfg.hours[0] + (cfg.hours[1] - cfg.hours[0]) * clamp((lx - 0.06) / 0.88) - p) * smooth(endY, endY + 0.5, y);
    }

    const step = p >= pos ? 1 : -1;
    if (Math.abs(p - pos) > 1e-4 || y !== scrolled) {
      dirty = true;
      moved = t;
    }
    pos = p;
    scrolled = y;

    for (const c of lines) {
      const o = +(smooth(c.a, c.a + 0.22, y) * (1 - smooth(c.b - 0.22, c.b, y))).toFixed(3);
      if (o !== c.shown) {
        c.shown = o;
        c.el.style.opacity = String(o);
        c.el.style.visibility = o ? "visible" : "hidden";
      }
    }
    const f0 = pos >= SPIN ? endFrame : pos;
    const now = (cfg.darkAt ?? []).some(([a, b]) => f0 >= a && f0 <= b) ? "dark" : "light";
    if (now !== tone) root.setAttribute("data-tone", (tone = now));
    root.toggleAttribute("data-ended", ended);
    if (clock && cfg.day) {
      const m = Math.round((cfg.day[0] + ((cfg.day[1] - cfg.day[0]) * f0) / endFrame) * 12) * 5;
      const text = `${pad(Math.floor(m / 60) % 24).slice(2)}:${pad(m % 60).slice(2)}`;
      if (text !== hour) clock.textContent = hour = text;
    }

    want(pos, step);
    if (!dirty) return;
    dirty = false;

    /* two neighbours and the motion between them give every position in between */
    const i = at(Math.floor(pos + 1e-6));
    let A = all[i];
    let B = all[after(i)];
    let f = B === undefined ? 0 : clamp((pos - A) / (B < A ? 1 : B - A));
    if (f < 0.004) f = 0;
    if (f > 0.996) [A, f] = [B, 0];
    if (!bitmaps.has(A) || (f && !bitmaps.has(B))) {
      A = nearest(pos);
      f = 0;
      dirty = true;
      if (A === null) return;
    }
    G.frame(0, A, bitmaps.get(A));
    let s = 0;
    if (f) {
      G.frame(1, B, bitmaps.get(B));
      if (flows.has(A) && flowScale(A)) {
        if (G.flowOf !== A) {
          G.upload("flow", flows.get(A));
          G.flowOf = A;
        }
        s = flowScale(A);
      }
    }

    /* the still belongs to a resting frame; a chosen finish replaces it */
    const r = Math.round(pos);
    const rests = Math.abs(pos - r) < 0.03;
    const other = ended && finish && finish !== buttons[0].dataset.finish;
    const name = other ? `${finish}${phone ? "-p" : ""}` : phone ? null : pad(r);
    if (rests && name) still(name);
    const show = rests && name !== null && hiHave === name && hiWant === name && (other || t - moved > 120 || hiA > 0);
    if (show && hiA < 1) {
      hiA = Math.min(1, hiA + 0.08);
      dirty = true;
    } else if (!show && hiA > 0) {
      hiA = rests ? Math.max(0, hiA - 0.12) : 0;
      dirty = true;
    } else if (rests && !show && hiHave === name) dirty = true;

    G.draw({ mv: [f, s, aspect], fit, hiA });
  }

  /* the first picture shows at once, the rest arrives behind it */
  const first = all[at(frameAt(scrollY / innerHeight))];
  queue.splice(queue.indexOf(first), 1);
  await load(first);
  if (files.has(first)) bitmaps.set(first, await decode(files.get(first)));
  size();
  let width = innerWidth;
  addEventListener("resize", () => {
    /* a phone's address bar changes the height only: ignore it */
    if (innerWidth === width && "ontouchstart" in window) return;
    width = innerWidth;
    size();
  });
  for (let i = 0; i < 6; i++) pump();
  prev = performance.now();
  requestAnimationFrame(tick);
  root.setAttribute("data-state", "on");

  if (location.search.includes("test"))
    window.S = {
      go: (v) => {
        if (window.__lenis) window.__lenis.scrollTo(v * vh, { immediate: true, force: true });
        else scrollTo(0, v * vh);
      },
      state: () => ({ pos, files: files.size, all: all.length, bitmaps: bitmaps.size, hiA, hiHave, turn, drawn: dirty }),
    };
}
