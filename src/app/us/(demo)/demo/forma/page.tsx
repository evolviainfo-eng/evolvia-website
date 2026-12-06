import {
  FormaPage,
  formaMetadata,
} from "@/components/demo/forma/FormaPage";

export const metadata = formaMetadata("us");

export default function Page() {
  return <FormaPage locale="us" />;
}
