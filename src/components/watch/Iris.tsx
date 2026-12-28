import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { demoLayoutMetadata } from "@/components/demo/demoMetadata";
import { absoluteUrl, localeInfo, localizePath, previewSiteScript, type Locale } from "@/i18n/config";
import pages from "./iris.json";

/* The 3D work at /demo/iris: the page of a watch. It is a finished static page
   with its own styles and scripts, made outside this repo and copied in by
   scripts/iris.mjs, so it has its own document shell (app/<site>/(watch)) and
   none of the site's CSS. That the watch is Evolvia's own invention is said at
   the end of the page itself. */

const text = (locale: Locale) => pages[locale === "lt" ? "lt" : "en"];

export function irisMetadata(locale: Locale): Metadata {
  const title = "Iris · Evolvia";
  const { description } = text(locale);
  return {
    ...demoLayoutMetadata,
    metadataBase: new URL(localeInfo[locale].origin),
    title: { absolute: title },
    description,
    openGraph: { title, description, url: absoluteUrl("/demo/iris", locale), images: [{ url: "/3d/iris/og.jpg", width: 1200, height: 630 }] },
  };
}

export const irisViewport: Viewport = { themeColor: "#000f0b", width: "device-width", initialScale: 1, viewportFit: "cover" };

export function IrisShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={localeInfo[locale].htmlLang} data-site="" data-tone="dark" suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <link rel="preload" href="/3d/iris/switzer.woff2" as="font" type="font/woff2" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/3d/iris/site.css" />
        <script dangerouslySetInnerHTML={{ __html: previewSiteScript }} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

export function Iris({ locale }: { locale: Locale }) {
  const html = text(locale)
    .body.replaceAll("%HOME%", localizePath("/", locale))
    .replaceAll("%WORK%", localizePath("/darbai", locale))
    .replaceAll("%ASK%", localizePath("/kontaktai", locale));
  return <div style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />;
}
