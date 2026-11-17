#!/usr/bin/env node
/* scripts/film/frames.mjs
 *
 * Turns one mp4 into the frame set a <ScrollFilm> plays
 * (src/components/demo/film/ScrollFilm.tsx).
 *
 *   node scripts/film/frames.mjs --in <clip.mp4> --out public/demo/<slug>/film/<name>
 *        [--variant d|m]        d = desktop (default), m = phone portrait
 *        [--frames 120]         how many frames, sampled evenly across the (trimmed) clip
 *        [--width 1600]         output width (d: 1600, m: 720); height follows the aspect
 *        [--crop x,y,w,h]       crop in source pixels before scaling
 *        [--focus 0.5,0.5]      focal point (0..1) for the automatic crop to --aspect
 *        [--aspect 9:16]        output aspect (m default 9:16, d default: the clip's own)
 *        [--trim start,end]     seconds; only this part of the clip is sampled
 *        [--quality 70]         WebP quality for the frames
 *        [--key-quality 85]     WebP quality for the first and last frame (the resting states)
 *        [--fit]                fit the budget: lower --quality in steps of 5 (not below
 *                               --min-quality, default 60), then keep fewer frames, evenly spaced
 *        [--budget 7]           MB budget for --fit and the warning (d 7, m 3.5)
 *        [--denoise]            light hqdn3d pass: smaller files, less shimmer on AI clips
 *        [--base /demo/x/film/y]  public URL of --out (derived when --out is under public/)
 *
 * Writes into --out:
 *   d/0001.webp …          the frames (m/ for the phone set)
 *   poster.jpg             first frame as JPEG, for browsers without WebP (poster-m.jpg for m)
 *   manifest.json          { version, name, d: {count,width,height,path,ext,pad,bytes,rev,poster,blur},
 *                            m: {…}, poster }   running d and then m merges into one manifest
 *                          (rev is a content hash; the player appends ?v=<rev> to every frame URL)
 * and a tiny blurred placeholder inlined in the manifest as a data URI (blur).
 *
 * The phone set: either a separate 9:16 clip (it is only scaled), or the 16:9
 * clip cropped around --focus. Both variants should cover the same moment of
 * the clip (same --trim), because the player maps scroll progress onto each.
 *
 * Heavy: run it through the media lock when other agents are working,
 *   bash <evo>/lock.sh media node scripts/film/frames.mjs …
 *
 * Needs ffmpeg/ffprobe and cwebp (Homebrew: /opt/homebrew/bin). No npm deps.
 */

import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..", "..");

function bin(name) {
  for (const dir of ["/opt/homebrew/bin", "/usr/local/bin", "/usr/bin"]) {
    const p = path.join(dir, name);
    if (existsSync(p)) return p;
  }
  return name; // hope it is on PATH
}
const FFMPEG = process.env.FFMPEG || bin("ffmpeg");
const FFPROBE = process.env.FFPROBE || bin("ffprobe");
const CWEBP = process.env.CWEBP || bin("cwebp");

/* ---------- arguments ---------- */

function parseArgs(argv) {
  const a = {};
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (!k.startsWith("--")) fail(`unexpected argument "${k}"`);
    const n = argv[i + 1];
    if (n === undefined || n.startsWith("--")) a[k.slice(2)] = true;
    else {
      a[k.slice(2)] = n;
      i++;
    }
  }
  return a;
}

function fail(msg) {
  console.error(`frames.mjs: ${msg}`);
  process.exit(1);
}

function nums(s, n, name) {
  const v = String(s)
    .split(",")
    .map((x) => Number(x.trim()));
  if (v.length !== n || v.some((x) => !Number.isFinite(x)))
    fail(`--${name} needs ${n} comma-separated numbers, got "${s}"`);
  return v;
}

