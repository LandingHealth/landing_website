import RevenueCalculator from "@/components/RevenueCalculator";
import Sheet from "@/components/ui/Sheet";

export default function RevenueSection() {
  return (
    <Sheet id="calculator" tone="sky" round="top">
      <RevenueCalculator />
    </Sheet>
  );
}
