import type { CSSProperties } from "react";
import { type } from "@/lib/site";

export type Region = "heel" | "midfoot" | "ball" | "toes";
export type Heat = Record<Region, number>;

// One sole seen from below, upright: toes at the top, heel at the bottom, the big toe and the arch on the left.
export const sole = { width: 120, height: 300 } as const;

const outline =
  "M15 70C30 58 84 64 106 82C117 92 116 110 111 124C104 152 100 180 101 208C102 238 105 262 97 280C88 297 42 301 31 283C22 267 22 238 30 218C38 198 46 180 45 160C44 140 24 128 13 110C5 97 7 77 15 70Z";

const toes = [
  [27, 44, 13, 17],
  [52, 50, 7.5, 9.5],
  [68, 53, 7, 8.5],
  [83, 59, 6.5, 7.5],
  [97, 66, 5.5, 6.5],
] as const;
const [bigToe, secondToe] = toes;

// Three nested levels, each one blurred: a wide low level, a middle level and small high-pressure cores.
// A level shows once its region's intensity passes `from` and is at full strength `span` later.
const levels = [
  { fill: "fill-blue", blur: 9, from: 0, span: 0.25 },
  { fill: "fill-sky", blur: 6, from: 0.25, span: 0.25 },
  { fill: "fill-orange", blur: 3.5, from: 0.5, span: 0.4 },
] as const;

type Blob = { region: Region; level: 0 | 1 | 2; cx: number; cy: number; rx: number; ry: number; tilt?: number; weight?: number };

const blobs: ReadonlyArray<Blob> = [
  { region: "heel", level: 0, cx: 63, cy: 250, rx: 37, ry: 44 },
  { region: "heel", level: 1, cx: 63, cy: 257, rx: 25, ry: 29 },
  { region: "heel", level: 2, cx: 63, cy: 263, rx: 13, ry: 15 },
  // Pressure under the midfoot runs along the outer edge. The inner arch stays almost empty.
  { region: "midfoot", level: 0, cx: 90, cy: 178, rx: 14, ry: 48, tilt: -4 },
  { region: "midfoot", level: 1, cx: 93, cy: 182, rx: 7, ry: 26, weight: 0.9 },
  { region: "ball", level: 0, cx: 60, cy: 95, rx: 54, ry: 30, tilt: 12 },
  { region: "ball", level: 1, cx: 50, cy: 91, rx: 36, ry: 18, tilt: 10 },
  { region: "ball", level: 1, cx: 87, cy: 102, rx: 16, ry: 12, weight: 0.8 },
  // The hottest spots sit under the first and second metatarsal heads.
  { region: "ball", level: 2, cx: 32, cy: 88, rx: 13, ry: 11 },
  { region: "ball", level: 2, cx: 51, cy: 86, rx: 11, ry: 10, weight: 0.92 },
  { region: "toes", level: 0, cx: bigToe[0], cy: bigToe[1], rx: 15, ry: 19 },
  ...toes.slice(1).map(([cx, cy, rx, ry]): Blob => ({ region: "toes", level: 0, cx, cy, rx: rx + 2, ry: ry + 2, weight: 0.45 })),
  { region: "toes", level: 1, cx: bigToe[0], cy: bigToe[1], rx: 10, ry: 12 },
  { region: "toes", level: 1, cx: secondToe[0], cy: secondToe[1], rx: 5, ry: 6, weight: 0.55 },
  { region: "toes", level: 2, cx: bigToe[0], cy: bigToe[1] - 2, rx: 6, ry: 7.5 },
];

const strength = ({ region, level, weight = 1 }: Blob) => {
  const { from, span } = levels[level];
  return { opacity: `clamp(0, calc((var(--${region}) * ${weight} - ${from}) / ${span}), 1)` };
};

// The drawing reads each region's intensity, 0 to 1, from a CSS variable, so a new value repaints it without new SVG.
export const heatVars = (heat: Heat) =>
  ({ "--heel": heat.heel, "--midfoot": heat.midfoot, "--ball": heat.ball, "--toes": heat.toes }) as CSSProperties;

export default function SoleHeat({ id, strokeWidth = 2 }: { id: string; strokeWidth?: number }) {
  return (
    <g>
      <defs>
        <clipPath id={`${id}-sole`}>
          <path d={outline} />
          {toes.map(([cx, cy, rx, ry]) => (
            <ellipse key={cy} cx={cx} cy={cy} rx={rx} ry={ry} />
          ))}
        </clipPath>
        {levels.map(({ blur }, index) => (
          <filter
            key={blur}
            id={`${id}-blur-${index}`}
            filterUnits="userSpaceOnUse"
            x={-30}
            y={-30}
            width={sole.width + 60}
            height={sole.height + 60}
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation={blur} />
          </filter>
        ))}
      </defs>
      <g clipPath={`url(#${id}-sole)`}>
        {levels.map(({ fill }, index) => (
          <g key={fill} className={fill} filter={`url(#${id}-blur-${index})`}>
            {blobs
              .filter((blob) => blob.level === index)
              .map((blob) => (
                <ellipse
                  key={`${blob.region}-${blob.cx}-${blob.cy}`}
                  cx={blob.cx}
                  cy={blob.cy}
                  rx={blob.rx}
                  ry={blob.ry}
                  transform={blob.tilt ? `rotate(${blob.tilt} ${blob.cx} ${blob.cy})` : undefined}
                  style={strength(blob)}
                />
              ))}
          </g>
        ))}
      </g>
      <g fill="none" className="stroke-white/85" strokeWidth={strokeWidth}>
        <path d={outline} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {toes.map(([cx, cy, rx, ry]) => (
          <ellipse key={cy} cx={cx} cy={cy} rx={rx} ry={ry} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </g>
  );
}

// The key for the three heat levels, lowest first. Only the pressure map shows the key.
export function HeatKey({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div aria-hidden="true" className="flex gap-0.5">
        <span className="h-2.5 w-7 rounded-l-[3px] bg-blue" />
        <span className="h-2.5 w-7 bg-sky" />
        <span className="h-2.5 w-7 rounded-r-[3px] bg-orange" />
      </div>
      <p className={`${type.caption} mt-2 leading-none text-white/85`}>Pressure, lower to higher</p>
    </div>
  );
}
