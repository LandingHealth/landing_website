import type { ReactNode } from "react";
import { container, sectionPad } from "@/lib/site";

const tones = {
  white: { sheet: "bg-white", under: "bg-tint" },
  tint: { sheet: "bg-tint [--reveal-mask:var(--color-tint)]", under: "bg-white" },
  blue: { sheet: "blue-fill [--reveal-mask:var(--color-action)]", under: "bg-white" },
} as const;

const surfaces = { white: "bg-white", tint: "bg-tint", blue: "bg-action" } as const satisfies Record<keyof typeof tones, string>;

const corners = {
  top: "rounded-t-3xl sm:rounded-t-[2.5rem]",
  bottom: "rounded-b-3xl sm:rounded-b-[2.5rem]",
  both: "rounded-3xl sm:rounded-[2.5rem]",
} as const;

// The rounded corners reveal the other tone, which reads as this sheet overlapping its neighbor without negative margins.
// Pass under when the sheet above is not the tone's usual neighbor.
export default function Sheet({
  tone = "white",
  round,
  under,
  id,
  label,
  bleed = false,
  className = "",
  children,
}: {
  tone?: keyof typeof tones;
  round?: keyof typeof corners;
  under?: keyof typeof tones;
  id?: string;
  label?: string;
  bleed?: boolean;
  className?: string;
  children: ReactNode;
}) {
  // scroll-mt matches the sticky header (h-16 and its 1px border), so an anchored sheet lands just under it.
  const section = (
    <section
      id={id}
      aria-label={label}
      className={`scroll-mt-[65px] ${tones[tone].sheet} ${round ? corners[round] : ""} ${bleed ? className : sectionPad}`}
    >
      {bleed ? children : <div className={`${container} ${className}`}>{children}</div>}
    </section>
  );
  return round ? <div className={under ? surfaces[under] : tones[tone].under}>{section}</div> : section;
}
