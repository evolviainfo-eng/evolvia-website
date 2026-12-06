import { ClientCase, clientCaseMetadata } from "@/components/site/pages/ClientCase";

/* US site: the same client case as on evolviaweb.com, in US English. The
   Lithuanian site has no page at this path. */
export const metadata = clientCaseMetadata("af-building-solutions", "us");

export default function Page() {
  return <ClientCase slug="af-building-solutions" locale="us" />;
}
