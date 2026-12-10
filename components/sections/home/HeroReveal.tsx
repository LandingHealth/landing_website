import { type } from "@/lib/site";
import { HeroActions, HeroFigure, HeroFinePrint, delay } from "./HeroFigure";
import RevealPanel from "./RevealPanel";

export default function HeroReveal() {
  return (
    <div data-hero-reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-x-12">
      <div className="flex flex-col items-start">
        <h1 className={`${type.h1} max-w-xl motion-safe:animate-rise`}>Turn home exercise into a new revenue stream</h1>
        <HeroFigure />
        <HeroActions style={delay(240)} className="mt-8 motion-safe:animate-rise" />
      </div>
      <div style={delay(300)} className="motion-safe:animate-rise">
        <RevealPanel />
        <HeroFinePrint note="Landing staff recorded this demonstration." className="mt-4" />
      </div>
    </div>
  );
}
