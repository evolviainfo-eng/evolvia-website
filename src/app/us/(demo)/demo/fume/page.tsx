import {
  FumePage,
  fumeMetadata,
} from "@/components/demo/fume/FumePage";

export const metadata = fumeMetadata("us");

export default function Page() {
  return <FumePage locale="us" />;
}
