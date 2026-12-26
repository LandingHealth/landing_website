"use client";

import { useEffect, useRef } from "react";

// A short muted loop that loads and plays only while it is on screen. Under reduced motion it stays on its poster.
export default function LoopVideo({ src, poster, width, height, className = "" }: { src: string; poster: string; width: number; height: number; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const clip = ref.current;
    if (!clip || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const view = new IntersectionObserver(([entry]) => {
      // A pause that lands before the first frame rejects play(), which scrolling past the clip does.
      if (entry?.isIntersecting) clip.play().catch(() => clip.pause());
      else clip.pause();
    });
    view.observe(clip);
    return () => view.disconnect();
  }, []);

  return (
    <video ref={ref} muted loop playsInline preload="none" poster={poster} width={width} height={height} aria-hidden className={className}>
      <source src={src} type="video/mp4" />
    </video>
  );
}
