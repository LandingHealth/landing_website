"use client";

import { useEffect, useRef, useState } from "react";
import { focusRing, type } from "@/lib/site";

// A drawn example of what happens to one home exercise clip: the body is found, one knee angle is
// traced across the reps, and the rep that goes past the limit becomes a flag for the PT.
// Every number here is made up for the drawing. No recording or patient data is behind it.

const REPS = 4;
const REP = 1.6;
const LEAD = 0.4;
const FLAGGED = 2;
const PEAK_U = 0.47;
const HOLD = 1.6;
const TAIL = 2.6;
const MOVE_END = LEAD + REPS * REP;
const PEAK_AT = LEAD + (FLAGGED + PEAK_U) * REP;
const LOOP = MOVE_END + HOLD + TAIL;
const CONFIRM_AT = MOVE_END + HOLD + 0.9;
const CLIP_SECONDS_PER_REP = 3.6;
const PEAKS = [3.4, 4.3, 14, 3.7] as const;
const REST = 1.2;
const LIMIT = 9;
const TOP = 16;

const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const ease = (value: number) => (1 - Math.cos(Math.PI * clamp(value))) / 2;
const rad = (degrees: number) => (degrees * Math.PI) / 180;

function depthAt(u: number) {
  if (u < 0.42) return ease(u / 0.42);
  if (u < 0.52) return 1;
  if (u < 0.94) return 1 - ease((u - 0.52) / 0.42);
  return 0;
}

function repAt(clip: number) {
  const position = clamp((clip - LEAD) / REP, 0, REPS - 1e-6);
  const index = Math.floor(position);
  return { index, u: clip < LEAD || clip >= MOVE_END ? 0 : position - index };
}

function depthOf(clip: number) {
  return depthAt(repAt(clip).u);
}

function angleOf(clip: number) {
  const { index, u } = repAt(clip);
  return REST + (PEAKS[index] - REST) * depthAt(u) ** 1.4;
}

function clock(clip: number) {
  const seconds = (Math.max(0, clip - LEAD) / REP) * CLIP_SECONDS_PER_REP;
  return `0:${seconds.toFixed(1).padStart(4, "0")}`;
}

// The loop pauses on the flagged frame, so loop time and clip time part ways there.
function clipOf(loop: number) {
  if (loop <= PEAK_AT) return loop;
  if (loop <= PEAK_AT + HOLD) return PEAK_AT;
  return Math.min(loop - HOLD, MOVE_END);
}

type Frame = { clip: number; drawnTo: number; flag: number; lead: number; panel: number; confirmed: boolean; fade: number };

const still: Frame = { clip: PEAK_AT, drawnTo: MOVE_END, flag: 1, lead: 1, panel: 1, confirmed: false, fade: 1 };

function frameAt(loop: number): Frame {
  const clip = clipOf(loop);
  const since = loop - PEAK_AT;
  return {
    clip,
    drawnTo: clip,
    flag: clamp(since / 0.25),
    lead: clamp((since - 0.2) / 0.45),
    panel: clamp((since - 0.55) / 0.35),
    confirmed: loop >= CONFIRM_AT,
    fade: clamp((LOOP - loop) / 0.35),
  };
}

type Point3 = readonly [number, number, number];
type Point = { x: number; y: number };

const YAW = rad(-20);
const PITCH = rad(10);
const METRE = 160;
const GROUND: Point = { x: 152, y: 316 };

function project([x, y, z]: Point3): Point {
  const across = x * Math.cos(YAW) + z * Math.sin(YAW);
  const toward = -x * Math.sin(YAW) + z * Math.cos(YAW);
  return { x: GROUND.x + across * METRE, y: GROUND.y - (y * Math.cos(PITCH) - toward * Math.sin(PITCH)) * METRE };
}

function pose(depth: number, kneeInward: number) {
  const shin = rad(30 * depth);
  const thigh = rad(86 * depth);
  const lean = rad(34 * depth);
  const kneeY = 0.08 + 0.42 * Math.cos(shin);
  const kneeZ = 0.42 * Math.sin(shin);
  const hipY = kneeY + 0.44 * Math.cos(thigh);
  const hipZ = kneeZ - 0.44 * Math.sin(thigh);
  const neck: Point3 = [0, hipY + 0.5 * Math.cos(lean), hipZ + 0.5 * Math.sin(lean)];
  const head: Point3 = [0, neck[1] + 0.17 * Math.cos(lean / 2), neck[2] + 0.17 * Math.sin(lean / 2)];
  const reach = rad(78 * depth);
  const bend = rad(96 * depth);
  const side = (sign: 1 | -1, inward: number) => {
    const shoulder: Point3 = [sign * 0.19, neck[1] - 0.03, neck[2]];
    const elbow: Point3 = [sign * 0.21, shoulder[1] - 0.28 * Math.cos(reach), shoulder[2] + 0.28 * Math.sin(reach)];
    const wrist: Point3 = [sign * 0.19, elbow[1] - 0.25 * Math.cos(bend), elbow[2] + 0.25 * Math.sin(bend)];
    return {
      shoulder: project(shoulder),
      elbow: project(elbow),
      wrist: project(wrist),
      hip: project([sign * 0.1, hipY, hipZ]),
      knee: project([sign * (0.135 + 0.07 * depth - inward), kneeY, kneeZ]),
      ankle: project([sign * 0.17, 0.08, 0]),
      toe: project([sign * 0.2, 0, 0.17]),
    };
  };
  return { neck: project(neck), head: project(head), left: side(1, kneeInward), right: side(-1, 0) };
}

