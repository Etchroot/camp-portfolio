import type { Metadata } from "next";
import { CasePage } from "@/components/CasePage";

export const metadata: Metadata = { title: "이매진아레나" };

export default function Page() {
  return <CasePage slug="imaginarena" />;
}
