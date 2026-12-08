"use client";

import { useEffect, useRef, useState } from "react";
import { focusRing, type } from "@/lib/site";
import read from "./session-read.json";

// What happens to one home exercise clip: the body is found, one knee measure is traced across the
// reps, and the moment it passes the limit becomes a flag for the PT. The clip is a test recording by
// Landing staff with the tracked joints drawn into the file. The rep spans and the line's
// timing in session-read.json come from that same clip. The line's heights, the limit and the flag
// are drawn for illustration, which the caption under the drawing says.

type SessionRead = {
  fps: number;
  duration: number;
  series: readonly number[];
  reps: readonly { start: number; end: number }[];
  flag: { t: number; rep: number; knee: readonly number[] };
  limit: number | null;
};

const data: SessionRead = read;
const DURATION = data.duration;
const PEAK_AT = data.flag.t;
const HOLD = 1.6;
const TAIL = 1.4;
const LOOP = DURATION + HOLD + TAIL;
const CONFIRM_AT = PEAK_AT + HOLD + 1;

const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));

function valueAt(clip: number) {
  const last = data.series.length - 1;
  const position = clamp(clip * data.fps, 0, last);
  const index = Math.floor(position);
  const next = Math.min(index + 1, last);
  return data.series[index] + (data.series[next] - data.series[index]) * (position - index);
}

function clock(clip: number) {
  return `0:${clip.toFixed(1).padStart(4, "0")}`;
}

// The video pauses on the flagged frame, so loop time and clip time part ways there.
function clipOf(loop: number) {
  if (loop <= PEAK_AT) return loop;
  if (loop <= PEAK_AT + HOLD) return PEAK_AT;
  return Math.min(loop - HOLD, DURATION);
}

type Frame = { clip: number; drawnTo: number; flag: number; mark: number; lead: number; panel: number; confirmed: boolean; fade: number };

const still: Frame = { clip: PEAK_AT, drawnTo: DURATION, flag: 1, mark: 1, lead: 1, panel: 1, confirmed: false, fade: 1 };

function frameAt(loop: number): Frame {
  const clip = clipOf(loop);
  const since = loop - PEAK_AT;
  return {
    clip,
    drawnTo: clip,
    flag: clamp(since / 0.25),
    // The ring on the knee shows only while the video is held on the flagged frame.
    mark: clamp(since / 0.25) * clamp((HOLD - since) / 0.2),
    lead: clamp((since - 0.2) / 0.45),
    panel: clamp((since - 0.55) / 0.35),
    confirmed: loop >= CONFIRM_AT,
    fade: clamp((LOOP - loop) / 0.35),
  };
}

const text = "text-[13px] tabular-nums";
const PLOT = { top: 78, bottom: 244 };

function plotOf(width: number) {
  const left = 14;
  const right = width - 14;
  const x = (clip: number) => left + (clip / DURATION) * (right - left);
  const y = (value: number) => PLOT.bottom - (0.06 + 0.82 * value) * (PLOT.bottom - PLOT.top);
  const path = data.series.map((value, index) => `${index === 0 ? "M" : "L"}${x(index / data.fps).toFixed(1)} ${y(value).toFixed(1)}`).join("");
  return { left, right, x, y, path, peak: { x: x(PEAK_AT), y: y(valueAt(PEAK_AT)) } };
}

type Plot = ReturnType<typeof plotOf>;

