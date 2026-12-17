import type { Metadata } from "next";
import { CasePage } from "@/components/CasePage";

export const metadata: Metadata = { title: "누가할래" };

export default function Page() {
  return <CasePage slug="nugahallae" />;
}
