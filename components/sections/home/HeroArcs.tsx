type Arc = { d: string; stroke: string; width: number; dash?: string };

// Quarter circles around the hero's top corner. Each runs from the page edge to the header line, so no end shows,
// and they stay clear of the hero text from xl up.
const arcs: ReadonlyArray<Arc> = [
  { d: "M0 280 A280 280 0 0 0 280 0", stroke: "stroke-sun", width: 10 },
  { d: "M0 235 A235 235 0 0 0 235 0", stroke: "stroke-orange", width: 3 },
  { d: "M0 190 A190 190 0 0 0 190 0", stroke: "stroke-blue", width: 2, dash: "8 9" },
  { d: "M0 145 A145 145 0 0 0 145 0", stroke: "stroke-blue", width: 3 },
];

// A mask path draws in over each arc, so the dashed arc draws in the same way as the solid ones.
function Side({ side, className }: { side: "left" | "right"; className: string }) {
  return (
    <svg viewBox="0 0 320 320" fill="none" className={`absolute top-0 size-72 ${className}`}>
      <defs>
        {arcs.map(({ d }, index) => (
          <mask key={d} id={`hero-arc-${side}-${index}`} maskUnits="userSpaceOnUse" x="-40" y="-40" width="400" height="400">
            <path
              d={d}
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
      {arcs.map(({ d, stroke, width, dash }, index) => (
        <path key={d} d={d} mask={`url(#hero-arc-${side}-${index})`} className={stroke} strokeWidth={width} strokeDasharray={dash} />
      ))}
    </svg>
  );
}

export default function HeroArcs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden overflow-hidden xl:block">
      <div className="relative mx-auto h-72 max-w-[1440px]">
        <Side side="left" className="left-0" />
        <Side side="right" className="right-0 -scale-x-100" />
      </div>
    </div>
  );
}
