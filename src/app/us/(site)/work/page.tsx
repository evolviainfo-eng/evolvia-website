import { Work, workMetadata } from "@/components/site/pages/Work";

export const metadata = workMetadata("us");

export default function Page() {
  return <Work locale="us" />;
}
