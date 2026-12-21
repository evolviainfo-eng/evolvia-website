import { ClientCase, clientCaseMetadata } from "@/components/site/pages/ClientCase";

/* US site: the same client case as on evolviaweb.com, in US English. */
export const metadata = clientCaseMetadata("tucks-joinery", "us");

export default function Page() {
  return <ClientCase slug="tucks-joinery" locale="us" />;
}
