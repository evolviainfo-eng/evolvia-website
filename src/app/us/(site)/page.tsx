import { Home, homeMetadata } from "@/components/site/Home";

export const metadata = homeMetadata("us");

export default function Page() {
  return <Home locale="us" />;
}
