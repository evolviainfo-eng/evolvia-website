import { ThreeD, threeDMetadata } from "@/components/three/ThreeD";

export const metadata = threeDMetadata("chair", "us");

export default function Page() {
  return <ThreeD slug="chair" locale="us" />;
}
