# evolvia-web

Evolvia's own site — a web-design studio selling to Lithuanian small
businesses. Next.js 16 (App Router, Turbopack), TypeScript, Tailwind v4,
`output: "export"` so it ships as plain static files.

```bash
npm run dev     # http://localhost:3030
npm run build   # static export into out/
```

## Deployment

Three sites, one codebase, one Vercel project. They do not link to each
other and there is no language switch.

| Site | Address | Export folder | Prices |
| --- | --- | --- | --- |
| Lithuanian | `evolvia.lt/kainos` | `out/lt` | EUR |
| British English | `evolviaweb.com/pricing` | `out/en` | GBP |
| American English | `evolviaweb.com/us/pricing` | `out/us` | USD |

The www hosts are canonical: `https://www.evolvia.lt` and
`https://www.evolviaweb.com` (the bare domains redirect to them in the
Vercel domain settings, which the code does not touch). Canonicals,
sitemaps, robots.txt, hreflang, structured data and every absolute
redirect use the www host, so nothing takes an extra hop.

`/brand/parasas-light.png` and `/brand/parasas-dark.png` are linked from
email signatures: never delete or rename them.

Code addresses every page by its Lithuanian path (`/kainos`);
`localizePath()` in `src/i18n/config.ts` turns it into the address of each
site. Each site has its own sitemap, robots.txt and canonical URLs; hreflang
pairs only `en-GB` with `en-US`.

- **`vercel.json`** is the live config, and Vercel's schema rejects unknown
  keys, so this section is its documentation.
  - **Redirects** (run before files): US visitors (`x-vercel-ip-country: US`)
    at the root of evolviaweb.com go to `/us` (307, temporary). The old
    English site at `evolvia.lt/en/...` and anything under `evolvia.lt/us`
    goes straight to `https://www.evolviaweb.com` (308), Lithuanian slugs
    mapped to English ones; `/lt/...` typed on evolviaweb.com goes straight
    to `https://www.evolvia.lt`.
    The export folders `/en` and `/lt` never show in an address. The 301s for
    pre-redesign evolvia.lt URLs still in Google's index stay.
  - **Rewrites** (run after files): evolviaweb.com serves `out/en` at its
    root, except `/us`, which is a real folder; every other host serves
    `out/lt`.
  - **Headers**: `X-Robots-Tag: noindex` on the demo pages and on every
    `llms.txt` / `llms-full.txt` (answer engines still read them; Google
    does not list them).

## Client cases and noindex

Every client is shown on every site (`components/site/copy/clients.ts`): the
home page has a lead band and a grid of the rest, `/darbai` has bands and a
larger grid. A client without a case page on a site links straight to the live
website. After changing a screenshot or a 3D picture run
`python3 scripts/blur.py`, which writes the blurred stand-ins.

The client cases (`/darbai/<slug>`, data in `components/site/copy/uk-cases.ts`
and `more-cases.ts`) and `/darbai` itself are `noindex, follow`, so a search
for a client's name finds the client's own website, not our page about it.
`sitePages` in `content/site.ts` is the one switch: `pageMetadata()` writes the
robots tag for every page marked `noindex` there, and the sitemaps leave
those pages out.
- **Preview deployments** have no evolviaweb.com host, so they show the
  Lithuanian site. `?site=web` on any preview address sets a cookie that
  makes it behave like evolviaweb.com until `?site=lt` clears it (a small
  script in every page sets the cookie, since Vercel drops Set-Cookie on
  static files);
  `/us/...` works on a preview directly. `?geo=US` on a preview root tries
  the US redirect without being in the US. None of this applies on the
  production hosts.
- **`netlify.toml` + `public/_redirects`**: the previous host. Both are
  Netlify syntax and are inert on Vercel. Kept so the old deploy keeps working
  during the switch; delete them once it is retired, but port anything in them
  to `vercel.json` first. They are not equivalent files and nothing warns you
  if a redirect quietly stops existing.

## The 3D work and the old demo sites

`/demo/iris` is the 3D work the site shows: the page of a watch, a finished
static page made in `evolvia-3d/watch` and copied in with
`node scripts/iris.mjs` (`components/watch`, files in `public/3d/iris`). The
site's own pages show it without any label; that it is Evolvia's own concept
and not a client commission is said at the end of the page itself and in the
`llms*.txt` files, and nowhere else.

