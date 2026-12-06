import { ClientCase, clientCaseMetadata } from "@/components/site/pages/ClientCase";

/* US site: the same client case as on evolviaweb.com, in US English. The
   Lithuanian site has no page at this path. */
export const metadata = clientCaseMetadata("gilt-edged-bathrooms", "us");

export default function Page() {
  return <ClientCase slug="gilt-edged-bathrooms" locale="us" />;
}
