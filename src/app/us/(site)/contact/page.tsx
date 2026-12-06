import { Contact, contactMetadata } from "@/components/site/pages/Contact";

export const metadata = contactMetadata("us");

export default function Page() {
  return <Contact locale="us" />;
}
