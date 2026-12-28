import copy from "./copy.js";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, clamp = (x) => Math.min(1, Math.max(0, x)), ease = (a, b, x) => ((x = clamp((x - a) / (b - a))), x * x * (3 - 2 * x));

/* ---- the three choices ---- */
const groups = {
  dial: ["confDial", "dialNames", { green: "emerald", blue: "blue", silver: "silver" }],
  case: ["confCase", "caseNames", { gold: "gold", steel: "steel" }],
  strap: ["confStrap", "strapNames", { green: "green", black: "black", brown: "brown" }],
};
const pick = { dial: "green", case: "gold", strap: "green" }, show = $(".show");
for (const [g, [, , o]] of Object.entries(groups))
  $(`[data-group=${g}]`).innerHTML = `<legend><span></span><b></b></legend><div class="sw">${Object.keys(o).map((k) => `<label><input type="radio" name="${g}" value="${k}"${pick[g] === k ? " checked" : ""}><img src="/3d/iris/ph/s_${g}_${k}.webp" width="124" height="124" alt=""></label>`).join("")}</div>`;
const src = () => `/3d/iris/ph/n_${pick.dial}_${pick.case}_${pick.strap}.webp`, tint = { green: "#e2ebe4", blue: "#e2e8ee", silver: "#e9eae6" };
let wanted = "";
async function dress() {
  const s = (wanted = src());
  root.style.setProperty("--tint", tint[pick.dial]);
  let im = $$("img", show).find((i) => i.dataset.s === s);
  if (!im) {
    im = new Image(1500, 1500); im.dataset.s = s; im.src = s; im.alt = "";
    try { await im.decode(); } catch { return; }
    show.append(im); im.offsetWidth;
  }
  if (s !== wanted) return;
  show.append(im); im.offsetWidth; im.classList.add("on"); im.alt = names();
  setTimeout(() => $$("img", show).forEach((i) => i.dataset.s !== wanted && (i.classList.remove("on"), (i.alt = ""))), 520);
}
let relight = () => {};
const names = () => Object.entries(groups).map(([g, [, n, o]]) => T[n][o[pick[g]]]).join(", ");
$(".conf form").addEventListener("change", (e) => { pick[e.target.name] = e.target.value; write(); dress(); });
$(".conf form").addEventListener("submit", (e) => e.preventDefault());
/* the other versions are fetched only once the visitor is near them */
new IntersectionObserver((e, o) => {
  if (!e.some((x) => x.isIntersecting)) return; o.disconnect(); dress();
  const all = Object.keys(groups.dial[2]).flatMap((d) => Object.keys(groups.case[2]).flatMap((m) => Object.keys(groups.strap[2]).map((s) => `/3d/iris/ph/n_${d}_${m}_${s}.webp`)));
  (async () => { for (const u of all) await fetch(u, { priority: "low" }).then((r) => r.blob()).catch(() => {}); })();
}, { rootMargin: "120% 0px" }).observe($(".conf"));

/* ---- language ---- */
/* inside the Evolvia site (data-site) the page has one language and its links are already written */
const own = root.hasAttribute("data-site");
let lang = own ? (root.lang === "lt" ? "lt" : "en") : new URLSearchParams(location.search).get("lang") ?? "lt", T = copy[lang] ?? copy.lt;
function write() {
  $$("[data-t]").forEach((n) => (n.textContent = T[n.dataset.t]));
  $("canvas").setAttribute("aria-label", T.canvas); $(".back img").alt = T.back; $(".draw").setAttribute("aria-label", T.drawing); 
  $(".burger").setAttribute("aria-label", T.menu); 
  if (!own) { $("[data-c]").content = T.heroLine; $(".end .btn").href = T.contact; $(".lang").textContent = T.lang; $(".lang").setAttribute("aria-label", T.lang === "EN" ? "English" : "Lietuvių"); root.lang = lang; }
  for (const [g, [title, n, o]] of Object.entries(groups)) {
    const f = $(`[data-group=${g}]`); $("legend span", f).textContent = T[title]; $("legend b", f).textContent = T[n][o[pick[g]]];
    $$("input", f).forEach((i) => i.setAttribute("aria-label", T[n][o[i.value]]));
  }
  $("dl").innerHTML = T.specs.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
  relight();
  const now = $$("img.on", show).pop(); if (now) now.alt = names();
  $$(".labels span").forEach((s) => ($("b", s).textContent = T.parts[s.dataset.p]));
}
if (!own) $(".lang").onclick = () => { lang = lang === "lt" ? "en" : "lt"; T = copy[lang]; const u = new URL(location); lang === "lt" ? u.searchParams.delete("lang") : u.searchParams.set("lang", lang); history.replaceState(null, "", u); write(); };

