import type { Metadata } from "next";
import { CasePage } from "@/components/CasePage";

export const metadata: Metadata = { title: "잔향" };

export default function Page() {
  return <CasePage slug="janhyang" />;
}
