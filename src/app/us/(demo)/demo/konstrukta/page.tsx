import {
  KonstruktaPage,
  konstruktaMetadata,
} from "@/components/demo/konstrukta/KonstruktaPage";

export const metadata = konstruktaMetadata("us");

export default function Page() {
  return <KonstruktaPage locale="us" />;
}