/* ---- header ---- */
const top_ = $(".top"), parts = $$("[data-tone]", document.body);
const menu = (on) => { top_.classList.toggle("open", on); $(".burger").setAttribute("aria-expanded", on); document.body.style.overflow = on ? "hidden" : ""; };
$(".burger").onclick = () => menu(!top_.classList.contains("open"));
addEventListener("keydown", (e) => e.key === "Escape" && menu(false));
/* one soft clock for the words and the film: a mouse wheel moves a goal and the page flows to it */
let goal = scrollY, at = scrollY, run = 0, last = 0;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const flow = (t) => {
  const d = Math.min(0.05, (t - last) / 1000) || 1 / 60; last = t; at += (goal - at) * (1 - Math.exp(-11 * d));
  if (Math.abs(goal - at) < 0.4) { at = goal; run = 0; } scrollTo({ top: at, behavior: "instant" }); if (run) run = requestAnimationFrame(flow);
};
const glide = (y) => { if (!run) { at = scrollY; last = performance.now(); run = requestAnimationFrame(flow); } goal = Math.max(0, Math.min(root.scrollHeight - innerHeight, y)); };
addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.shiftKey || e.defaultPrevented || calm.matches || top_.classList.contains("open") || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  e.preventDefault(); const d = e.deltaY * (e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? innerHeight : 1); glide((run ? goal : scrollY) + Math.max(-240, Math.min(240, d)));
}, { passive: false });
/* keys, the scroll bar, a finger: the browser moves the page itself, so the clock lets go */
const free = () => { cancelAnimationFrame(run); run = 0; };
["keydown", "pointerdown", "touchstart"].forEach((k) => addEventListener(k, free, { passive: true }));
let was = scrollY;
const tone = () => {
  const y = scrollY; if (Math.abs(y - was) > 6) { top_.classList.toggle("away", y > was && y > innerHeight * 0.35); was = y; }
  const s = parts.find((p) => { const r = p.getBoundingClientRect(); return r.top <= 34 && r.bottom > 34; }); if (s) root.dataset.tone = s.dataset.tone; };
addEventListener("scroll", tone, { passive: true }); tone();
/* a link into the film goes to the place where its words stand */
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); menu(false); free();
  const n = $(a.getAttribute("href")), y = n.dataset.from ? (+n.dataset.from + 0.15) * innerHeight : n.id === "top" ? 0 : n.getBoundingClientRect().top + scrollY;
  scrollTo({ top: y, behavior: Math.abs(y - scrollY) > innerHeight * 3 ? "instant" : "smooth" });
});

