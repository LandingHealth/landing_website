type Arc = { r: number; stroke: string; width: number; dash?: string; band?: boolean; scale?: boolean };

// Quarter circles around a corner, outermost first. In the hero each runs from the page edge to the header line,
// so no end shows, and they stay clear of the hero text from xl up.
const arcs: ReadonlyArray<Arc> = [
  { r: 280, stroke: "stroke-sky", width: 10, band: true },
  { r: 235, stroke: "stroke-orange", width: 3 },
  { r: 190, stroke: "stroke-blue", width: 2, dash: "8 9", scale: true },
  { r: 145, stroke: "stroke-blue", width: 2 },
];

const quarter = (r: number) => `M0 ${r} A${r} ${r} 0 0 0 ${r} 0`;

// A goniometer scale on the outside of the dashed arc: a fine tick every 5 degrees and a longer one every 15.
// The ticks stay inside the dashed arc's 24px mask, so they draw in with it.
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

// One corner's arcs. `band` adds the thick sky band outside the others. `drawIn` draws each arc in through a mask path,
// so the dashed arc and its ticks draw in the same way as the solid ones.
export function CornerArcs({ id, band = true, drawIn = false, className }: { id: string; band?: boolean; drawIn?: boolean; className: string }) {
  const shown = arcs.filter((arc) => band || !arc.band);
  return (
    <svg aria-hidden viewBox="0 0 320 320" fill="none" className={className}>
      {drawIn && (
        <defs>
          {shown.map(({ r }, index) => (
            <mask key={r} id={`${id}-${index}`} maskUnits="userSpaceOnUse" x="-40" y="-40" width="400" height="400">
              <path
                d={quarter(r)}
                stroke="white"
                strokeWidth="24"
                pathLength={1}
                strokeDasharray="1 1"
                style={{ animationDelay: `${150 + index * 140}ms` }}
                className="motion-safe:animate-draw"
              />
            </mask>
          ))}
        </defs>
      )}
      {shown.map((arc, index) => (
        <g key={arc.r} mask={drawIn ? `url(#${id}-${index})` : undefined}>
          <ArcPaths arc={arc} />
        </g>
      ))}
    </svg>
  );
}

export default function HeroArcs() {
  return (
    // The reveal hero's left-aligned headline and its panel sit where the arcs draw, so the arcs stay out of that version.
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden overflow-hidden xl:block [section:has([data-hero-reveal])_&]:hidden">
      <div className="relative mx-auto h-72 max-w-[1440px]">
        <CornerArcs id="hero-arc-left" drawIn className="absolute top-0 left-0 size-72" />
        <CornerArcs id="hero-arc-right" drawIn className="absolute top-0 right-0 size-72 -scale-x-100" />
      </div>
    </div>
  );
}
