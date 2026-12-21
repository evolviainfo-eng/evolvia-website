import { ClientCase, clientCaseMetadata } from "@/components/site/pages/ClientCase";

/* English-language sites only: the Lithuanian site has no page at this path. */
export const metadata = clientCaseMetadata("gracewood-carpentry");

export default function Page() {
  return <ClientCase slug="gracewood-carpentry" />;
}
