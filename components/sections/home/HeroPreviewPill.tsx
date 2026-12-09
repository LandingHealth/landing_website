"use client";

import { focusRing, type } from "@/lib/site";

// Preview only, for comparing the home hero versions. Before the pull request, revert the commit that added it: that removes this file and its mount in HeroSwitch.tsx.
// It rewrites ?hero= in place and tells the switch to read it again, so the hero swaps without a reload.
export default function HeroPreviewPill({ versions, current, changeEvent }: { versions: readonly string[]; current: string; changeEvent: string }) {
  const pick = (version: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set("hero", version);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(changeEvent));
  };

  return (
    <div role="group" aria-label="Hero version preview" className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center rounded-full border border-hair bg-white px-2 py-1">
      {versions.map((version) => (
        <button
          key={version}
          type="button"
          aria-pressed={version === current}
          onClick={() => pick(version)}
          className={`${type.caption} cursor-pointer rounded-full px-3 py-1.5 ${focusRing} ${version === current ? "font-medium text-navy underline underline-offset-4" : "text-slate hover:text-navy"}`}
        >
          {version}
        </button>
      ))}
    </div>
  );
}
