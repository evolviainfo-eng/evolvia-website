import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { defaultLocale, localeInfo, locales, PREVIEW_SITE_COOKIE } from "@/i18n/config";
import { brandFont } from "@/components/site/SiteShell";
import { NotFound } from "@/components/site/pages/NotFound";
import { notFoundCopy } from "@/components/site/copy/not-found";
import "@/components/site/site.css";

/* The one 404 of all three sites.

   Each site has its own root layout, so there is no single layout to
   compose a not-found page from; `global-not-found` (enabled in
   next.config.ts) renders a whole document instead. The static export
   writes it once, as out/404.html, and the host serves it for every
   missing address on evolvia.lt and evolviaweb.com, which is why NotFound
   carries all three sites. It uses the site's stylesheet and brand font
   (the same variable SiteShell sets).

   Before paint the head script reads the address: on evolviaweb.com (or a
   preview switched to it with ?site=web, see vercel.json) it sets
   html[data-locale="en"], or "us" under /us, and lang, which shows that
   site's blocks, and swaps the tab title once the document has parsed
   (NotFound keeps it after hydration). Anything else reads in Lithuanian,
   as does the page without JavaScript. The test is the same as
   localeFromLocation() in i18n/config. */

const t = notFoundCopy[defaultLocale];

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const others = locales.filter((l) => l !== defaultLocale);
const head = `(function(){try{
var d=document.documentElement;
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('js');
var p=location.pathname;
var web=/(^|\\.)evolviaweb\\.com$/.test(location.hostname)||/(^|;\\s*)${PREVIEW_SITE_COOKIE}=web(;|$)/.test(document.cookie)||/^\\/(en|us)(\\/|$)/.test(p);
if(!web)return;
var l=/^\\/us(\\/|$)/.test(p)?'us':'en';
d.setAttribute('data-locale',l);
d.setAttribute('lang',${JSON.stringify(Object.fromEntries(others.map((l) => [l, localeInfo[l].htmlLang])))}[l]);
var t=${JSON.stringify(Object.fromEntries(others.map((l) => [l, notFoundCopy[l].metaTitle])))}[l];
document.addEventListener('DOMContentLoaded',function(){document.title=t;});
}catch(e){}})();`;

export default function GlobalNotFound() {
  return (
    <html
      lang={localeInfo[defaultLocale].htmlLang}
      data-tone="dark"
      className={brandFont.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: head }} />
      </head>
      <body>
        <NotFound />
        <Analytics />
      </body>
    </html>
  );
}
