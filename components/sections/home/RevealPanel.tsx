"use client";

import { type KeyboardEvent, type PointerEvent, useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { formatDollars, typicalRtmMonth } from "@/lib/revenue";
import { focusRing, type } from "@/lib/site";

// One staff take packed side by side: raw footage in the left 1280 px, the same frames with the tracked body in the right 1280 px.
const video = { src: "/workspace/mesh-reveal.mp4", poster: "/workspace/mesh-reveal-poster.jpg" };
const half = 1280;
// The panel is 4:3, so each half shows its centered 960 × 720. The body stays inside x 160 to 1120. This pack carries no angle tags, because the divider would cut them.
const crop = { x: 160, width: 960, height: 720 };

const restAt = 85;
const settleAt = 40;
const stillAt = 50;
const restMs = 600;
const moveMs = 1400;
const keyStep = 5;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (value: number) => Math.min(100, Math.max(0, value));

type Source = HTMLVideoElement | HTMLImageElement;

// A canvas wipe between the home video and the same frames as Landing measures them. The divider is a slider.
export default function RevealPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const posterRef = useRef<HTMLImageElement | null>(null);
  const splitRef = useRef(restAt);
  const still = useRef(false);
  const touched = useRef(false);
  const drag = useRef<number | null>(null);
  const autoFrame = useRef(0);
  const [split, setSplit] = useState(restAt);

  // Draws the raw half across the whole canvas, then the measured half right of the divider.
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const clip = videoRef.current;
    const poster = posterRef.current;
    if (!canvas || !context || canvas.width === 0) return;
    let source: Source | null = null;
    if (clip && !still.current && clip.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) source = clip;
    else if (poster?.complete && poster.naturalWidth > 0) source = poster;
    if (!source) return;
    const { width, height } = canvas;
    const divider = Math.round((width * splitRef.current) / 100);
    context.drawImage(source, crop.x, 0, crop.width, crop.height, 0, 0, width, height);
    if (divider >= width) return;
    context.save();
    context.beginPath();
    context.rect(divider, 0, width - divider, height);
    context.clip();
    context.drawImage(source, half + crop.x, 0, crop.width, crop.height, 0, 0, width, height);
    context.restore();
  }, []);

  const moveTo = useCallback(
    (value: number) => {
      splitRef.current = clamp(value);
      setSplit(splitRef.current);
      draw();
    },
    [draw],
  );

  // Any move by the visitor ends the automatic one for good.
  const takeOver = () => {
    touched.current = true;
    cancelAnimationFrame(autoFrame.current);
  };

  useEffect(() => {
    const panel = panelRef.current;
    const canvas = canvasRef.current;
    const clip = videoRef.current;
    if (!panel || !canvas || !clip) return;
    // Reduced motion draws the poster, with the divider in the middle and no automatic move.
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    still.current = reduced;
    if (reduced) moveTo(stillAt);

    const poster = new Image();
    poster.decoding = "async";
    poster.onload = draw;
    poster.src = video.poster;
    posterRef.current = poster;

    // The canvas draws at the device pixel ratio so the footage and the mesh lines stay sharp.
    const resize = new ResizeObserver(() => {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      draw();
    });
    resize.observe(canvas);

    // Redraws once per decoded frame where the browser can say so, otherwise once per animation frame while playing.
    let frameHandle = 0;
    let playing = false;
    const nextFrame = () => {
      if (!playing) return;
      if ("requestVideoFrameCallback" in clip) {
        frameHandle = clip.requestVideoFrameCallback(() => {
          draw();
          nextFrame();
        });
      } else {
        frameHandle = requestAnimationFrame(() => {
          draw();
          nextFrame();
        });
      }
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
    clip.addEventListener("play", onPlay);
    clip.addEventListener("pause", stopFrames);
    clip.addEventListener("loadeddata", draw);

    // The video loads and plays only while the panel is in view. The divider's one automatic move starts on the first view.
    let restTimer = 0;
    let seen = false;
    const autoMove = () => {
      const start = performance.now();
      const step = (now: number) => {
        if (touched.current) return;
        const progress = Math.min(1, (now - start) / moveMs);
        moveTo(restAt + (settleAt - restAt) * easeInOut(progress));
        if (progress < 1) autoFrame.current = requestAnimationFrame(step);
      };
      autoFrame.current = requestAnimationFrame(step);
    };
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
            if (!touched.current) autoMove();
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
      cancelAnimationFrame(autoFrame.current);
      clip.removeEventListener("play", onPlay);
      clip.removeEventListener("pause", stopFrames);
      clip.removeEventListener("loadeddata", draw);
      poster.onload = null;
    };
  }, [draw, moveTo]);

  const fromPointer = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    return ((event.clientX - box.left) / box.width) * 100;
  };

  // A drag starting anywhere on the panel moves the divider. A tap or click puts it where the pointer lifts.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current !== event.pointerId) return;
    takeOver();
    moveTo(fromPointer(event));
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current !== event.pointerId) return;
    drag.current = null;
    takeOver();
    moveTo(fromPointer(event));
  };
  const onPointerCancel = () => {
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
    moveTo(next);
  };

  return (
    <div
      ref={panelRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      className="relative aspect-4/3 w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-xl bg-navy select-none"
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster={video.poster}
        aria-hidden
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 size-full opacity-0"
      >
        <source src={video.src} type="video/mp4" />
      </video>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${split}%` }} />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Show what Landing measures"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(split)}
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        className={`absolute top-1/2 grid size-11 -translate-1/2 touch-none place-items-center rounded-full bg-white text-navy ${focusRing}`}
        style={{ left: `clamp(22px, ${split}%, calc(100% - 22px))` }}
      >
        <span className="flex">
          <Icon name="chevronLeft" className="-mr-1 size-4" />
          <Icon name="chevronLeft" className="-ml-1 size-4 -scale-x-100" />
        </span>
      </div>
      {/* One line each from sm up. On phones each label's figure sits under its words, so the two labels fit side by side. */}
      <p
        className={`${type.label} pointer-events-none absolute bottom-3 left-3 rounded-md bg-navy/80 px-2 py-1 whitespace-nowrap text-white transition-opacity duration-200 ${split < 22 ? "opacity-0" : ""}`}
      >
        Home video <span className="block sm:ml-1.5 sm:inline">$0 today</span>
      </p>
      <p
        className={`${type.label} pointer-events-none absolute right-3 bottom-3 rounded-md bg-navy/80 px-2 py-1 whitespace-nowrap text-white transition-opacity duration-200 ${split > 78 ? "opacity-0" : ""}`}
      >
        Measured and reviewed <span className="block sm:ml-1.5 sm:inline">{formatDollars(typicalRtmMonth)} a month</span>
      </p>
    </div>
  );
}
