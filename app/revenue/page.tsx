import type { Metadata } from "next";
import RevenueSection from "@/components/sections/Revenue";
import RevenueTimeline from "@/components/sections/RevenueTimeline";
import CtaSheet from "@/components/ui/CtaSheet";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";

export const metadata: Metadata = {
  title: "Revenue | Landing",
  description:
    "How Landing adds revenue to a clinic. The calculator estimates monthly remote therapeutic monitoring revenue in recovery and revenue from a paid home exercise program after discharge, from numbers the clinic enters.",
};

export default function RevenuePage() {
  return (
    <main>
      <Sheet className="flex flex-col items-center text-center">
        <SectionHeading
          as="h1"
          align="center"
          title="How Landing adds revenue to your clinic"
          lead="A clinic gets paid for monitoring patients in recovery and for a monthly program after discharge."
        />
        <div className="mt-14 w-full lg:mt-20">
          <RevenueTimeline />
        </div>
      </Sheet>
      <RevenueSection />
      <CtaSheet />
    </main>
  );
}
