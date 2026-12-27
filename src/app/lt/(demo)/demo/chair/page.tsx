import { ThreeD, threeDMetadata } from "@/components/three/ThreeD";

export const metadata = threeDMetadata("chair", "lt");

export default function Page() {
  return <ThreeD slug="chair" locale="lt" />;
}
