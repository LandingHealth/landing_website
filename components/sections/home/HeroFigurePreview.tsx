"use client";

// Preview only, for comparing the two versions of the hero figure line. Everything the preview needs came in one commit,
// "chore: add a preview pill for the hero figure versions". Revert that commit to remove it. The revert deletes this
// file, puts the plain <HeroReveal /> back in app/page.tsx, and drops the ?figure= check from verify.mjs and the notes
// about the preview in DESIGN.md and the verify skill.
// It renders the version named by ?figure=. The server and a link without the query render "fixed". The pill rewrites
// the query in place and tells this component to read it again, so the version swaps without a reload.

import { useSyncExternalStore } from "react";
import { focusRing, type } from "@/lib/site";
import type { HeroFigureVersion } from "./HeroFigure";
import HeroReveal from "./HeroReveal";

const versions: readonly HeroFigureVersion[] = ["fixed", "typed"];

// Fired after the pill changes the query string without a navigation.
const changeEvent = "landing:hero-figure";

const isVersion = (value: string | null): value is HeroFigureVersion => versions.some((version) => version === value);

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

function readVersion(): HeroFigureVersion {
  const asked = new URLSearchParams(window.location.search).get("figure");
  return isVersion(asked) ? asked : "fixed";
}

function pick(version: HeroFigureVersion) {
  const url = new URL(window.location.href);
  url.searchParams.set("figure", version);
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(changeEvent));
}

export default function HeroFigurePreview() {
  const current = useSyncExternalStore(subscribe, readVersion, (): HeroFigureVersion => "fixed");
  return (
    <>
      <HeroReveal figure={current} />
      <div role="group" aria-label="Hero figure preview" className="fixed right-4 bottom-4 z-50 flex items-center rounded-full border border-hair bg-white px-2 py-1">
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
    </>
  );
}
