import { Services, servicesMetadata } from "@/components/site/pages/Services";

export const metadata = servicesMetadata("us");

export default function Page() {
  return <Services locale="us" />;
}