function ratio(s) {
  const m = String(s).match(/^(\d+(?:\.\d+)?)[:/x](\d+(?:\.\d+)?)$/);
  if (m) return Number(m[1]) / Number(m[2]);
  const v = Number(s);
  if (Number.isFinite(v) && v > 0) return v;
  fail(`--aspect must look like 9:16, got "${s}"`);
}

/* ---------- processes ---------- */

function run(cmd, args, { capture = false } = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    let err = "";
    p.stdout.on("data", (d) => {
      if (capture) out += d;
    });
    p.stderr.on("data", (d) => {
      err += d;
      if (err.length > 20000) err = err.slice(-20000);
    });
    p.on("error", (e) =>
      reject(new Error(`${path.basename(cmd)}: ${e.message}`)),
    );
    p.on("close", (code) => {
      if (code === 0) resolve(out);
      else
        reject(
          new Error(
            `${path.basename(cmd)} exited ${code}\n${err.trim().split("\n").slice(-12).join("\n")}`,
          ),
        );
    });
  });
}

async function pool(items, size, fn) {
  let next = 0;
  const workers = Array.from({ length: Math.min(size, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      await fn(items[i], i);
    }
  });
  await Promise.all(workers);
}

/* ---------- probing ---------- */

async function probe(file) {
  const json = await run(
    FFPROBE,
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=width,height,r_frame_rate,avg_frame_rate,duration,color_space,color_range:stream_side_data=rotation:format=duration",
      "-of",
      "json",
      file,
    ],
    { capture: true },
  );
  const j = JSON.parse(json);
  const s = j.streams?.[0];
  if (!s) fail(`no video stream in ${file}`);
  const rot = Number(s.side_data_list?.find((d) => "rotation" in d)?.rotation || 0);
  const quarter = Math.abs(rot) % 180 === 90;
  const [fn, fd] = String(s.avg_frame_rate || s.r_frame_rate || "24/1")
    .split("/")
    .map(Number);
  return {
    // ffmpeg auto-rotates while decoding, so the frames come out upright.
    width: quarter ? s.height : s.width,
    height: quarter ? s.width : s.height,
    fps: fd ? fn / fd : fn,
    duration: Number(s.duration || j.format?.duration || 0),
    colorSpace: s.color_space || "unknown",
  };
}

/** Counts the frames the extraction pass will see (same seek, same span). */
async function countFrames(input, seekArgs) {
  const out = await run(
    FFMPEG,
    [
      "-hide_banner",
      "-nostats",
      ...seekArgs.pre,
      "-i",
      input,
      ...seekArgs.post,
      "-map",
      "0:v:0",
      "-an",
      "-progress",
      "pipe:1",
      "-f",
      "null",
      "-",
    ],
    { capture: true },
  );
  const all = [...out.matchAll(/^frame=(\d+)/gm)];
  return all.length ? Number(all[all.length - 1][1]) : 0;
}

/* ---------- main ---------- */

