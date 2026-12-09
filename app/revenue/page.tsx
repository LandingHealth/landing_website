import type { Metadata } from "next";
import RevenueSection from "@/components/sections/Revenue";
import CtaSheet from "@/components/ui/CtaSheet";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";

export const metadata: Metadata = {
  title: "Revenue | Landing",
  description:
    "Two ways Landing adds revenue to a clinic. Estimate monthly remote therapeutic monitoring revenue in recovery and a paid home exercise program after discharge, from numbers you enter.",
};

export default function RevenuePage() {
  return (
    <main>
      <Sheet className="flex flex-col items-center text-center">
        <SectionHeading
          as="h1"
          align="center"
          title="Two ways Landing adds revenue to your clinic"
          lead="Monitoring patients in recovery, and a paid program after discharge."
        />
      </Sheet>
      <RevenueSection />
      <CtaSheet />
    </main>
  );
}
