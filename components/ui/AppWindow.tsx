import Image from "next/image";
import type { Screen } from "@/lib/app-screens";

// `phone` is the same screen captured in a narrow window, so its text stays readable below sm. The browser loads only the one it shows.
export default function AppWindow({ screen, phone, sizes, className = "" }: { screen: Screen; phone?: Screen; sizes: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-hair bg-white shadow-preview max-sm:shadow-none ${className}`}>
      <Image {...screen} alt={screen.alt} sizes={sizes} className={`h-auto w-full ${phone ? "hidden sm:block" : "block"}`} />
      {phone && <Image {...phone} alt={phone.alt} sizes="92vw" className="block h-auto w-full sm:hidden" />}
    </div>
  );
}
