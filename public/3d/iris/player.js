import { createGL } from "./gl.js";
/* The film is a strip of rendered frames and the scroll is its playhead. Where the watch rests (first and last
   frame) the visitor's pointer moves the light: two short strips, A at the start and Z at the end. */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => ((x = clamp((x - a) / (b - a))), x * x * (3 - 2 * x));
const pad = (n) => String(n).padStart(4, "0");
const A0 = 1000, Z0 = 2000;
/* [screens scrolled, film frame] from film/pace.py: every stretch of scroll moves the picture about equally far, so nothing rushes past. Frame ids count quarters */
const MAP = [[0.0,0.0],[0.143,69.0],[0.286,96.86],[0.428,114.31],[0.571,129.33],[0.714,142.65],[0.857,157.54],[1.0,178.71],[1.143,193.37],[1.286,207.48],[1.429,223.74],[1.571,237.05],[1.714,248.53],[1.857,263.44],[2.0,279.9],[2.143,296.34],[2.286,318.15],[2.429,335.05],[2.571,348.18],[2.714,361.63],[2.857,376.85],[3.0,390.35],[3.143,398.01],[3.286,402.65],[3.429,405.88],[3.571,408.32],[3.714,410.3],[3.857,412.0],[4.0,413.52],[4.143,414.93],[4.286,416.28],[4.428,417.61],[4.572,418.97],[4.714,420.39],[4.858,421.93],[5.0,423.66],[5.143,425.72],[5.286,428.3],[5.429,431.67],[5.571,435.86],[5.714,440.18],[5.857,443.8],[6.0,446.73],[6.143,449.31],[6.286,451.79],[6.429,454.38],[6.572,457.21],[6.714,460.45],[6.857,464.43],[7.0,469.8],[7.143,476.76],[7.286,485.15],[7.429,496.37],[7.571,510.16],[7.714,523.36],[7.857,535.49],[8.0,548.78],[8.144,562.92],[8.287,577.67],[8.431,590.76],[8.574,601.83],[8.718,612.5],[8.861,624.42],[9.004,638.83],[9.148,653.69],[9.291,667.03],[9.435,678.49],[9.578,688.95],[9.722,699.27],[9.865,709.6],[10.008,719.93],[10.152,730.25],[10.295,740.58],[10.439,750.92],[10.582,761.69],[10.725,773.95],[10.869,788.24],[11.012,803.91],[11.156,819.68],[11.299,835.46],[11.443,851.23],[11.586,867.01],[11.729,882.79],[11.873,898.56],[12.016,914.26],[12.16,928.36],[12.303,939.65],[12.447,948.63],[12.59,956.0]];
function curve(p) {
  const m = p.map((k, i) => {
    if (!i || i === p.length - 1) return 0;
    const a = (k[1] - p[i - 1][1]) / (k[0] - p[i - 1][0]), b = (p[i + 1][1] - k[1]) / (p[i + 1][0] - k[0]);
    return (2 * a * b) / (a + b);
  });
  m[0] = (p[1][1] - p[0][1]) / (p[1][0] - p[0][0]); m[p.length - 1] = 0;
  return (x) => {
    x = clamp(x, p[0][0], p[p.length - 1][0]);
    let i = 0;
    while (i < p.length - 2 && x > p[i + 1][0]) i++;
    const h = p[i + 1][0] - p[i][0], t = (x - p[i][0]) / h, a = t * t * t, b = t * t;
    return (2 * a - 3 * b + 1) * p[i][1] + (a - 2 * b + t) * h * m[i] + (3 * b - 2 * a) * p[i + 1][1] + (a - b) * h * m[i + 1];
  };
}
/* a weight on a spring: f = swings a second, z = how soon they die down (under 1 it passes the goal a little), r = how eagerly it starts */
function spring(f, z, r) {
  const a = z / (Math.PI * f), b = 1 / (2 * Math.PI * f) ** 2, c = (r * z) / (2 * Math.PI * f); let was = 0, v = 0; const o = { x: 0 };
  o.to = (goal, dt) => { for (let t = dt; t > 1e-6; ) { const h = Math.min(t, 1 / 120), g = (goal - was) / dt; o.x += h * v; v += (h * (goal + c * g - o.x - a * v)) / b; t -= h; } was = goal; return o.x; };
  return o;
}
const canvas = document.querySelector("canvas"), G = createGL(canvas);
const blob = async (u) => { const r = await fetch(u); if (!r.ok) throw Error(u); return r.blob(); };
const decode = (b) => createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" });
const list = await (await fetch("/3d/iris/m2/list.json", { cache: "no-cache" })).json();
const phone = innerWidth / innerHeight < 0.8 && list.p?.f.length > 0, K = phone ? "p" : "d", L = list[K];
const film = L.f, all = [...film, ...(L.a ?? []).map((n) => n + A0), ...(L.z ?? []).map((n) => n + Z0)];
const nA = (L.a ?? []).length, nZ = (L.z ?? []).length, flowScale = L.w ?? {}, aspect = L.aspect, last = film[film.length - 1];
const path = (n) => `/3d/iris/m2/${K}/${n >= Z0 ? "z" + pad(n - Z0) : n >= A0 ? "a" + pad(n - A0) : "f" + pad(n)}.webp`;
const files = new Map(), flows = new Map(), depths = new Map(), bitmaps = new Map(), busy = new Set();
const nth = new Map(all.map((n, i) => [n, i]));
const pr = (n) => (n >= Z0 ? 5 : n >= A0 ? 1 : nth.get(n) % 8 ? (nth.get(n) % 4 ? (nth.get(n) % 2 ? 4 : 3) : 2) : 0);
const queue = [...all].sort((a, b) => pr(a) - pr(b) || a - b);
let dirty = true;
async function load(n) {
  try {
    const j = [blob(path(n))];
    if (n < A0 && flowScale[n]) j.push(blob(`/3d/iris/m2/${K}/w${pad(n)}_${pad(flowScale[n][0])}.webp`).catch(() => null)); else j.push(null);
    if (n < A0) j.push(blob(`/3d/iris/m2/${K}/t${pad(n)}.webp`).catch(() => null));
    files.set(n, await Promise.all(j));
    dirty = true;
  } catch {}
}
const pump = async () => { while (queue.length) await load(queue.shift()); };
const at = (n) => { let lo = 0, hi = film.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; film[m] <= n ? (lo = m) : (hi = m - 1); } return lo; };
/* a frame is unpacked with its motion and its depth, and all three leave the memory together */
const open = async (n) => {
  const [b, w, t] = await Promise.all(files.get(n).map((x) => (x ? decode(x) : null)));
  if (w) flows.set(n, w); if (t) depths.set(n, t); bitmaps.set(n, b);
};
const away = (n) => (n < A0 && pos >= A0 && (n <= film[2] || n === last) ? 0 : Math.abs(n - pos));
function need(n) {
  if (n === undefined || bitmaps.has(n) || busy.has(n) || !files.has(n) || busy.size > 4) return;
  busy.add(n);
  open(n).then(() => {
    busy.delete(n); dirty = true;
    if (bitmaps.size > (phone ? 15 : 17)) {
      const far = [...bitmaps.keys()].reduce((a, q) => (away(q) > away(a) ? q : a));
      for (const m of [bitmaps, flows, depths]) { m.get(far)?.close(); m.delete(far); }
    }
  }, () => busy.delete(n));
}
let hud = null; addEventListener('hud', (e) => (hud = e.detail));
let pos = 0, y = 0, vh = 1, fit = [1, 1, 0.5, 0.5];
function size() {
  const w = innerWidth, h = canvas.clientHeight, d = Math.min(devicePixelRatio, w > 1700 ? 1.25 : 2);
  canvas.width = w * d; canvas.height = h * d; vh = innerHeight;
  const a = w / h; fit = [Math.min(1, a / aspect), Math.min(1, aspect / a), 0.5, 0.5].map((x, i) => (i < 2 ? x * 0.965 : x)); dirty = true;
}
const still = matchMedia("(prefers-reduced-motion: reduce)").matches; let px = 0.5, lx = still ? 0.5 : 0.12, touched = -1e9;
let mx = 0, my = 0, sy = scrollY, speed = 0; const yaw = spring(1.1, 0.5, 1.25), pitch = spring(1.1, 0.5, 1.25), turn = [0, 0];
addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { px = e.clientX / innerWidth; mx = px * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1; touched = performance.now(); } }, { passive: true });
/* on a phone the finger that scrolls also turns the watch a little to its own side */
addEventListener("touchmove", (e) => { mx = clamp((e.touches[0].clientX / innerWidth) * 2 - 1, -1, 1); touched = performance.now(); }, { passive: true });
const YAW = 0.075, PITCH = 0.05, PUSH = 0.045;
const frameAt = curve(MAP), END = MAP[MAP.length - 1][0];
dispatchEvent(new CustomEvent('film', { detail: (window.__film = { K, END }) }));
let shut = 0, prev = 0, born = 0, rest = 0, moved = 0, top = -1;
function tick(t) {
  requestAnimationFrame(tick);
  if (scrollY > (END + 1.1) * vh) { prev = t; return; }
  const sec = Math.min(50, Math.max(0, t - prev)) / 1000, dt = sec * 59.88; prev = t;
  const goal = scrollY / vh, off = Math.abs(lx - 0.5) > 0.02, was = y; y += (goal - y) * (1 - Math.pow(0.86, dt)); if (Math.abs(goal - y) < 2e-4) y = goal;
  /* the film waits a blink until the light is back in the middle, so the change from strip to film cannot be seen */
  if (off && nA && was <= 0.08 && y > 0.08) y = 0.08;
  if (off && nZ && was >= END - 0.08 && y < END - 0.08) y = END - 0.08;
  if (!still && t - touched > 2600) px = 0.5 + 0.42 * Math.sin((t - born) * 0.00055 - 1.1);
  /* the light goes back to the middle before the film takes over */
  const wA = nA ? 1 - smooth(0.0, 0.06, y) : 0, wZ = nZ ? smooth(END - 0.06, END - 0.005, y) : 0, w = Math.max(wA, wZ);
  lx += ((w ? 0.5 + (px - 0.5) * w : 0.5) - lx) * (1 - Math.pow(w === 1 ? 0.955 : 0.78, dt));
  /* when the scrolling stops the film settles on the nearest rendered frame, so a still picture is always a real one */
  if (scrollY !== top) { top = scrollY; moved = t; }
  rest = clamp(rest + (t - moved > 90 && Math.abs(goal - y) < 0.012 ? dt / 26 : -dt / 9));
  /* the watch turns towards the pointer all the way through the film. Scrolling pushes it and it swings back when the scrolling stops.
     Left alone it keeps drifting slowly. */
  if (!still && sec) {
    speed += ((scrollY - sy) / vh / sec - speed) * (1 - Math.exp(-sec * 14)); sy = scrollY;
    const idle = smooth(1200, 3600, t - touched), q = t / 1000, push = clamp(speed / 3, -1, 1);
    const gx = mx * (1 - idle) + idle * (0.5 * Math.sin(q * 0.47) + 0.28 * Math.sin(q * 0.83 + 1.7)), gy = my * (1 - idle) + idle * (0.4 * Math.sin(q * 0.39 + 0.8) + 0.22 * Math.sin(q * 0.71));
    const a = yaw.to(gx * YAW, sec), b = pitch.to(gy * PITCH - push * PUSH, sec);
    if (Math.abs(a - turn[0]) + Math.abs(b - turn[1]) > 2e-6) { turn[0] = a; turn[1] = b; dirty = true; }
  }
  let p = frameAt(y), A, B, f = 0, s = 0;
  if (rest) { const i = at(p + 1e-6), a = film[i], b = film[i + 1] ?? a; p += ((p - a < b - p ? a : b) - p) * smooth(0, 1, rest); }
  const inA = nA && p < 5 && (y < 0.004 || Math.abs(lx - 0.5) > 0.012), inZ = nZ && p > last - 2.4 && (y > END - 0.004 || Math.abs(lx - 0.5) > 0.012);
  if (inA || inZ) {
    const base = inA ? A0 : Z0, n = inA ? nA : nZ, q = clamp(lx) * (n - 1); A = base + Math.floor(q); f = q - Math.floor(q); B = Math.min(A + 1, base + n - 1); p = base + q;
    for (let i = 0; i < 4; i++) { need(A + i < base + n ? A + i : undefined); need(A - i >= base ? A - i : undefined); }
    need(film[inA ? 0 : film.length - 1]); if (inA) { need(film[1]); need(film[2]); }
  } else {
    const i = at(p + 1e-6), dir = p >= pos || pos >= A0 ? 1 : -1; A = film[i]; B = film[i + 1]; f = B === undefined ? 0 : clamp((p - A) / (B - A));
    /* a picture made up between two frames tears at the rims when the parts move fast: there only real frames are shown */
    if (f && !flowScale[A]) { f = Math.round(f); p = f ? B : A; }
    for (let k = 0; k < 8; k++) { need(film[i + k * dir + (dir < 0 ? 1 : 0)]); if (k < 3) need(film[i - k * dir]); }
  }
  if (Math.abs(p - pos) > 1e-4) dirty = true;
  /* how much of the way to the next frame passes while the shutter is open (half of 1/60 s) */
  const gap = B === undefined || inA || inZ || pos >= A0 ? 0 : B - A, pace = gap && dt ? Math.min(1.5, (0.5 * Math.abs(p - pos)) / dt / gap) : 0;
  shut += (pace - shut) * (1 - Math.pow(0.6, dt)); if (shut > 0.02) dirty = true; else shut = 0;
  /* depth and lens of this very moment: value scale, lens x, lens y, how far it may turn here */
  const dA = inA ? film[0] : inZ ? last : A, dB = inA || inZ || B === undefined ? dA : B, tA = L.t[dA], tB = L.t[dB], g = dA === dB ? 0 : f, mixT = (i) => tA[i] + (tB[i] - tA[i]) * g;
  const lens = [mixT(1), mixT(2), phone ? 1 : 0.5, 0], now = [turn[0] * mixT(3), turn[1] * mixT(3)];
  pos = p; hud?.(y, inA ? 0 : inZ ? last : p, fit, now, lens);
  if (!dirty) return;
  dirty = false;
  if (f < 0.004) f = 0; if (f > 0.996) [A, f] = [B, 0];
  if (!bitmaps.has(A) || (f && !bitmaps.has(B))) {
    let best = null, d = 1e9; for (const k of bitmaps.keys()) if (Math.abs(k - pos) < d) [best, d] = [k, Math.abs(k - pos)];
    if (best === null) return; A = best; f = 0; dirty = true;
  }
  G.frame(0, A, bitmaps.get(A));
  const blur = still || B === undefined || !bitmaps.has(B) ? 0 : shut;
  if (f || (blur && flows.has(A))) {
    G.frame(1, B, bitmaps.get(B));
    if (A < A0 && flows.has(A)) { if (G.flowOf !== A) { G.upload("flow", flows.get(A)); G.flowOf = A; } s = flowScale[A][1]; }
    else if (A < A0) f = Math.round(f);
  }
  const uA = A < A0 ? A : dA, uB = A < A0 && f ? B : uA, ok = depths.has(uA) && depths.has(uB);
  if (ok) { G.frame(4, uA, depths.get(uA)); G.frame(5, uB, depths.get(uB)); }
  G.draw({ blur, mv: A < A0 ? [f, s, aspect] : [f, 0, aspect], fit, hiA: 0, turn: ok ? [...now, L.t[uA][0], L.t[uB][0]] : [0, 0, 0, 0], lens });
}
size();
document.querySelector("#track").style.height = `calc(${END * 100}vh + 100svh)`;
const first = nA && scrollY < 4 ? A0 : film[at(frameAt(scrollY / vh))];
queue.splice(queue.indexOf(first), 1); await load(first);
if (files.has(first)) await open(first);
let width = innerWidth;
addEventListener("resize", () => { if (innerWidth === width && "ontouchstart" in window) return; width = innerWidth; size(); });
for (let i = 0; i < 6; i++) pump();
prev = born = performance.now(); y = scrollY / vh;
requestAnimationFrame(tick);
document.documentElement.dataset.ready = "1";
if (location.search.includes("test")) window.S = { state: () => ({ turn: [...turn], pos, y, lx, files: files.size, all: all.length, bitmaps: bitmaps.size }), END };
