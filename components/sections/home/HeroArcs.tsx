type Arc = { r: number; stroke: string; width: number; dash?: string; scale?: boolean };

// Quarter circles around a corner, outermost first.
const arcs: ReadonlyArray<Arc> = [
  { r: 235, stroke: "stroke-orange", width: 3 },
  { r: 190, stroke: "stroke-blue", width: 2, dash: "8 9", scale: true },
  { r: 145, stroke: "stroke-blue", width: 2 },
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
      {arc.scale && <path d={scaleTicks(arc.r)} className="stroke-blue/60" strokeWidth={1} />}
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
