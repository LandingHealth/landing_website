import type { Metadata } from "next";
import PolicyPage from "@/components/sections/trust/PolicyPage";
import { support } from "@/legal/support";

export const metadata: Metadata = { title: `${support.title} | Landing`, description: support.description };

export default function SupportPage() {
  return <PolicyPage policy={support} />;
}
