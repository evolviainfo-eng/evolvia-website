import { IrisShell, irisMetadata, irisViewport } from "@/components/watch/Iris";

export const metadata = irisMetadata("en");
export const viewport = irisViewport;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <IrisShell locale="en">{children}</IrisShell>;
}
