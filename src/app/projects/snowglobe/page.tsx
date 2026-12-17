import type { Metadata } from "next";
import { CasePage } from "@/components/CasePage";

export const metadata: Metadata = { title: "스노우볼 꾸미기" };

export default function Page() {
  return <CasePage slug="snowglobe" />;
}
