import type { Metadata } from "next";
import RevenueSection from "@/components/sections/Revenue";
import CtaSheet from "@/components/ui/CtaSheet";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { container } from "@/lib/site";

export const metadata: Metadata = {
  title: "Revenue | Landing",
  description:
    "How Landing adds revenue to a clinic. The calculator estimates monthly remote therapeutic monitoring revenue in recovery and revenue from a paid home exercise program after discharge, from numbers the clinic enters.",
};

export default function RevenuePage() {
  return (
    <main>
      <Sheet bleed className={`${container} flex flex-col items-center pt-16 pb-10 text-center lg:pt-20 lg:pb-12`}>
        <SectionHeading
          as="h1"
          align="center"
          title="How Landing adds revenue to your clinic"
          lead="A clinic gets paid for monitoring patients in recovery and for a monthly program after discharge."
        />
      </Sheet>
      <RevenueSection />
      <CtaSheet />
    </main>
  );
}
