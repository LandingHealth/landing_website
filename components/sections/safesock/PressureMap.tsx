"use client";

import { Label, Slider } from "@heroui/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { type } from "@/lib/site";
import SoleHeat, { HeatKey, heatVars, sole, type Heat, type Region } from "./SoleHeat";

const regions: ReadonlyArray<{ key: Region; name: string }> = [
  { key: "heel", name: "Heel" },
  { key: "midfoot", name: "Midfoot" },
  { key: "ball", name: "Ball of the foot" },
  { key: "toes", name: "Toes" },
];

// Sample values for three moments of one step: intensity 0 to 1 for the drawing, share in percent for the rows.
const moments: ReadonlyArray<{ at: number; name: string; heat: Heat; share: Heat }> = [
  {
    at: 0,
    name: "Heel strike",
    heat: { heel: 1, midfoot: 0.15, ball: 0.1, toes: 0 },
    share: { heel: 80, midfoot: 12, ball: 8, toes: 0 },
  },
  {
    at: 50,
    name: "Mid stance",
    heat: { heel: 0.55, midfoot: 0.35, ball: 0.6, toes: 0.15 },
    share: { heel: 33, midfoot: 21, ball: 37, toes: 9 },
  },
  {
    at: 100,
    name: "Push off",
    heat: { heel: 0, midfoot: 0.1, ball: 1, toes: 0.7 },
    share: { heel: 0, midfoot: 5, ball: 60, toes: 35 },
  },
];

const restAt = 50;

// The first view moves the slider to heel strike, through the step to push off, and back to rest.
const firstView = [
  { to: 0, ms: 400 },
  { to: 0, ms: 200 },
  { to: 100, ms: 1600 },
  { to: 100, ms: 200 },
  { to: restAt, ms: 600 },
] as const;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

function mix(from: Heat, to: Heat, t: number): Heat {
  return {
    heel: from.heel + (to.heel - from.heel) * t,
    midfoot: from.midfoot + (to.midfoot - from.midfoot) * t,
    ball: from.ball + (to.ball - from.ball) * t,
    toes: from.toes + (to.toes - from.toes) * t,
  };
}

// Rounds the shares to whole percents that still add up to 100, giving the spare points to the largest remainders.
function roundShares(share: Heat): Heat {
  const exact = regions.map(({ key }) => share[key]);
  const whole = exact.map(Math.floor);
  let spare = 100 - whole.reduce((sum, value) => sum + value, 0);
  const byRemainder = exact.map((value, index) => ({ index, rest: value - whole[index] })).sort((a, b) => b.rest - a.rest);
  for (const { index } of byRemainder) {
    if (spare <= 0) break;
    whole[index] += 1;
    spare -= 1;
  }
  return { heel: whole[0], midfoot: whole[1], ball: whole[2], toes: whole[3] };
}

function readMoment(value: number) {
  const [from, to] = value <= moments[1].at ? [moments[0], moments[1]] : [moments[1], moments[2]];
  const t = (value - from.at) / (to.at - from.at);
  return { heat: mix(from.heat, to.heat, t), share: roundShares(mix(from.share, to.share, t)) };
}

function momentName(value: number) {
  const named = moments.find(({ at }) => at === value);
  if (named) return `at ${named.name.toLowerCase()}`;
  const [from, to] = value < moments[1].at ? [moments[0], moments[1]] : [moments[1], moments[2]];
  return `at ${value}% of the step, between ${from.name.toLowerCase()} and ${to.name.toLowerCase()}`;
}

