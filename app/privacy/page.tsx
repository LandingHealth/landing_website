import type { Metadata } from "next";
import PolicyPage from "@/components/sections/trust/PolicyPage";
import { privacy } from "@/legal/privacy";

export const metadata: Metadata = { title: `${privacy.title} | Landing`, description: privacy.description };

export default function PrivacyPage() {
  return <PolicyPage policy={privacy} />;
}