const floor = [
  ...[-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6].map((x) => [project([x, 0, -0.34]), project([x, 0, 0.46])] as const),
  ...[-0.34, -0.14, 0.06, 0.26, 0.46].map((z) => [project([-0.6, 0, z]), project([0.6, 0, z])] as const),
];

const bone = "stroke-navy";
const text = "text-[13px] tabular-nums";

function Line({ from, to, className = bone, width = 2, dash }: { from: Point; to: Point; className?: string; width?: number; dash?: string }) {
  return <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} className={className} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash} />;
}

function Figure({ frame }: { frame: Frame }) {
  const angle = angleOf(frame.clip);
  const over = angle > LIMIT;
  const body = pose(depthOf(frame.clip), 0.15 * clamp((angle - 3.5) / 10.5));
  const { left, right } = body;
  const corners: ReadonlyArray<readonly [number, number, number, number]> = [
    [22, 16, 1, 1],
    [282, 16, -1, 1],
    [22, 344, 1, -1],
    [282, 344, -1, -1],
  ];
  return (
    <g>
      {corners.map(([x, y, dx, dy]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y + dy * 16}V${y}H${x + dx * 16}`} fill="none" className="stroke-navy/45" strokeWidth={1.5} />
      ))}
      <text x={36} y={39} className={`${text} fill-mute`}>
        {clock(frame.clip)}
      </text>
      {floor.map(([from, to], index) => (
        <Line key={index} from={from} to={to} className="stroke-hair" width={1} />
      ))}
      {[right, left].map((limb, index) => (
        <g key={index}>
          <Line from={limb.shoulder} to={limb.elbow} />
          <Line from={limb.elbow} to={limb.wrist} />
          <Line from={limb.hip} to={limb.knee} />
          <Line from={limb.knee} to={limb.ankle} />
          <Line from={limb.ankle} to={limb.toe} />
          <Line from={limb.shoulder} to={limb.hip} />
        </g>
      ))}
      <Line from={right.shoulder} to={left.shoulder} />
      <Line from={right.hip} to={left.hip} />
      <Line from={body.neck} to={body.head} />
      <circle cx={body.head.x} cy={body.head.y} r={17} className="fill-sky-soft stroke-navy" strokeWidth={2} />
      <Line from={left.hip} to={left.ankle} className={over ? "stroke-attention" : "stroke-navy/45"} width={1.25} dash="4 4" />
      {[right.shoulder, left.shoulder, right.elbow, left.elbow, right.wrist, left.wrist, right.hip, left.hip, right.knee, right.ankle, left.ankle].map(
        (joint, index) => (
          <circle key={index} cx={joint.x} cy={joint.y} r={3.25} className="fill-sky-soft stroke-navy" strokeWidth={1.5} />
        ),
      )}
      <circle cx={left.knee.x} cy={left.knee.y} r={6.5} className={over ? "fill-sky-soft stroke-attention" : "fill-sky-soft stroke-navy"} strokeWidth={2} />
      <path
        d={`M${left.knee.x + 9} ${left.knee.y}H${left.knee.x + 34}`}
        fill="none"
        className={over ? "stroke-attention" : "stroke-navy/45"}
        strokeWidth={1.25}
      />
      <text x={left.knee.x + 40} y={left.knee.y} dy="0.35em" className={`text-[17px] font-medium tabular-nums ${over ? "fill-attention" : "fill-navy"}`}>
        {Math.round(angle)}°
      </text>
    </g>
  );
}

const PLOT = { top: 78, bottom: 244 };
const SAMPLES = 220;

function plotOf(width: number) {
  const left = 14;
  const right = width - 14;
  const x = (clip: number) => left + (clip / (MOVE_END + 0.25)) * (right - left);
  const y = (angle: number) => PLOT.bottom - (angle / TOP) * (PLOT.bottom - PLOT.top);
  const path = Array.from({ length: SAMPLES + 1 }, (_, index) => {
    const clip = (index / SAMPLES) * MOVE_END;
    return `${index === 0 ? "M" : "L"}${x(clip).toFixed(1)} ${y(angleOf(clip)).toFixed(1)}`;
  }).join("");
  return { left, right, x, y, path, peak: { x: x(PEAK_AT), y: y(angleOf(PEAK_AT)) } };
}

function Trace({ frame, width, id }: { frame: Frame; width: number; id: string }) {
  const plot = plotOf(width);
  const limitY = plot.y(LIMIT);
  const head = plot.x(frame.clip);
  return (
    <g>
      <defs>
        <clipPath id={`${id}-drawn`}>
          <rect x={0} y={0} width={plot.x(frame.drawnTo)} height={PLOT.bottom + 2} />
        </clipPath>
        <clipPath id={`${id}-over`}>
          <rect x={0} y={0} width={plot.x(frame.drawnTo)} height={limitY} />
        </clipPath>
      </defs>
      <text x={plot.left} y={44} className={`${text} fill-mute`}>
        Knee angle, inward
      </text>
      <line x1={plot.left} x2={plot.right} y1={PLOT.bottom} y2={PLOT.bottom} className="stroke-navy/45" strokeWidth={1} />
      <line x1={plot.left} x2={plot.right} y1={limitY} y2={limitY} className="stroke-navy/45" strokeWidth={1.25} strokeDasharray="5 5" />
      <text x={plot.right} y={limitY - 8} textAnchor="end" className={`${text} fill-mute`}>
        limit
      </text>
      {Array.from({ length: REPS }, (_, index) => {
        const from = plot.x(LEAD + index * REP) + 4;
        const to = plot.x(LEAD + (index + 1) * REP) - 4;
        const flagged = index === FLAGGED && frame.flag > 0;
        return (
          <g key={index} opacity={frame.fade}>
            <path
              d={`M${from} ${PLOT.bottom + 12}v8H${to}v-8`}
              fill="none"
              className={flagged ? "stroke-attention" : "stroke-navy/45"}
              strokeWidth={1.25}
            />
            <text x={(from + to) / 2} y={PLOT.bottom + 42} textAnchor="middle" className={`${text} ${flagged ? "fill-attention font-medium" : "fill-mute"}`}>
              Rep {index + 1}
            </text>
          </g>
        );
      })}
      <g opacity={frame.fade}>
        <path d={plot.path} fill="none" className="stroke-navy" strokeWidth={2} strokeLinejoin="round" clipPath={`url(#${id}-drawn)`} />
        <path d={plot.path} fill="none" className="stroke-attention" strokeWidth={2.5} strokeLinejoin="round" clipPath={`url(#${id}-over)`} />
        <line x1={head} x2={head} y1={PLOT.top - 18} y2={PLOT.bottom} className="stroke-navy/45" strokeWidth={1} />
        <circle cx={head} cy={plot.y(angleOf(frame.clip))} r={3.5} className="fill-navy" />
        {frame.flag > 0 && (
          <g opacity={frame.flag}>
            <circle cx={plot.peak.x} cy={plot.peak.y} r={6} className="fill-attention" />
            <circle cx={plot.peak.x} cy={plot.peak.y} r={10.5} fill="none" className="stroke-attention/40" strokeWidth={1.5} />
          </g>
        )}
      </g>
    </g>
  );
}

function FlagCard({ frame }: { frame: Frame }) {
  const picked = frame.confirmed;
  return (
    <g>
      <rect x={6} y={78} width={288} height={166} rx={12} fill="none" className="stroke-navy/25" strokeWidth={1.25} strokeDasharray="5 5" opacity={1 - frame.panel * frame.fade} />
      <g opacity={frame.panel * frame.fade}>
      <rect x={6} y={78} width={288} height={166} rx={12} className="fill-white stroke-navy/20" strokeWidth={1} />
      <text x={28} y={116} className="fill-navy text-[18px] font-medium">
        Knee valgus
      </text>
      <circle cx={264} cy={110} r={12} className="fill-attention" />
      <path d="M260 116.5v-13m0 1.5h8.5l-2.4 3.2 2.4 3.3H260" fill="none" className="stroke-white" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={28} y={132} width={80} height={26} rx={13} className="fill-sky" />
      <path d="M40 140.5v9l7-4.5z" className="fill-navy" />
      <text x={53} y={145} dy="0.35em" className={`${text} fill-navy font-medium`}>
        {clock(PEAK_AT)}
      </text>
      <rect x={116} y={132} width={58} height={26} rx={13} className="fill-sky" />
      <text x={145} y={145} dy="0.35em" textAnchor="middle" className={`${text} fill-navy font-medium`}>
        Rep {FLAGGED + 1}
      </text>
      <rect
        x={28}
        y={180}
        width={118}
        height={40}
        rx={4}
        className={`transition-colors duration-200 motion-reduce:transition-none ${picked ? "fill-navy stroke-navy" : "fill-white stroke-navy/25"}`}
        strokeWidth={1}
      />
      <path
        d="M52 200.5l4.5 4.5 8.5-9.5"
        fill="none"
        className={`transition-colors duration-200 motion-reduce:transition-none ${picked ? "stroke-white" : "stroke-navy"}`}
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x={73} y={200} dy="0.35em" className={`text-[15px] font-medium transition-colors duration-200 motion-reduce:transition-none ${picked ? "fill-white" : "fill-navy"}`}>
        Correct
      </text>
      <rect x={154} y={180} width={118} height={40} rx={4} className="fill-white stroke-navy/25" strokeWidth={1} />
      <path d="M173 195.5l9 9m0-9l-9 9" fill="none" className="stroke-navy" strokeWidth={1.75} strokeLinecap="round" />
      <text x={191} y={200} dy="0.35em" className="fill-navy text-[15px] font-medium">
        Incorrect
      </text>
      </g>
    </g>
  );
}

const WIDE = { figure: 0, trace: 318, traceWidth: 500, card: 836, width: 1136, height: 360 };
const NARROW_TRACE = 358;

const steps = ["Finds the body in each video", "Counts the reps and measures the joints", "Flags the moment for your review"] as const;

export default function SessionDrawing() {
  const root = useRef<HTMLDivElement>(null);
  const [loop, setLoop] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [canMove, setCanMove] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCanMove(!query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element || !canMove || paused) return;
    let raf = 0;
    let last: number | null = null;
    const tick = (now: number) => {
      const elapsed = last === null ? 0 : Math.min(0.1, (now - last) / 1000);
      last = now;
      setLoop((value) => ((value ?? 0) + elapsed) % LOOP);
      raf = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = null;
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [canMove, paused]);

  const frame = loop === null || !canMove ? still : frameAt(loop);
  const wide = plotOf(WIDE.traceWidth);
  const leadFrom = { x: WIDE.trace + wide.peak.x, y: wide.peak.y - 14 };
  const caption = `${type.lead} text-balance`;

  return (
    <div ref={root} className="mt-12 lg:mt-16">
      <p className="sr-only">
        Illustration with made-up data. A line figure of a patient does four squats on camera. Landing traces the inward angle of the left knee
        across the reps. On rep 3 the knee moves inward past the limit, and that moment becomes a knee valgus flag the PT marks correct or
        incorrect.
      </p>

      <div className="hidden lg:block" aria-hidden>
        <svg viewBox={`0 0 ${WIDE.width} ${WIDE.height}`} className="block h-auto w-full select-none font-sans">
          <Figure frame={frame} />
          <g transform={`translate(${WIDE.trace} 0)`}>
            <Trace frame={frame} width={WIDE.traceWidth} id="wide" />
          </g>
          <path
            d={`M${leadFrom.x} ${leadFrom.y}V52H${WIDE.card + 150}V78`}
            fill="none"
            className="stroke-attention"
            strokeWidth={1.25}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - frame.lead}
            opacity={frame.lead > 0 ? frame.fade : 0}
          />
          <g transform={`translate(${WIDE.card} 0)`}>
            <FlagCard frame={frame} />
          </g>
        </svg>
        <ol className="mt-2 grid grid-cols-[300fr_518fr_318fr] gap-x-0 text-center">
          {steps.map((step) => (
            <li key={step} className={`${caption} px-4`}>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <ol className="mx-auto flex max-w-sm flex-col gap-10 text-center lg:hidden">
        <li>
          <svg viewBox="0 0 304 360" className="mx-auto block h-auto w-full max-w-[18rem] select-none font-sans" aria-hidden>
            <Figure frame={frame} />
          </svg>
          <p className={`${caption} mt-3`}>{steps[0]}</p>
        </li>
        <li>
          <svg viewBox={`0 24 ${NARROW_TRACE} 280`} className="block h-auto w-full select-none font-sans" aria-hidden>
            <Trace frame={frame} width={NARROW_TRACE} id="narrow" />
          </svg>
          <p className={`${caption} mt-3`}>{steps[1]}</p>
        </li>
        <li>
          <svg viewBox="0 70 300 182" className="mx-auto block h-auto w-full max-w-[19rem] select-none font-sans" aria-hidden>
            <FlagCard frame={frame} />
          </svg>
          <p className={`${caption} mt-3`}>{steps[2]}</p>
        </li>
      </ol>

      <p className={`${type.caption} mt-10 text-center text-mute`}>
        An illustration with made-up data, not a patient recording.
        {canMove && (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className={`ml-2 rounded-sm font-medium text-navy underline underline-offset-4 ${focusRing}`}
          >
            {paused ? "Play" : "Pause"}
          </button>
        )}
      </p>
    </div>
  );
}
