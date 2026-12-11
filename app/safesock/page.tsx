import type { Metadata } from "next";
import Image from "next/image";
import ButtonLink from "@/components/ButtonLink";
import LoadingChart from "@/components/sections/safesock/LoadingChart";
import MeasuresCard from "@/components/sections/safesock/MeasuresCard";
import PressureMap from "@/components/sections/safesock/PressureMap";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { safesock } from "@/lib/safesock";
import { container, demoHref, type } from "@/lib/site";

export const metadata: Metadata = {
  title: "SafeSock | Landing",
  description: safesock.summary,
};

export default function SafeSockPage() {
  return (
    <main>
      <section className={`${container} grid items-center gap-x-16 gap-y-12 pt-12 pb-16 lg:grid-cols-2 lg:pt-16 lg:pb-20`}>
        <div className="flex flex-col items-center text-center">
          <h1 className={type.h1}>SafeSock</h1>
          <p className={`${type.lead} mt-6 max-w-xl text-pretty`}>
            {safesock.purpose} {safesock.status}
          </p>
          <div data-header-cta className="mt-8 flex justify-center">
            <ButtonLink href={demoHref} variant="primary">Talk about SafeSock</ButtonLink>
          </div>
        </div>
        <figure className="relative overflow-hidden rounded-3xl bg-[#f1f1ee]">
          <Image
            src={safesock.hero.src}
            alt={safesock.hero.alt}
            width={safesock.hero.width}
            height={safesock.hero.height}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
            className="w-full"
          />
          <figcaption className={`${type.label} absolute right-4 bottom-4 text-mute sm:right-5 sm:bottom-5`}>
            Concept render of SafeSock
          </figcaption>
        </figure>
      </section>

      <Sheet tone="sky" round="top">
        <SectionHeading align="center" title="The limit is set in the clinic. The loading happens at home." />
        <p className={`${type.lead} mx-auto mt-6 max-w-2xl text-center text-pretty`}>{safesock.problem}</p>
        <MeasuresCard className="mt-14 lg:mt-20" />
      </Sheet>

      <Sheet tone="white" round="top" id="workflow">
        <SectionHeading title="How SafeSock would help a PT review loading." />
        <div className="mt-12 lg:mt-16">
          <LoadingChart />
        </div>
        <PressureMap className="mt-16 lg:mt-24" />
      </Sheet>
    </main>
  );
}
