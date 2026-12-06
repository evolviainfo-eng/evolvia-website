import type { ReactNode } from "react";
import type { Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { businessJsonLd, webSiteJsonLd } from "@/content/schema";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { localeInfo, previewSiteScript, type Locale } from "@/i18n/config";
import { Motion } from "./Motion";
import { PointerField } from "./PointerField";
import { EnquiryHost } from "./enquiry/EnquiryHost";
import { getCopy } from "./copy";
import "./site.css";

/* ─────────────────────────────────────────────────────────────
   The document shell for the three sites (every page except the demos,
   which keep their own shell in app/<site>/(demo) so their Tailwind styles
   never meet this stylesheet). One root layout per site, because
   <html lang> must be right in the static HTML; everything else lives here
   once.
   ───────────────────────────────────────────────────────────── */

/* Instrument Sans, the brand's one typeface (brand guidelines v4): 600 for
   headings, 500 for interface and buttons, 400 for text. The variable name
   is what site.css reads. latin-ext carries ą č ę ė į š ų ū ž. Code shown
   inside the drawn product windows uses the system monospace, which is not
   a brand face. */
export const brandFont = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-brand",
  display: "swap",
});

export const siteViewport: Viewport = {
  themeColor: "#0b0b0b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/* Before first paint: marks that JavaScript is on (headlines wait hidden
   for their reveal) unless the visitor asked for less motion. A CSS
   timeout shows everything anyway if the script never arrives. Then the
   preview-only site switch (previewSiteScript). */
const boot = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js')}catch(e){};`;

export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const c = getCopy(locale);
  return (
    <html
      lang={localeInfo[locale].htmlLang}
      data-tone="dark"
      className={brandFont.variable}
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot + previewSiteScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([businessJsonLd(locale), webSiteJsonLd(locale)]) }}
        />
        <a href="#main" className="skip-link">
          {c.chrome.skip}
        </a>
        <LocaleProvider locale={locale}>
          <Motion />
          <div className="rails" aria-hidden="true" />
          <PointerField />
          {children}
          <EnquiryHost />
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  );
}
