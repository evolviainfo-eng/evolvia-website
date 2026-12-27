import { ThreeD, threeDMetadata } from "@/components/three/ThreeD";

export const metadata = threeDMetadata("chair", "en");

export default function Page() {
  return <ThreeD slug="chair" locale="en" />;
}
