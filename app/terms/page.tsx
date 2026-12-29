import type { Metadata } from "next";
import PolicyPage from "@/components/sections/trust/PolicyPage";
import { textMessageTerms } from "@/legal/text-message-terms";

export const metadata: Metadata = { title: `${textMessageTerms.title} | Landing`, description: textMessageTerms.description };

export default function TermsPage() {
  return <PolicyPage policy={textMessageTerms} />;
}
