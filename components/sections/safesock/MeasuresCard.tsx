import type { ReactNode } from "react";
import { safesock } from "@/lib/safesock";
import { type } from "@/lib/site";

const line = "stroke-white/85";
const quiet = "stroke-white/40";

const steps = [50, 58, 54, 94, 56, 62, 52] as const;
const stepLimit = 76;
const floor = 128;

function StepLoads() {
  return (
    <>
      <line x1={8} x2={272} y1={floor} y2={floor} className={quiet} strokeWidth={1} />
      <line x1={8} x2={272} y1={floor - stepLimit} y2={floor - stepLimit} className={line} strokeWidth={1.25} strokeDasharray="5 5" />
      {steps.map((height, index) => {
        const from = 14 + index * 37;
        const to = from + 30;
        const middle = (from + to) / 2;
        const top = floor - height;
        const over = height > stepLimit;
        return (
          <path
            key={index}
            d={`M${from} ${floor}C${from + 9} ${floor} ${middle - 9} ${top} ${middle} ${top}S${to - 9} ${floor} ${to} ${floor}`}
            className={over ? "fill-orange/25 stroke-orange" : `fill-none ${line}`}
            strokeWidth={over ? 2.25 : 1.75}
          />
        );
      })}
    </>
  );
}

const toes = [
  [233, 46, 6, 5],
  [241, 56.5, 6.5, 5.5],
  [246, 68.5, 7, 6],
  [247, 81.5, 7.5, 6.5],
  [241, 97, 10.5, 8.5],
] as const;

function FootPath() {
  return (
    <>
      <path
        d="M40 75C40 54 60 46 82 49C108 53 128 57 152 51C176 45 206 40 221 52C233 62 235 86 226 98C214 111 186 110 160 103C136 97 118 92 100 96C84 100 70 103 58 99C46 95 40 87 40 75Z"
        fill="none"
        className={line}
        strokeWidth={1.75}
        strokeLinejoin="round"
      />
      {toes.map(([cx, cy, rx, ry]) => (
        <ellipse key={cy} cx={cx} cy={cy} rx={rx} ry={ry} fill="none" className={line} strokeWidth={1.75} />
      ))}
      <path d="M64 76C102 80 150 68 186 74S214 84 222 88" fill="none" className="stroke-orange" strokeWidth={2.25} strokeLinecap="round" strokeDasharray="1 9" />
      <circle cx={64} cy={76} r={5} className="fill-navy stroke-orange" strokeWidth={2} />
      <circle cx={223} cy={88.5} r={5} className="fill-orange" />
    </>
  );
}

// The same six days the loading chart below marks as over the limit.
const daysOver = new Set([6, 11, 22, 24, 26, 27]);
const daysRecorded = 28;

function WeekStrip() {
  return (
    <>
      {Array.from({ length: 42 }, (_, day) => {
        const x = 68 + (day % 7) * 24;
        const y = 20 + Math.floor(day / 7) * 22;
        if (day >= daysRecorded) return <circle key={day} cx={x} cy={y} r={5} fill="none" className={quiet} strokeWidth={1.25} />;
        return <circle key={day} cx={x} cy={y} r={5.5} className={daysOver.has(day) ? "fill-orange" : "fill-white/85"} />;
      })}
    </>
  );
}

const drawings: readonly ReactNode[] = [<StepLoads key="steps" />, <FootPath key="foot" />, <WeekStrip key="weeks" />];

export default function MeasuresCard({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-3xl bg-navy px-6 py-10 text-white max-sm:rounded-2xl sm:p-12 lg:p-16 ${className}`}>
      <h2 className={type.h2}>What SafeSock is designed to measure.</h2>
      <ul className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-3 lg:mt-14">
        {safesock.measures.map(({ title, body }, index) => (
          <li key={title}>
            <svg viewBox="0 0 280 150" role="img" aria-label={body} className="block h-auto w-full max-w-[20rem]">
              {drawings[index]}
            </svg>
            <h3 className={`${type.h3} mt-6`}>{title}</h3>
          </li>
        ))}
      </ul>
    </div>
  );
}