async function main() {
  const a = parseArgs(process.argv.slice(2));
  if (!a.in || !a.out) {
    console.error(
      "usage: node scripts/film/frames.mjs --in clip.mp4 --out public/demo/<slug>/film/<name> [--variant d|m] [--frames 120] [--width 1600] [--crop x,y,w,h | --focus 0.5,0.5 --aspect 9:16] [--trim start,end] [--quality 70]",
    );
    process.exit(2);
  }
  const variant = a.variant === "m" ? "m" : "d";
  if (a.variant && a.variant !== "d" && a.variant !== "m")
    fail(`--variant must be d or m, got "${a.variant}"`);

  const input = path.resolve(String(a.in));
  if (!existsSync(input)) fail(`no such file ${input}`);
  const outDir = path.resolve(String(a.out));
  const name = path.basename(outDir);

  let base = a.base ? String(a.base).replace(/\/$/, "") : null;
  if (!base) {
    const pub = path.join(REPO, "public");
    if (!outDir.startsWith(pub + path.sep))
      fail("--out is not under public/, pass --base with its public URL");
    base = "/" + path.relative(pub, outDir).split(path.sep).join("/");
  }

  const src = await probe(input);
  const quality = Number(a.quality ?? 70);
  const keyQuality = Number(a["key-quality"] ?? 85);
  const want = Math.max(1, Math.round(Number(a.frames ?? 120)));
  const budgetMB = Number(a.budget ?? (variant === "d" ? 7 : 3.5));

  /* Span. */
  let t0 = 0;
  let t1 = src.duration;
  if (a.trim) {
    [t0, t1] = nums(a.trim, 2, "trim");
    if (!(t1 > t0)) fail("--trim end must be after start");
  }
  const seek = { pre: [], post: [] };
  if (a.trim) {
    seek.pre.push("-ss", t0.toFixed(3));
    seek.post.push("-t", (t1 - t0).toFixed(3));
  }

  /* Geometry: crop (source px), then scale. */
  let crop = null;
  let outAspect = null; // set when the output aspect is prescribed rather than the crop's own
  if (a.crop) {
    const [x, y, w, h] = nums(a.crop, 4, "crop").map(Math.round);
    if (x < 0 || y < 0 || x + w > src.width || y + h > src.height)
      fail(`--crop ${a.crop} is outside the ${src.width}x${src.height} clip`);
    crop = { x, y, w, h };
  } else {
    const aspect = a.aspect ? ratio(a.aspect) : variant === "m" ? 9 / 16 : null;
    const [fx, fy] = a.focus ? nums(a.focus, 2, "focus") : [0.5, 0.5];
    const srcAspect = src.width / src.height;
    if (aspect && Math.abs(srcAspect / aspect - 1) > 0.01) {
      outAspect = aspect;
      let w = src.width;
      let h = src.height;
      if (srcAspect > aspect) w = Math.round((src.height * aspect) / 2) * 2;
      else h = Math.round(src.width / aspect / 2) * 2;
      const x = Math.round(Math.min(Math.max((src.width - w) * fx, 0), src.width - w));
      const y = Math.round(Math.min(Math.max((src.height - h) * fy, 0), src.height - h));
      crop = { x, y, w, h };
    }
  }
  const cw = crop ? crop.w : src.width;
  const ch = crop ? crop.h : src.height;
  const outW = Math.round(Number(a.width ?? (variant === "d" ? 1600 : 720)) / 2) * 2;
  // A prescribed aspect wins over the crop's even-pixel rounding (720x1280, not 720x1278).
  const outH = Math.round((outAspect ? outW / outAspect : (outW * ch) / cw) / 2) * 2;

  /* Frame selection: exactly N frames, evenly spaced over the M in the span.
     Frame n is kept when it is the nearest frame to some k*(M-1)/(N-1). */
  const M = await countFrames(input, seek);
  if (!M) fail("could not count the frames in the clip (or the trim is empty)");
  const N = Math.min(want, M);
  if (N < want) console.warn(`only ${M} frames in the span, using ${N} instead of ${want}`);
  const R = N > 1 ? (N - 1) / (M - 1) : 0;
  const select =
    N === M
      ? null
      : N === 1
        ? "select='eq(n\\,0)'"
        : `select='eq(n\\,round(round(n*${R.toPrecision(15)})/${R.toPrecision(15)}))'`;

  // Unflagged HD clips are BT.709 in practice; swscale would assume BT.601.
  const matrix =
    src.colorSpace === "unknown" || src.colorSpace === "reserved"
      ? src.height >= 720
        ? "bt709"
        : "bt601"
      : "auto";

  const filters = [
    select,
    a.denoise ? "hqdn3d=1.5:1.5:4:4" : null,
    crop ? `crop=${crop.w}:${crop.h}:${crop.x}:${crop.y}` : null,
    `scale=${outW}:${outH}:flags=lanczos+accurate_rnd+full_chroma_int:in_color_matrix=${matrix}`,
    "format=rgb24",
  ].filter(Boolean);

  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "film-frames-"));
  const vDir = path.join(outDir, variant);
  try {
    console.log(
      `${path.basename(input)}: ${src.width}x${src.height} ${src.fps.toFixed(2)} fps, ${src.duration.toFixed(2)} s` +
        (a.trim ? `, trim ${t0}-${t1} s` : "") +
        `\n  ${M} frames in span, taking ${N}` +
        (crop ? `, crop ${crop.w}x${crop.h}+${crop.x}+${crop.y}` : "") +
        `, out ${variant} ${outW}x${outH}`,
    );

    await run(FFMPEG, [
      "-hide_banner",
      "-loglevel",
      "error",
      ...seek.pre,
      "-i",
      input,
      ...seek.post,
      "-map",
      "0:v:0",
      "-an",
      "-vf",
      filters.join(","),
      "-fps_mode",
      "vfr",
      "-compression_level",
      "1",
      "-start_number",
      "1",
      path.join(tmp, "%04d.png"),
    ]);
    const extracted = (await fs.readdir(tmp)).filter((f) => f.endsWith(".png")).sort();
    if (extracted.length !== N)
      console.warn(`  expected ${N} frames, ffmpeg wrote ${extracted.length}`);
    if (!extracted.length) fail("ffmpeg wrote no frames");

    const conc = Math.max(2, Math.min(4, os.cpus().length - 2));
    let pngs = extracted;
    let pad = 4;
    const frameName = (i) => `${String(i + 1).padStart(pad, "0")}.webp`;

    /* Encodes `list` (in order) as the variant's frames at quality q. The
       first and last frame are the resting states, so they get keyQuality. */
    const encode = async (q, list) => {
      pad = Math.max(4, String(list.length).length);
      await fs.rm(vDir, { recursive: true, force: true });
      await fs.mkdir(vDir, { recursive: true });
      await pool(list, conc, async (png, i) => {
        const key = i === 0 || i === list.length - 1;
        await run(CWEBP, [
          "-quiet",
          "-metadata",
          "none",
          "-q",
          String(key ? Math.max(q, keyQuality) : q),
          "-m",
          "6",
          "-sharp_yuv",
          path.join(tmp, png),
          "-o",
          path.join(vDir, frameName(i)),
        ]);
      });
      let total = 0;
      for (let i = 0; i < list.length; i++)
        total += (await fs.stat(path.join(vDir, frameName(i)))).size;
      return total;
    };

    let q = quality;
    let bytes = await encode(q, pngs);
    if (a.fit) {
      /* Quality first, but not below the floor: on textured footage WebP
         size barely moves under q60 while the artefacts start to show.
         Past that, fewer frames, still evenly spaced. */
      const floorQ = Number(a["min-quality"] ?? 60);
      const budget = budgetMB * 1e6;
      while (bytes > budget && q - 5 >= floorQ) {
        q -= 5;
        console.log(`  ${(bytes / 1e6).toFixed(2)} MB is over ${budgetMB} MB, re-encoding at q${q}`);
        bytes = await encode(q, pngs);
      }
      for (let tries = 0; bytes > budget && tries < 3; tries++) {
        const n2 = Math.max(48, Math.floor(pngs.length * (budget / bytes) * 0.97));
        if (n2 >= pngs.length) break;
        const all = extracted;
        pngs = Array.from({ length: n2 }, (_, k) =>
          all[Math.round((k * (all.length - 1)) / Math.max(1, n2 - 1))],
        );
        console.log(`  ${(bytes / 1e6).toFixed(2)} MB is over ${budgetMB} MB, keeping ${n2} frames at q${q}`);
        bytes = await encode(q, pngs);
      }
    }
    const count = pngs.length;

    /* Poster (JPEG, for no-WebP browsers) and the blurred placeholder. */
    const posterFile = variant === "d" ? "poster.jpg" : "poster-m.jpg";
    await run(FFMPEG, [
      "-hide_banner",
      "-loglevel",
      "error",
      "-y",
      "-i",
      path.join(tmp, pngs[0]),
      "-vf",
      "scale=out_range=pc,format=yuvj420p",
      "-q:v",
      "3",
      path.join(outDir, posterFile),
    ]);
    const blurPng = path.join(tmp, "blur.png");
    const blurWebp = path.join(tmp, "blur.webp");
    await run(FFMPEG, [
      "-hide_banner",
      "-loglevel",
      "error",
      "-y",
      "-i",
      path.join(tmp, pngs[0]),
      "-vf",
      `scale=${variant === "d" ? 48 : 27}:-2:flags=area,gblur=sigma=1.2`,
      blurPng,
    ]);
    await run(CWEBP, ["-quiet", "-q", "40", "-m", "6", blurPng, "-o", blurWebp]);
    const blur = `data:image/webp;base64,${(await fs.readFile(blurWebp)).toString("base64")}`;

    const firstBytes = (await fs.stat(path.join(vDir, frameName(0)))).size;
    const posterBytes = (await fs.stat(path.join(outDir, posterFile))).size;

    /* Content revision: frame URLs carry ?v=<rev>, so the files can be served
       as immutable and a regenerated set never mixes with cached old frames. */
    const hash = createHash("sha1");
    for (let i = 0; i < count; i++) hash.update(await fs.readFile(path.join(vDir, frameName(i))));
    hash.update(await fs.readFile(path.join(outDir, posterFile)));
    const rev = hash.digest("hex").slice(0, 10);

    /* Manifest (merged with the other variant if it is already there). */
    const manifestPath = path.join(outDir, "manifest.json");
    let manifest = { version: 1, name };
    if (existsSync(manifestPath)) {
      try {
        manifest = { ...JSON.parse(await fs.readFile(manifestPath, "utf8")), version: 1, name };
      } catch {
        console.warn("  manifest.json was unreadable, writing a fresh one");
      }
    }
    manifest[variant] = {
      count,
      width: outW,
      height: outH,
      path: `${base}/${variant}`,
      ext: "webp",
      pad,
      bytes,
      rev,
      poster: `${base}/${posterFile}?v=${rev}`,
      blur,
      source: {
        file: path.basename(input),
        trim: a.trim ? [t0, t1] : null,
        crop,
        frames: M,
        fps: Number(src.fps.toFixed(3)),
        quality: q,
        keyQuality,
      },
    };
    manifest.poster = (manifest.d || manifest.m).poster;
    const ordered = {
      version: manifest.version,
      name: manifest.name,
      poster: manifest.poster,
      ...(manifest.d ? { d: manifest.d } : {}),
      ...(manifest.m ? { m: manifest.m } : {}),
    };
    await fs.writeFile(manifestPath, JSON.stringify(ordered, null, 2) + "\n");

    const mb = bytes / 1e6;
    console.log(
      `  ${variant}: ${count} frames ${outW}x${outH} q${q} (first/last q${Math.max(q, keyQuality)})` +
        `\n  frames ${mb.toFixed(2)} MB, ${(bytes / count / 1024).toFixed(1)} KB avg, first ${(firstBytes / 1024).toFixed(1)} KB` +
        `\n  ${posterFile} ${(posterBytes / 1024).toFixed(1)} KB, blur ${blur.length} chars` +
        `\n  budget ${budgetMB} MB: ${mb <= budgetMB ? "OK" : "OVER (lower --quality, fewer --frames, or --fit)"}` +
        `\n  wrote ${path.relative(process.cwd(), manifestPath)}`,
    );
  } finally {
    if (!a["keep-temp"]) await fs.rm(tmp, { recursive: true, force: true });
  }
}

main().catch((e) => {
  console.error(`frames.mjs: ${e.message}`);
  process.exit(1);
});
