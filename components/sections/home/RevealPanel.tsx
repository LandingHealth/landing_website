"use client";

import Image from "next/image";
import { type CSSProperties, type KeyboardEvent, type PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { formatDollars, typicalRtmMonth } from "@/lib/revenue";
import { focusRing, type } from "@/lib/site";
import { create2DRenderer, createWebGLRenderer, type RevealSource } from "./revealRenderer";

// One staff take packed side by side: raw footage in the left 1200 px, the same frames with the tracked body in the right 1200 px.
const video = { src: "/workspace/mesh-reveal.mp4", poster: "/workspace/mesh-reveal-poster.webp" };
// Each half is 1200 × 900, the panel's own 4:3, so a half draws whole. This pack carries no angle tags, because the divider would cut them.
const half = { width: 1200, height: 900 };
const posterImage = { src: video.poster, width: half.width * 2, height: half.height, unoptimized: true, loading: "eager", fetchPriority: "high", draggable: false } as const;

const restAt = 85;
const settleAt = 40;
const stillAt = 50;
const restMs = 600;
const moveMs = 1400;
const keyStep = 5;
// The left tag hides while the divider is under leftTagFrom, and the right tag while it is over rightTagUpTo.
const leftTagFrom = 22;
const rightTagUpTo = 78;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (value: number) => Math.min(100, Math.max(0, value));
// The line and the handle follow `--split` on the panel, so a drag moves both with one style write.
const lineAt: CSSProperties = { left: "var(--split)" };
const handleAt: CSSProperties = { left: "clamp(22px, var(--split), calc(100% - 22px))" };

// A canvas wipe between the home video and the same frames as Landing measures them. The divider is a slider.
// A drag writes the divider to a ref and paints at most once per animation frame, without a React render.
// React state follows when the drag ends, on a key press, and when the automatic move finishes.
export default function RevealPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const leftTagRef = useRef<HTMLParagraphElement>(null);
  const rightTagRef = useRef<HTMLParagraphElement>(null);
  const splitRef = useRef(restAt);
  const touched = useRef(false);
  const drag = useRef<{ id: number; left: number; width: number } | null>(null);
  // When the automatic move started, or null while it is not running.
  const autoStart = useRef<number | null>(null);
  // Asks for one paint on the next animation frame. The effect below sets it.
  const requestPaint = useRef<(() => void) | null>(null);
  const [split, setSplit] = useState(restAt);

  // Puts the divider at `value` and keeps React state in step. A drag calls this only when it ends.
  const settle = useCallback((value: number) => {
    splitRef.current = clamp(value);
    setSplit(splitRef.current);
    requestPaint.current?.();
  }, []);

  // Any move by the visitor ends the automatic one for good.
  const takeOver = () => {
    touched.current = true;
    autoStart.current = null;
  };

  useEffect(() => {
    const panel = panelRef.current;
    const canvas = canvasRef.current;
    const poster = posterRef.current;
    const clip = videoRef.current;
    if (!panel || !canvas || !poster || !clip) return;
    // Reduced motion draws the poster, with the divider in the middle and no automatic move.
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let paintFrame = 0;
    let shown = splitRef.current;
    // The source the renderer holds, and whether the video has shown a newer frame since.
    let uploaded: RevealSource | null = null;
    let newFrame = false;

    const source = (): RevealSource | null => {
      if (!reduced && clip.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) return clip;
      if (poster.complete && poster.naturalWidth > 0) return poster;
      return null;
    };

    // WebGL where the browser has it. A context the browser restores takes the current frame again.
    const renderer =
      createWebGLRenderer(canvas, half, () => {
        uploaded = null;
        schedule();
      }) ?? create2DRenderer(canvas, half);

    // Moves the divider, the handle and the tags to the current split, then draws the canvas.
    const paint = (now: number) => {
      paintFrame = 0;
      if (autoStart.current !== null) {
        const progress = Math.min(1, (now - autoStart.current) / moveMs);
        splitRef.current = restAt + (settleAt - restAt) * easeInOut(progress);
        if (progress < 1) schedule();
        else {
          autoStart.current = null;
          setSplit(splitRef.current);
        }
      }
      const value = splitRef.current;
      if (value !== shown) {
        shown = value;
        panel.style.setProperty("--split", `${value}%`);
        sliderRef.current?.setAttribute("aria-valuenow", String(Math.round(value)));
        leftTagRef.current?.classList.toggle("opacity-0", value < leftTagFrom);
        rightTagRef.current?.classList.toggle("opacity-0", value > rightTagUpTo);
      }
      const frame = source();
      if (!renderer || !frame || canvas.width === 0) return;
      if (frame !== uploaded || newFrame) {
        renderer.upload(frame);
        uploaded = frame;
        newFrame = false;
      }
      renderer.draw(frame, Math.round((canvas.width * value) / 100));
    };
    const schedule = () => {
      if (paintFrame === 0) paintFrame = requestAnimationFrame(paint);
    };
    requestPaint.current = schedule;
    if (reduced) settle(stillAt);

    poster.addEventListener("load", schedule);

    // The canvas draws at the device pixel ratio so the footage and the mesh lines stay sharp.
    // A new size clears the canvas, so this paints right away instead of on the next frame.
    const resize = new ResizeObserver(() => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      cancelAnimationFrame(paintFrame);
      paint(performance.now());
    });
    resize.observe(canvas);

    // Takes each decoded frame where the browser can say so, otherwise one frame per animation frame while playing.
    let frameHandle = 0;
    let playing = false;
    const onFrame = () => {
      newFrame = true;
      schedule();
      nextFrame();
    };
    const nextFrame = () => {
      if (!playing) return;
      if ("requestVideoFrameCallback" in clip) frameHandle = clip.requestVideoFrameCallback(onFrame);
      else frameHandle = requestAnimationFrame(onFrame);
    };
    const stopFrames = () => {
      playing = false;
      if ("cancelVideoFrameCallback" in clip) clip.cancelVideoFrameCallback(frameHandle);
      cancelAnimationFrame(frameHandle);
    };
    const onPlay = () => {
      if (playing) return;
      playing = true;
      nextFrame();
    };
    const onLoaded = () => {
      newFrame = true;
      schedule();
    };
    clip.addEventListener("play", onPlay);
    clip.addEventListener("pause", stopFrames);
    clip.addEventListener("loadeddata", onLoaded);

    // The video loads and plays only while the panel is in view. The divider's one automatic move starts on the first view.
    let restTimer = 0;
    let seen = false;
    const view = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (!entry.isIntersecting) {
          clip.pause();
          return;
        }
        if (reduced) return;
        clip.play().catch(() => clip.pause());
        if (!seen && entry.intersectionRatio >= 0.5) {
          seen = true;
          restTimer = window.setTimeout(() => {
            if (touched.current) return;
            autoStart.current = performance.now();
            schedule();
          }, restMs);
        }
      },
      { threshold: [0, 0.5] },
    );
    view.observe(panel);

    return () => {
      view.disconnect();
      resize.disconnect();
      stopFrames();
      clearTimeout(restTimer);
      cancelAnimationFrame(paintFrame);
      autoStart.current = null;
      requestPaint.current = null;
      clip.removeEventListener("play", onPlay);
      clip.removeEventListener("pause", stopFrames);
      clip.removeEventListener("loadeddata", onLoaded);
      poster.removeEventListener("load", schedule);
      renderer?.dispose();
    };
  }, [settle]);

  const fromPointer = (event: PointerEvent<HTMLDivElement>, box: { left: number; width: number }) =>
    ((event.clientX - box.left) / box.width) * 100;

  // A drag starting anywhere on the panel moves the divider. A tap or click puts it where the pointer lifts.
  // The panel's box is read once when the pointer goes down, so a move reads no layout.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const box = event.currentTarget.getBoundingClientRect();
    drag.current = { id: event.pointerId, left: box.left, width: box.width };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const box = drag.current;
    if (box?.id !== event.pointerId) return;
    takeOver();
    splitRef.current = clamp(fromPointer(event, box));
    requestPaint.current?.();
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const box = drag.current;
    if (box?.id !== event.pointerId) return;
    drag.current = null;
    takeOver();
    settle(fromPointer(event, box));
  };
  const onPointerCancel = () => {
    if (drag.current) settle(splitRef.current);
    drag.current = null;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = {
      ArrowLeft: splitRef.current - keyStep,
      ArrowDown: splitRef.current - keyStep,
      ArrowRight: splitRef.current + keyStep,
      ArrowUp: splitRef.current + keyStep,
      Home: 0,
      End: 100,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    takeOver();
    settle(next);
  };

  return (
    <div
      ref={panelRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      style={{ "--split": `${split}%` } as CSSProperties}
      className="relative aspect-4/3 w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-xl bg-black select-none"
    >
      {/* The poster in the page's HTML, split where the divider rests, shows before the script runs. The canvas then covers it with the same picture. */}
      <Image ref={posterRef} {...posterImage} alt="" className="pointer-events-none absolute inset-y-0 left-0 h-full w-[200%] max-w-none" />
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
        <Image {...posterImage} alt="" className="absolute inset-y-0 right-0 h-full w-[200%] max-w-none" />
      </div>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 size-full opacity-0"
      >
        <source src={video.src} type="video/mp4" />
      </video>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={lineAt} />
      <div
        ref={sliderRef}
        role="slider"
        tabIndex={0}
        aria-label="Show what Landing measures"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(split)}
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        className={`absolute top-1/2 grid size-11 -translate-1/2 touch-none place-items-center rounded-full bg-white text-ink ${focusRing} focus-visible:-outline-offset-4`}
        style={handleAt}
      >
        <span className="flex">
          <Icon name="chevronLeft" className="-mr-1 size-4" />
          <Icon name="chevronLeft" className="-ml-1 size-4 -scale-x-100" />
        </span>
      </div>
      {/* Two lines each at every width: what the video is, then what it pays. Below sm the left tag sits in the top corner, because the two do not fit side by side on a phone. */}
      <p
        ref={leftTagRef}
        className={`${type.label} pointer-events-none absolute top-3 left-3 rounded-md sm:top-auto sm:bottom-3 bg-ink/80 px-2 py-1 whitespace-nowrap text-white transition-opacity duration-200 ${split < leftTagFrom ? "opacity-0" : ""}`}
      >
        Home video today <span className="block">pays $0</span>
      </p>
      <p
        ref={rightTagRef}
        className={`${type.label} pointer-events-none absolute right-3 bottom-3 rounded-md bg-ink/80 px-2 py-1 whitespace-nowrap text-white transition-opacity duration-200 ${split > rightTagUpTo ? "opacity-0" : ""}`}
      >
        Measured and reviewed home video <span className="block">pays {formatDollars(typicalRtmMonth)} per patient each month</span>
      </p>
    </div>
  );
}