The film, `public/3d/iris/m2` (62 MB), is **not in git**: it has to be made
lighter before this goes live. Until then run the script after a fresh clone,
and do not deploy.

`/demo/{konstrukta,fume,forma,skalsa}` are the older demo sites, for companies
that **do not exist**. They stay reachable by address, but nothing on the site
links to them. Every surface that shows one says so: a pinned honesty bar, a
closing strip, example contacts on `.demo` domains, and forms whose
confirmation states nothing was sent.

They are `noindex` twice over — a meta tag from `app/demo/layout.tsx` and the
HTTP header above. `robots.txt` deliberately does **not** disallow `/demo/`: a
crawler has to be allowed to fetch a page in order to read that it says
noindex.

If you touch these, the rule is that nothing may imply a real business.

## Motion

Two easing curves and five durations, defined as CSS custom properties in
`globals.css`. Nothing anywhere writes a raw `cubic-bezier()` or a raw
millisecond value.

**The two curves are springs, not beziers.** `--e-out` (damping 1.0) and
`--e-mass` (damping 0.8) are sampled off a damped harmonic oscillator and
emitted as CSS `linear()`, so the whole site gets real spring shape without a
line of JavaScript — which is what keeps server components from having to
become client components just to feel alive.

A `linear()` curve has a fixed duration, so it cannot inherit a finger's
velocity or be re-targeted mid-flight. **Anything a user can grab uses a real
JS spring instead**: `lib/spring.ts` holds the physics (Apple's momentum
projection, the presets, rubber-banding) and `lib/useSheet.ts` is the hook both
draggable surfaces share — the cart drawer on X, the mobile menu on Y. Adding a
third grabbable surface means extending that hook, not writing new physics.

Scroll reveals go through one primitive set — `data-rise`, `data-line`,
`data-wipe`, `data-sweep`, `data-settle` — watched by a single observer in
`components/ui/Choreo.tsx`. The hidden state is gated behind
`html[data-choreo]`, which the boot script sets before first paint and a
watchdog removes if the observer never arrives, so a JS failure can only ever
leave content visible.

**Never clip, scale to zero, or collapse the element being observed.** A
fully clipped element has no visible area, `IntersectionObserver` never reports
it, and the content stays blank forever. Clip a child instead — that is what
`data-sweep` does.

**Tailwind v4 emits `translate` and `scale` as their own CSS properties**, not
as `transform`. A transition list must name `translate`;
`transition-[transform,…]` next to a `translate-*` utility animates nothing.
The named `transition-transform` utility is fine — it covers all four.

**A custom property only animates if it is `@property`-registered.**
`--glass-blur` and `--glass-sat` are, which is what lets the header's material
thicken into place instead of jumping in one frame.

**Do not put `isolation: isolate` on an element containing a
`backdrop-filter`.** Isolation creates a backdrop root, and a backdrop root
means the filter samples only what is *inside* that element — so the glass
silently stops blurring. It is tempting when you want a negative `z-index`
layer; use the existing stacking context instead.

## Typography

Tracking is a function of size, not a value anyone picks per element:
`letter-spacing: calc(1.14px - 0.056em)` on every heading. The px term is
constant and the em term scales with the font, so the ratio shifts
continuously — about `+0.011em` at 17px, `−0.031em` at 45px, `−0.042em` at
80px. An `em` value alone cannot do this: em keeps the gap *proportionally
identical* at every size, and proportionally identical is exactly what looks
too loose on large text.

Leading is the one thing still solved per class, because it has to be solved
against that class's own `clamp()` — and the middle terms are fitted through
the viewport widths where the font-size clamp changes slope, or the ramp pins
to a bound mid-viewport instead of interpolating.

## Before shipping

```bash
npm run build
npx tsc --noEmit --incremental false
```

Plus the viewport-fit gate — horizontal overflow is invisible to every tool
that lies about mobile widths, so it is measured inside a real iframe at each
width and checked against `document.scrollWidth`. A failure is a layout bug, not
an artifact.
