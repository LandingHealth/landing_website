import type { CSSProperties } from "react";
import ExpandableMedia, { type Video } from "@/components/ExpandableMedia";
import { type } from "@/lib/site";

// Ratios are each file's encoded size, so the frame fits the video and never crops it.
export const demoVideos = {
  exerciseRecording: {
    title: "Patient app exercise recording",
    src: "/workspace/exercise-recording-app-zoom.mp4",
    phoneSrc: "/workspace/exercise-recording-app-phone.mp4",
    poster: "/workspace/exercise-recording-app-zoom.jpg",
    ratio: "1742/994",
  },
  exerciseReview: {
    title: "PT app exercise review",
    src: "/workspace/exercise-review-app-zoom.mp4",
    phoneSrc: "/workspace/exercise-review-app-phone.mp4",
    poster: "/workspace/exercise-review-app-zoom.jpg",
    ratio: "2236/1500",
  },
  clinicSetup: { title: "Adding a clinic site", src: "/integration/clinic-setup-form.mp4", poster: "/integration/clinic-setup-form.jpg", ratio: "1440/460" },
  addPatients: { title: "Adding a new patient", src: "/integration/add-patients-form.mp4", poster: "/integration/add-patients-form.jpg", ratio: "740/970" },
} as const satisfies Record<string, Video & { title: string; ratio: string }>;

export type DemoName = keyof typeof demoVideos;

export function DemoClip({ name }: { name: DemoName }) {
  const { title, ratio, ...video }: Video & { title: string; ratio: string } = demoVideos[name];
  return (
    <div style={{ "--ratio": ratio } as CSSProperties} className="w-full">
      <ExpandableMedia
        media={{ video }}
        title={title}
        className="aspect-(--ratio) w-full rounded-xl border border-hair bg-white shadow-preview max-sm:shadow-none"
      />
    </div>
  );
}

export default function DemoVideo({ name, caption }: { name: DemoName; caption?: string }) {
  return (
    <figure>
      <DemoClip name={name} />
      {caption && <figcaption className={`${type.caption} mt-3 text-center text-slate`}>{caption}</figcaption>}
    </figure>
  );
}
