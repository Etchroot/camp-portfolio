import type { Metadata } from "next";
import { CasePage } from "@/components/CasePage";

export const metadata: Metadata = { title: "비눗방울은 괜찮잖아" };

export default function Page() {
  return <CasePage slug="bubble" />;
}