export default function PressureMap({ className = "" }: { className?: string }) {
  const [value, setValue] = useState(restAt);
  const panelRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const frame = useRef(0);

  // The drawing is built once. A new value only changes the CSS variables on the svg.
  const drawing = useMemo(() => <SoleHeat id="pressure-sole" />, []);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const play = () => {
      let leg = 0;
      let from = restAt;
      let start = performance.now();
      const step = (now: number) => {
        if (touched.current) return;
        const { to, ms } = firstView[leg];
        const progress = Math.min(1, (now - start) / ms);
        setValue(Math.round(from + (to - from) * easeInOut(progress)));
        if (progress === 1) {
          leg += 1;
          if (leg === firstView.length) return;
          from = to;
          start = now;
        }
        frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    };
    const view = new IntersectionObserver(
      ([entry]) => {
        if (!entry || entry.intersectionRatio < 0.5) return;
        view.disconnect();
        if (!touched.current) play();
      },
      { threshold: 0.5 },
    );
    view.observe(panel);
    return () => {
      view.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  // Any move by the visitor ends the automatic one for good.
  // HeroUI types the value for a range slider too. This slider has one thumb, so the value is a number.
  const onChange = (next: number | number[]) => {
    touched.current = true;
    cancelAnimationFrame(frame.current);
    setValue(Array.isArray(next) ? next[0] : next);
  };

  const { heat, share } = readMoment(value);
  const peak = regions.reduce((best, region) => (share[region.key] > share[best.key] ? region : best));
  const description = `Sample pressure under the foot ${momentName(value)}. The ${peak.name.toLowerCase()} takes the highest share, ${share[peak.key]}% of the pressure.`;

  return (
    <div className={`grid gap-x-16 gap-y-10 lg:grid-cols-2 lg:items-center ${className}`}>
      <div ref={panelRef} className="flex flex-col items-center rounded-3xl bg-navy px-6 pt-10 pb-8 max-sm:rounded-2xl sm:pt-12">
        <svg
          viewBox={`-6 -6 ${sole.width + 12} ${sole.height + 12}`}
          role="img"
          aria-label={description}
          className="block h-[19rem] w-auto sm:h-[23.5rem]"
          style={heatVars(heat)}
        >
          {drawing}
        </svg>
        <HeatKey className="mt-8" />
      </div>

      <div>
        <h3 className={`${type.h3} text-balance`}>Where pressure concentrates under the foot.</h3>
        <p className={`${type.body} mt-3`}>
          SafeSock is designed to map pressure across the sole, so a PT can see which part of the foot takes the load at each moment of a step.
        </p>

        <Slider
          className="mt-8"
          value={value}
          onChange={onChange}
          minValue={0}
          maxValue={100}
          step={1}
          formatOptions={{ style: "unit", unit: "percent" }}
        >
          <Label className={`${type.label} text-slate`}>Moment in the step</Label>
          <Slider.Track>
            <Slider.Fill />
            <Slider.Thumb />
          </Slider.Track>
          <Slider.Marks className={type.caption}>
            <Slider.Mark value={0} className="-translate-x-3">
              Heel strike
            </Slider.Mark>
            <Slider.Mark value={50}>Mid stance</Slider.Mark>
            <Slider.Mark value={100} className="-translate-x-[calc(100%-0.75rem)]">
              Push off
            </Slider.Mark>
          </Slider.Marks>
        </Slider>

        <p id="pressure-share" className={`${type.label} mt-8 text-slate`}>
          Share of pressure at this moment
        </p>
        <ul aria-labelledby="pressure-share" className="mt-3 space-y-2.5">
          {regions.map(({ key, name }) => (
            <li key={key} className="grid grid-cols-[8.5rem_1fr_3rem] items-center gap-x-4">
              <span className={`${type.small} text-navy`}>{name}</span>
              <span aria-hidden="true" className="h-2 rounded-full bg-sky-soft">
                <span
                  className={`block h-full rounded-full ${key === peak.key ? "bg-orange" : "bg-blue"}`}
                  style={{ width: `${share[key]}%` }}
                />
              </span>
              <span className={`${type.small} text-right font-medium text-navy tabular-nums`}>
                {share[key]}%{key === peak.key && <span className="sr-only">, the highest share</span>}
              </span>
            </li>
          ))}
        </ul>
        <p className={`${type.caption} mt-6 text-mute`}>Sample data. SafeSock is in development.</p>
      </div>
    </div>
  );
}
