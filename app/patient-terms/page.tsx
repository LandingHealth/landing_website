import type { Metadata } from "next";
import PolicyPage from "@/components/sections/trust/PolicyPage";
import { patientTerms } from "@/legal/patient-terms";

export const metadata: Metadata = { title: `${patientTerms.title} | Landing`, description: patientTerms.description };

export default function PatientTermsPage() {
  return <PolicyPage policy={patientTerms} />;
}
