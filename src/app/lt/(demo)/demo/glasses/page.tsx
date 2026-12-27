import { ThreeD, threeDMetadata } from "@/components/three/ThreeD";

export const metadata = threeDMetadata("glasses", "lt");

export default function Page() {
  return <ThreeD slug="glasses" locale="lt" />;
}
