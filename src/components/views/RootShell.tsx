import type { ReactNode } from "react";
import type { Viewport } from "next";
import { Inter, Schibsted_Grotesk } from "next/font/google";
import Script from "next/script";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Choreo } from "@/components/ui/Choreo";
import { Scrollfx } from "@/components/ui/Scrollfx";
import { Analytics } from "@vercel/analytics/next";
import { businessJsonLd, webSiteJsonLd } from "@/content/schema";
import { getDictionary } from "@/i18n";
import { localeInfo, previewSiteScript, type Locale } from "@/i18n/config";

/* ─────────────────────────────────────────────────────────────
   The document shell of the demo pages, shared by the three demo root
   layouts (app/lt/(demo), app/en/(demo), app/us/(demo)).

   Each site is its own root layout for exactly one reason: <html lang> has
   to be right in the static HTML, and only a root layout renders <html>.
   Everything else about the shell is identical, so it lives here once.
   ───────────────────────────────────────────────────────────── */

/* Inter is the cross-platform fallback (self-hosted by next/font).
   On Apple devices the CSS stack resolves to real SF Pro first.
   latin-ext is required for Lithuanian diacritics: ą č ę ė į š ų ū ž. */
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

/* The display voice. Inter is the interface; it is not the brand, and a
   system typeface set at 74px is the single clearest tell that a page was
   assembled rather than designed. Schibsted Grotesk continues the wordmark's
   skeleton (a light grotesk, cut terminals, closed apertures) while having a
   character Inter deliberately does not.
   latin-ext is not optional here: ą č ę ė į š ų ū ž. */
const display = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-display",
  display: "swap",
});

export const rootViewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

/* Runs before hydration. Two jobs:
 *
 *  1. Paint the ground. The site is dark unless the visitor has chosen
 *     light.
 *  2. Arm the choreography. The reveal system hides `data-rise` elements
 *     behind `html[data-choreo]`; if that attribute were set by React on
 *     mount, everything above the fold would paint visible and then snap
 *     hidden.
 *
 *  The watchdog is the safety net: if Choreo never mounts (a JS error, a
 *  chunk that failed to load), the attribute is dropped after 4s and the
 *  page renders as plain visible content. It only ever *reveals* — it can
 *  never strand anything at opacity 0.
 */
const bootScript = `(function(){try{
if(localStorage.getItem('theme')!=='light'){document.documentElement.setAttribute('data-theme','dark');}
}catch(e){}
try{
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var d=document.documentElement;d.setAttribute('data-choreo','');
setTimeout(function(){if(!window.__choreo){d.removeAttribute('data-choreo');}},4000);
}catch(e){}})();`;

export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={localeInfo[locale].htmlLang}
      className={`${inter.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: previewSiteScript }} />
      </head>
      <body>
        {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
        <Script id="boot-init" strategy="beforeInteractive">
          {bootScript}
        </Script>
        {/* Sitewide structured data lives in content/schema.ts, derived from
            the same files that own the prices and the registration. A search
            result or an AI answer that quotes a number the site does not
            charge is worse than no structured data at all. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([businessJsonLd(locale), webSiteJsonLd(locale)]),
          }}
        />
        <a href="#main" className="skip-link">
          {getDictionary(locale).shell.skipLink}
        </a>
        <SmoothScroll />
        <Choreo />
        <Scrollfx />
        {children}
        {/* Cookieless page counting. It writes nothing to the visitor's
            device, so it needs no consent banner — but it does process the
            request, so the privacy notice names it. Only collects when the
            site is served from Vercel. */}
        <Analytics />
      </body>
    </html>
  );
}
