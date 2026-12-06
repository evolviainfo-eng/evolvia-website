import { Pricing, pricingMetadata } from "@/components/site/pages/Pricing";

export const metadata = pricingMetadata("us");

export default function Page() {
  return <Pricing locale="us" />;
}
