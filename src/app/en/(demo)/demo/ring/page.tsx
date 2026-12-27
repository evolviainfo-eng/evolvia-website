import { ThreeD, threeDMetadata } from "@/components/three/ThreeD";

export const metadata = threeDMetadata("ring", "en");

export default function Page() {
  return <ThreeD slug="ring" locale="en" />;
}
