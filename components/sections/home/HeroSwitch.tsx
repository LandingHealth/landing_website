"use client";

import { useSyncExternalStore } from "react";
import HeroMonth from "./HeroMonth";
import HeroPreviewPill from "./HeroPreviewPill";
import HeroReveal from "./HeroReveal";
import HeroStatement from "./HeroStatement";

// The home hero comes in versions picked by ?hero=. The server and a link without the query render "month".
export const heroVersions = { month: HeroMonth, statement: HeroStatement, reveal: HeroReveal } as const;
export type HeroVersion = keyof typeof heroVersions;

// Fired after the query string changes without a navigation, so the switch reads it again.
export const heroChangeEvent = "landing:hero-version";

const isHeroVersion = (value: string | null): value is HeroVersion => value !== null && Object.hasOwn(heroVersions, value);

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(heroChangeEvent, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(heroChangeEvent, onChange);
  };
}

function readVersion(): HeroVersion {
  const asked = new URLSearchParams(window.location.search).get("hero");
  return isHeroVersion(asked) ? asked : "month";
}

export default function HeroSwitch() {
  const version = useSyncExternalStore(subscribe, readVersion, (): HeroVersion => "month");
  const Hero = heroVersions[version];
  return (
    <>
      <Hero />
      <HeroPreviewPill versions={Object.keys(heroVersions)} current={version} changeEvent={heroChangeEvent} />
    </>
  );
}
