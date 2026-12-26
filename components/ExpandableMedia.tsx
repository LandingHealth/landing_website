"use client";

import { startTransition, useEffect, useRef, useState, ViewTransition } from "react";
import useNear from "@/components/ui/useNear";

export type Video = { src: string; poster: string; phoneSrc?: string };

const button = {
  open: "fixed inset-0 z-50 grid cursor-zoom-out place-items-center bg-ink/70 [--margin:2rem] sm:[--margin:5rem]",
  closed:
    "block size-full cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
};
const expandedSize = "aspect-(--ratio) w-[min(100vw-var(--margin),(100dvh-var(--margin))*var(--ratio))] rounded-xl object-contain";

export default function ExpandableMedia({
  video,
  title,
  className,
}: {
  video: Video;
  title: string;
  className: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [expanded, setExpanded] = useState(false);
  const near = useNear(ref);

  useEffect(() => {
    const video = ref.current;
    if (!near || !video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().catch(() => {});
  }, [near]);

  useEffect(() => {
    if (!expanded) return;
    const video = ref.current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") startTransition(() => setExpanded(false));
    };
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      root.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded]);

  const label = `${expanded ? "Close" : "Expand"} ${title} video`;

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => startTransition(() => setExpanded((open) => !open))}
        aria-label={label}
        className={expanded ? button.open : button.closed}
      >
        <ViewTransition default="none" update="media-expand">
          <video
            ref={ref}
            className={expanded ? expandedSize : "size-full rounded-xl object-contain"}
            poster={video.poster}
            loop
            muted
            playsInline
            preload={near ? "metadata" : "none"}
            aria-hidden
          >
            {video.phoneSrc && <source src={video.phoneSrc} media="(max-width: 639.98px)" type="video/mp4" />}
            <source src={video.src} type="video/mp4" />
          </video>
        </ViewTransition>
      </button>
    </div>
  );
}
