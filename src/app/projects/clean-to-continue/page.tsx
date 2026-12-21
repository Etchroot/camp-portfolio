import type { Metadata } from "next";
import { CasePage } from "@/components/CasePage";

export const metadata: Metadata = { title: "Clean to Continue" };

export default function Page() {
  return <CasePage slug="clean-to-continue" />;
}
