import type { Figure } from "@/lib/reading";
import { type } from "@/lib/site";

// A large figure at the end of a list row, with its unit in small type under it.
export default function RowFigure({ figure, className = "" }: { figure: Figure; className?: string }) {
  return (
    <p className={className}>
      <span className={`${type.rowFigure} block`}>{figure.value}</span>
      <span className={`${type.caption} mt-1.5 block text-balance text-mute`}>{figure.unit}</span>
    </p>
  );
}
