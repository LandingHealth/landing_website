type Arc = { r: number; stroke: string; width: number; dash?: string; scale?: boolean };

// Quarter circles around a corner, outermost first.
const arcs: ReadonlyArray<Arc> = [
  { r: 235, stroke: "stroke-brand", width: 3 },
  { r: 190, stroke: "stroke-white/75", width: 2, dash: "8 9", scale: true },
  { r: 145, stroke: "stroke-brand", width: 2 },
];

const quarter = (r: number) => `M0 ${r} A${r} ${r} 0 0 0 ${r} 0`;

// A goniometer scale on the outside of the dashed arc: a fine tick every 5 degrees and a longer one every 15.
function scaleTicks(r: number) {
  return Array.from({ length: 17 }, (_, index) => {
    const degrees = (index + 1) * 5;
    const angle = (degrees * Math.PI) / 180;
    const outer = r + (degrees % 15 === 0 ? 10 : 6);
    const point = (radius: number) => `${(radius * Math.cos(angle)).toFixed(2)} ${(radius * Math.sin(angle)).toFixed(2)}`;
    return `M${point(r + 2)}L${point(outer)}`;
  }).join("");
}

function ArcPaths({ arc }: { arc: Arc }) {
  return (
    <>
      <path d={quarter(arc.r)} className={arc.stroke} strokeWidth={arc.width} strokeDasharray={arc.dash} />
      {arc.scale && <path d={scaleTicks(arc.r)} className="stroke-white/50" strokeWidth={1} />}
    </>
  );
}

// One corner's arcs.
export function CornerArcs({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 320 320" fill="none" className={className}>
      {arcs.map((arc) => (
        <ArcPaths key={arc.r} arc={arc} />
      ))}
    </svg>
  );
}

const joinOffsets = {
  sheet: "-bottom-40 hidden sm:block lg:-bottom-56",
  footer: "-top-40 hidden lg:-top-88 sm:[body:has([data-closing])_&]:block",
} as const;

// The half circle on the right edge where the closing sheet meets the footer. The sheet and the footer each render the same
// half circle at the same place and clip their own part, so the arcs cross the join with no break. The circle's middle sits on
// the join, and 64px above the join from lg, where the larger circle would not fit in the footer. The footer's part shows only
// on a page that ends in the closing sheet.
export function JoinArcs({ part }: { part: keyof typeof joinOffsets }) {
  return (
    <div aria-hidden data-join-arcs={part} className={`pointer-events-none absolute right-0 -z-10 ${joinOffsets[part]}`}>
      <CornerArcs className="size-40 rotate-180 lg:size-72" />
      <CornerArcs className="size-40 -scale-x-100 lg:size-72" />
    </div>
  );
}
