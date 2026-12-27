import { ThreeD, threeDMetadata } from "@/components/three/ThreeD";

export const metadata = threeDMetadata("scent", "us");

export default function Page() {
  return <ThreeD slug="scent" locale="us" />;
}
