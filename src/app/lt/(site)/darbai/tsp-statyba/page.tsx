import { ClientCase, clientCaseMetadata } from "@/components/site/pages/ClientCase";

/* Lithuanian site only: the English-language sites have no page at this path. */
export const metadata = clientCaseMetadata("tsp-statyba", "lt");

export default function Page() {
  return <ClientCase slug="tsp-statyba" locale="lt" />;
}
