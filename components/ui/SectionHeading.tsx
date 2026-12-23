import type { ReactNode } from "react";
import { type } from "@/lib/site";

const layout = {
  left: { root: "max-w-3xl", text: "" },
  center: { root: "mx-auto flex max-w-3xl flex-col items-center text-center", text: "" },
  split: { root: "lg:grid lg:grid-cols-4 lg:gap-x-10", text: "lg:col-span-2" },
} as const;

export default function SectionHeading({
  title,
  lead,
  align = "center",
  as: Heading = "h2",
  className = "",
}: {
  title: ReactNode;
  lead?: ReactNode;
  align?: keyof typeof layout;
  as?: "h1" | "h2";
  className?: string;
}) {
  const { root, text } = layout[align];
  return (
    <div className={`${root} ${className}`}>
      <div className={text}>
        <Heading className={Heading === "h1" ? type.h1 : type.h2}>{title}</Heading>
        {lead && <p className={`${type.lead} ${Heading === "h1" ? "mt-6" : "mt-4"} max-w-2xl text-pretty ${align === "center" ? "mx-auto" : ""}`}>{lead}</p>}
      </div>
    </div>
  );
}
