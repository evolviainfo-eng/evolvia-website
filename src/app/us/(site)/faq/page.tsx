import { FaqPage, faqPageMetadata } from "@/components/site/pages/FaqPage";

export const metadata = faqPageMetadata("us");

export default function Page() {
  return <FaqPage locale="us" />;
}
