import type { Metadata } from "next";
import PolicyPage from "@/components/sections/trust/PolicyPage";
import { support } from "@/legal/support";

export const metadata: Metadata = { title: `${support.title} | Landing Health`, description: support.description };

export default function SupportPage() {
  return <PolicyPage policy={support} />;
}