/* ---- the words over the film ---- */
const notes = $$(".note").map((n) => ({ n, a: +n.dataset.from, b: +n.dataset.to, k: n.dataset.shade ?? 1 }));
/* the words stand still and light up one after another with the scroll, then go out the same way */
const IN = 0.5, lit = (n) => { n.w = $$("h2,p", n.n).flatMap((e) => { const t = e.textContent; e.setAttribute("aria-label", t); e.innerHTML = t.split(" ").map((x) => `<span aria-hidden="true">${x}</span>`).join(" "); return [...e.children]; }); n.was = -1; };
const lay = () => notes.forEach(({ n, a, b, hero }) => { if (hero) return; n.style.top = (a - IN) * innerHeight + "px"; n.style.height = `calc(${(b - a + IN + 0.36) * innerHeight}px + 100svh)`; });
let w0 = innerWidth; lay(); addEventListener("resize", () => { if (innerWidth === w0 && "ontouchstart" in window) return; w0 = innerWidth; lay(); });
/* the first words have the same shade behind them, on a phone */
notes.push({ n: $(".hero"), a: 0, b: 0, k: 0, hero: 1 });
relight = () => notes.forEach((n) => n.hero || lit(n));
const shade = $(".shade"), box = $(".labels");
const film = new Promise((r) => (window.__film ? r(window.__film) : addEventListener("film", (e) => r(e.detail), { once: true })));
write();
const [{ K }, lab] = await Promise.all([film, fetch("/3d/iris/labels.json").then((r) => r.json())]);
const L = lab[K], spans = Object.entries(L.parts).map(([p, v]) => { const s = document.createElement("span"); s.className = v[0]; s.dataset.p = p; s.innerHTML = "<b></b>"; box.append(s); return { s, v }; });
write();
const words = $("[data-t=f4Title]"), n0 = L.ids[0], step = L.ids[1] - n0, cnt = L.ids.length;
dispatchEvent(new CustomEvent("hud", { detail: (y, p, fit, turn, lens) => {
  shade.style.opacity = Math.max(...notes.map(({ a, b, k }) => (K === "p" ? 1 : k) * ease(a - 0.42, a - 0.02, y) * (1 - ease(b + 0.05, b + 0.55, y)))).toFixed(3);
  /* the words are gone before they reach the gold */
  if (K === "p") { const o = 1 - ease(0.02, 0.13, y); $(".hero").style.opacity = o.toFixed(3); $(".hero").style.visibility = o ? "" : "hidden"; }
  for (const q of notes) if (!q.hero && q.w) {
    const i = clamp((y - q.a + IN) / IN), o = clamp((y - q.b - 0.02) / 0.34), k = i * (1 - o) === 0 ? 0 : i - o; if (k === q.was) continue; q.was = k;
    const m = q.w.length, soft = 0.4; q.w.forEach((e, j) => { const c = (j / m) * (1 - soft); e.style.opacity = (ease(c, c + soft, i) * (1 - ease(c, c + soft, o))).toFixed(3); });
    q.n.style.visibility = k ? "" : "hidden";
  }
  const on = (K === "p" ? ease(688, 704, p) : ease(668, 690, p)) * (1 - ease(748, 760, p)); box.style.opacity = on.toFixed(3); if (!on) return;
  const q = clamp((p - n0) / (step * (cnt - 1))) * (cnt - 1), i = Math.min(cnt - 2, Math.floor(q)), f = q - i, W = box.clientWidth, H = box.clientHeight;
  const X = (v) => ((v[1 + 2 * i] * (1 - f) + v[3 + 2 * i] * f - 0.5) / fit[0] + 0.5) * W, away = top_.classList.contains("away");
  /* the names hold on to their parts while the watch turns (the same sum as in gl.js) */
  const off = (u, w, r) => { const a = (u * 2 - 1) / lens[0], b = (1 - w * 2) / lens[1], d = a * turn[0] + b * turn[1], m = (x) => lens[2] + (1 - lens[2]) * ease(0, 0.36, Math.min(x, 1 - x)), e = m(u) * m(w) * 0.5; return [(r * turn[0] + a * d) * lens[0] * e, -(r * turn[1] + b * d) * lens[1] * e]; };
  /* on a phone the names stand in one column and only their lines differ in length */
  const col = K === "p" ? Math.min(W - 104, Math.max(...spans.filter((q) => q.v[0] === "r").map((q) => X(q.v))) + 12) : 0;
  for (const { s, v } of spans) {
    const r = L.r[s.dataset.p], [dx, dy] = off(v[1 + 2 * i] * (1 - f) + v[3 + 2 * i] * f, v[2 + 2 * i] * (1 - f) + v[4 + 2 * i] * f, r[i] * (1 - f) + r[i + 1] * f);
    const z = v[2 + 2 * i] * (1 - f) + v[4 + 2 * i] * f + dy, x = X(v) + (dx / fit[0]) * W, t = ((z - fit[3]) / fit[1] + 0.5) * H;
    if (K === "p" && v[0] === "r") s.style.setProperty("--len", Math.max(8, col - x).toFixed(1) + "px");
    s.style.transform = `translate(${x.toFixed(1)}px,${t.toFixed(1)}px)` + (v[0] === "l" ? " translateX(-100%)" : "");
    s.style.opacity = x < 6 || x > W - 40 || t < (away ? (K === "p" ? 16 : 56) : K === "p" ? 70 : 118) || t > (K === "p" ? words.offsetTop - 34 : H * 0.97) ? 0 : 1;
  }
} }));
