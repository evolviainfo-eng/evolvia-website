import { ClientCase, clientCaseMetadata } from "@/components/site/pages/ClientCase";

/* English only: the Lithuanian site has no page at this path. */
export const metadata = clientCaseMetadata("af-building-solutions");

export default function Page() {
  return <ClientCase slug="af-building-solutions" />;
}
