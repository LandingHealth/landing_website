import type { CSSProperties } from "react";
import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";
import LoopVideo from "@/components/ui/LoopVideo";
import PhoneFrame from "@/components/ui/PhoneFrame";
import { screens } from "@/lib/app-screens";
import { demoHref, type } from "@/lib/site";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <div data-hero className="grid items-center gap-12 lg:grid-cols-2 lg:gap-x-16 xl:gap-x-20">
      <div className="flex flex-col items-start">
        <h1 className={`${type.hero} motion-safe:animate-rise`}>
          <span className="block">Stay with your</span> <span className="block">patients between</span> <span className="block">visits</span>
        </h1>
        <p style={delay(80)} className={`${type.lead} mt-6 max-w-xl text-pretty motion-safe:animate-rise`}>
          The PT builds the home exercise plan. The patient films the exercises on a phone and sends the video. The PT watches it and writes back.
        </p>
        <div data-header-cta style={delay(160)} className="mt-8 flex w-full max-w-sm flex-col gap-3 motion-safe:animate-rise sm:w-auto sm:max-w-none sm:flex-row">
          <ButtonLink href={demoHref} variant="primary">Book a demo</ButtonLink>
          <ButtonLink href="/product" variant="secondary">See the product</ButtonLink>
        </div>
      </div>
      <figure style={delay(240)} className="motion-safe:animate-rise">
        <div className="relative aspect-[60/61] overflow-hidden rounded-3xl bg-tint">
          <div className="absolute top-[9%] left-[44%] w-[64%] overflow-hidden rounded-xl border border-hair bg-white shadow-preview">
            <Image {...screens.ptWatch} alt={screens.ptWatch.alt} sizes="(max-width: 1023px) 65vw, 420px" loading="eager" className="block h-auto w-full" />
          </div>
          <div className="absolute right-[4%] bottom-[8%] w-[49%] overflow-hidden rounded-xl border border-hair bg-white p-[1.5%] shadow-preview">
            <Image {...screens.ptReply} alt={screens.ptReply.alt} sizes="(max-width: 1023px) 50vw, 330px" loading="eager" className="block h-auto w-full" />
          </div>
          <PhoneFrame className="absolute top-[6%] left-[5%] w-[40%] max-sm:rounded-3xl max-sm:border-4">
            <LoopVideo src="/app/patient-app.mp4" poster="/app/patient-app.webp" width={600} height={1298} className="block h-auto w-full" />
          </PhoneFrame>
        </div>
        <figcaption className={`${type.caption} mt-3 text-slate`}>The patient’s phone and the PT’s browser, recorded with sample data by Landing staff.</figcaption>
      </figure>
    </div>
  );
}
