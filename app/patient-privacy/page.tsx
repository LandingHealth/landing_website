import type { Metadata } from "next";
import PolicyPage from "@/components/sections/trust/PolicyPage";
import { patientPrivacy } from "@/legal/patient-privacy";

export const metadata: Metadata = { title: `${patientPrivacy.title} | Landing Health`, description: patientPrivacy.description };

export default function PatientPrivacyPage() {
  return <PolicyPage policy={patientPrivacy} />;
}
