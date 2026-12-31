#!/usr/bin/env node
/* Brings the watch page (3D work "Iris") into this site.
 *
 *     node scripts/iris.mjs [path to evolvia-3d/watch]
 *
 * The page is made and rendered in its own folder. This copies its scripts,
 * styles, photographs and film to public/3d/iris, and writes its markup with
 * the words filled in to src/components/watch/iris.json, one body per
 * language. %HOME%, %WORK% and %ASK% become this site's addresses in
 * components/watch/Iris.tsx. Never edit the copies: change the original and
 * run this again, then scripts/blur.py if the card pictures changed. */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = join(dirname(fileURLToPath(import.meta.url)), "..");
const from = resolve(process.argv[2] ?? join(here, "../evolvia-3d/watch"));
const to = join(here, "public/3d/iris");
const at = (s) => s.replaceAll("page/", "/3d/iris/");

mkdirSync(to, { recursive: true });
for (const f of ["site.js", "player.js", "gl.js"]) writeFileSync(join(to, f), at(readFileSync(join(from, "page", f), "utf8")));
for (const f of ["site.css", "copy.js", "labels.json", "logo.svg", "switzer.woff2"]) cpSync(join(from, "page", f), join(to, f));
rmSync(join(to, "m2"), { recursive: true, force: true });
for (const d of ["ph", "m3"]) {
  rmSync(join(to, d), { recursive: true, force: true });
  cpSync(join(from, "page", d), join(to, d), { recursive: true });
}

const copy = (await import(pathToFileURL(join(from, "page/copy.js")).href)).default;
const page = readFileSync(join(from, "index.html"), "utf8");
const swap = (s, a, b) => {
  if (s.split(a).length !== 2) throw new Error(`expected once: ${a}`);
  return s.replace(a, () => b);
};
const body = (T, all) => {
  let s = page.slice(page.indexOf("<body>") + 6, page.indexOf("</body>"));
  s = swap(s, '<button class="lang" type="button"></button>', "");
  s = swap(s, '<a class="logo" href="#top" aria-label="evolvia."></a>', '<a class="logo" href="%HOME%" aria-label="evolvia."></a>');
  s = swap(s, '<a class="btn" data-t="endButton">', '<a class="btn" href="%ASK%" data-t="endButton">');
  s = swap(s, '<span class="logo"></span><p data-t="footer"></p>', `<a class="logo" href="%HOME%" aria-label="evolvia."></a><a class="go" href="%WORK%">${all}</a>`);
  s = s.replace(/(<[^>]*data-t="(\w+)"[^>]*>)(?=<\/)/g, (_, tag, k) => tag + T[k]);
  return at(s).trim();
};
writeFileSync(
  join(here, "src/components/watch/iris.json"),
  JSON.stringify(
    Object.fromEntries([["lt", "Visi darbai"], ["en", "All work"]].map(([l, all]) => [l, { description: copy[l].description, body: body(copy[l], all) }])),
    null,
    1,
  ) + "\n",
);
console.log("iris: page and media copied");
