import { ClientCase, clientCaseMetadata } from "@/components/site/pages/ClientCase";

/* US site: the same client case as on evolviaweb.com, in US English. */
export const metadata = clientCaseMetadata("gracewood-carpentry", "us");

export default function Page() {
  return <ClientCase slug="gracewood-carpentry" locale="us" />;
}
