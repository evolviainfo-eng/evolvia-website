import {
  SkalsaPage,
  skalsaMetadata,
} from "@/components/demo/skalsa/SkalsaPage";

export const metadata = skalsaMetadata("us");

export default function Page() {
  return <SkalsaPage locale="us" />;
}
