import type { Metadata } from "next";
import { CasePage } from "@/components/CasePage";

export const metadata: Metadata = { title: "냉톡" };

export default function Page() {
  return <CasePage slug="naengtalk" />;
}
