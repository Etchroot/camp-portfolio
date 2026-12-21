import type { Metadata } from "next";
import { CasePage } from "@/components/CasePage";

export const metadata: Metadata = { title: "심해 원정대" };

export default function Page() {
  return <CasePage slug="deepsea" />;
}
