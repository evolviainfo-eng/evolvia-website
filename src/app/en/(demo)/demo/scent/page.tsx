import { ThreeD, threeDMetadata } from "@/components/three/ThreeD";

export const metadata = threeDMetadata("scent", "en");

export default function Page() {
  return <ThreeD slug="scent" locale="en" />;
}
