import type { Metadata, Viewport } from "next";
import { RootShell, rootViewport } from "@/components/views/RootShell";
import { rootMetadata } from "@/lib/seo";
import "../../globals.css";

/* Root layout of the US demo pages (evolviaweb.com/us/demo/...). Every page here is
   the same view as its Lithuanian counterpart, rendered with locale "us". */

export const metadata: Metadata = rootMetadata("us");
export const viewport: Viewport = rootViewport;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootShell locale="us">{children}</RootShell>;
}