function Trace({ frame, plot, id }: { frame: Frame; plot: Plot; id: string }) {
  const limitY = data.limit === null ? null : plot.y(data.limit);
  const head = plot.x(frame.clip);
  return (
    <g>
      <defs>
        <clipPath id={`${id}-drawn`}>
          <rect x={0} y={0} width={plot.x(frame.drawnTo)} height={PLOT.bottom + 2} />
        </clipPath>
        {limitY !== null && (
          <clipPath id={`${id}-over`}>
            <rect x={0} y={0} width={plot.x(frame.drawnTo)} height={limitY} />
          </clipPath>
        )}
      </defs>
      <text x={plot.left} y={44} className={`${text} fill-mute`}>
        Knee angle, inward
      </text>
      <line x1={plot.left} x2={plot.right} y1={PLOT.bottom} y2={PLOT.bottom} className="stroke-navy/45" strokeWidth={1} />
      {limitY !== null && (
        <>
          <line x1={plot.left} x2={plot.right} y1={limitY} y2={limitY} className="stroke-navy/45" strokeWidth={1.25} strokeDasharray="5 5" />
          <text x={plot.left} y={limitY - 8} className={`${text} fill-mute`}>
            limit
          </text>
        </>
      )}
      {data.reps.map((rep, index) => {
        const from = plot.x(rep.start) + 4;
        const to = plot.x(rep.end) - 4;
        const flagged = index === data.flag.rep && frame.flag > 0;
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
        {limitY !== null && (
          <path d={plot.path} fill="none" className="stroke-attention" strokeWidth={2.5} strokeLinejoin="round" clipPath={`url(#${id}-over)`} />
        )}
        <line x1={head} x2={head} y1={PLOT.top - 18} y2={PLOT.bottom} className="stroke-navy/45" strokeWidth={1} />
        <circle cx={head} cy={plot.y(valueAt(frame.clip))} r={3.5} className="fill-navy" />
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
          Rep {data.flag.rep + 1}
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

// Desktop is the clip in the first column and one drawing beside it. The drawing's height matches the
// clip's, so the grid columns and the viewBox share one set of units.
const WIDE = { width: 782, height: 438, drop: 40, trace: 18, traceWidth: 452, card: 482 };
const NARROW_TRACE = 358;
const widePlot = plotOf(WIDE.traceWidth);
const narrowPlot = plotOf(NARROW_TRACE);

const corners = [
  "left-0 top-0 border-l-[1.5px] border-t-[1.5px]",
  "right-0 top-0 border-r-[1.5px] border-t-[1.5px]",
  "bottom-0 left-0 border-b-[1.5px] border-l-[1.5px]",
  "bottom-0 right-0 border-b-[1.5px] border-r-[1.5px]",
] as const;

const steps = ["Finds the body in each video", "Counts the reps and measures the joints", "Flags the moment for your review"] as const;

type Phase = "before" | "hold" | "after" | "tail";

function start(clip: HTMLVideoElement, refused: () => void) {
  clip.play().catch((error: unknown) => {
    if (!(error instanceof DOMException)) throw error;
    // A phone in Low Power Mode refuses to start a video without a tap. The Play link then starts it.
    if (error.name === "NotAllowedError") refused();
    // AbortError means a pause arrived before the first frame, which scrolling past the drawing does.
    else if (error.name !== "AbortError") throw error;
  });
}

export default function SessionDrawing() {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const phase = useRef<{ name: Phase; held: number }>({ name: "before", held: 0 });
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

  // The video is the clock. The drawing reads its time on every frame, holds it on the flagged frame
  // while the card arrives, lets it run to the end, then starts it again.
  useEffect(() => {
    const element = root.current;
    const clip = video.current;
    if (!element || !clip || !canMove || paused) return;
    const state = phase.current;
    let raf = 0;
    let last: number | null = null;
    const play = () => start(clip, () => setPaused(true));
    const tick = (now: number) => {
      const elapsed = last === null ? 0 : Math.min(0.1, (now - last) / 1000);
      last = now;
      let at = 0;
      if (state.name === "before") {
        at = Math.min(clip.currentTime, PEAK_AT);
        if (clip.currentTime >= PEAK_AT) {
          clip.pause();
          clip.currentTime = PEAK_AT;
          state.name = "hold";
          state.held = 0;
        }
      } else if (state.name === "hold") {
        state.held += elapsed;
        at = PEAK_AT + Math.min(state.held, HOLD);
        if (state.held >= HOLD) {
          state.name = "after";
          play();
        }
      } else if (state.name === "after") {
        at = HOLD + Math.max(clip.currentTime, PEAK_AT);
        if (clip.ended) {
          state.name = "tail";
          state.held = 0;
        }
      } else {
        state.held += elapsed;
        at = HOLD + DURATION + state.held;
        if (state.held >= TAIL) {
          state.name = "before";
          clip.currentTime = 0;
          play();
          at = 0;
        }
      }
      setLoop(at);
      raf = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = null;
      if (!entry.isIntersecting) {
        clip.pause();
        return;
      }
      if (state.name === "before" || state.name === "after") play();
      raf = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      clip.pause();
    };
  }, [canMove, paused]);

  function toggle() {
    // Starting the video inside the tap is what lets it play where autoplay is refused.
    const clip = video.current;
    if (clip && paused && (phase.current.name === "before" || phase.current.name === "after")) start(clip, () => setPaused(true));
    setPaused((value) => !value);
  }

  const frame = loop === null || !canMove ? still : frameAt(loop);
  const leadFrom = { x: WIDE.trace + widePlot.peak.x, y: WIDE.drop + widePlot.peak.y - 14 };
  const caption = `${type.lead} text-balance`;

  return (
    <div ref={root} className="mt-12 lg:mt-16">
      <p className="sr-only">
        A test recording by Landing staff, not a patient. A man does two curtsy lunges on camera with his tracked joints drawn over him. A
        line, drawn for illustration, traces the inward angle of his front knee across the two reps. On rep 2 it passes the limit, and that
        moment becomes a knee valgus flag the PT marks correct or incorrect.
      </p>

      <div className="mx-auto grid max-w-sm gap-10 text-center lg:max-w-none lg:grid-cols-[354fr_782fr] lg:gap-0">
        <div>
          <div className="relative mx-auto max-w-[18rem] p-2 lg:max-w-none" aria-hidden>
            {corners.map((corner) => (
              <span key={corner} className={`absolute size-4 border-navy/45 ${corner}`} />
            ))}
            <div className="relative">
              <video
                ref={video}
                className="block aspect-4/5 w-full rounded-xl bg-sky object-cover"
                poster="/workspace/session-read.jpg"
                preload="none"
                muted
                playsInline
                disablePictureInPicture
                tabIndex={-1}
              >
                <source src="/workspace/session-read.mp4" type="video/mp4" />
              </video>
              <svg viewBox="0 0 100 125" className="pointer-events-none absolute inset-0 size-full" opacity={frame.mark}>
                <circle cx={data.flag.knee[0] * 100} cy={data.flag.knee[1] * 125} r={5.5} fill="none" className="stroke-orange" strokeWidth={0.75} />
                <circle cx={data.flag.knee[0] * 100} cy={data.flag.knee[1] * 125} r={8.5} fill="none" className="stroke-orange/45" strokeWidth={0.5} />
              </svg>
            </div>
          </div>
          <p className={`${caption} mt-3 lg:mt-2 lg:px-4`}>{steps[0]}</p>
        </div>

        <div className="hidden lg:block">
          <svg viewBox={`0 0 ${WIDE.width} ${WIDE.height}`} className="block h-auto w-full select-none font-sans" aria-hidden>
            <g transform={`translate(${WIDE.trace} ${WIDE.drop})`}>
              <Trace frame={frame} plot={widePlot} id="wide" />
            </g>
            <path
              d={`M${leadFrom.x} ${leadFrom.y}V${WIDE.drop + 52}H${WIDE.card + 150}V${WIDE.drop + 78}`}
              fill="none"
              className="stroke-attention"
              strokeWidth={1.25}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - frame.lead}
              opacity={frame.lead > 0 ? frame.fade : 0}
            />
            <g transform={`translate(${WIDE.card} ${WIDE.drop})`}>
              <FlagCard frame={frame} />
            </g>
          </svg>
          <div className="mt-2 grid grid-cols-[470fr_312fr]">
            <p className={`${caption} px-4`}>{steps[1]}</p>
            <p className={`${caption} px-4`}>{steps[2]}</p>
          </div>
        </div>

        <div className="lg:hidden">
          <svg viewBox={`0 24 ${NARROW_TRACE} 280`} className="block h-auto w-full select-none font-sans" aria-hidden>
            <Trace frame={frame} plot={narrowPlot} id="narrow" />
          </svg>
          <p className={`${caption} mt-3`}>{steps[1]}</p>
        </div>
        <div className="lg:hidden">
          <svg viewBox="0 70 300 182" className="mx-auto block h-auto w-full max-w-[19rem] select-none font-sans" aria-hidden>
            <FlagCard frame={frame} />
          </svg>
          <p className={`${caption} mt-3`}>{steps[2]}</p>
        </div>
      </div>

      <p className={`${type.caption} mt-10 text-center text-mute`}>
        A test recording by Landing staff, not a patient. The knee line and the flag are drawn for illustration.
        {canMove && (
          <button type="button" onClick={toggle} className={`ml-2 rounded-sm font-medium text-navy underline underline-offset-4 ${focusRing}`}>
            {paused ? "Play" : "Pause"}
          </button>
        )}
      </p>
    </div>
  );
}
