import Image from "next/image";
import type { ReactNode } from "react";
import type { Screen } from "@/lib/app-screens";

export default function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`overflow-hidden rounded-[2.25rem] border-[7px] border-charcoal bg-white shadow-preview ${className}`}>{children}</div>;
}

export function PhoneScreen({ screen, className }: { screen: Screen; className?: string }) {
  return (
    <PhoneFrame className={className}>
      <Image {...screen} alt={screen.alt} sizes="280px" className="block h-auto w-full" />
    </PhoneFrame>
  );
}
