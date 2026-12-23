import Image from "next/image";
import Sheet from "@/components/ui/Sheet";
import { focusRing, type } from "@/lib/site";

const samplePdf = "/samples/landing-home-program-summary-sample.pdf";

const holds = [
  "Exercises completed out of exercises assigned",
  "Days with exercise",
  "Pain and soreness from check-ins",
  "Events that need PT attention, each with its source",
  "Each exercise’s dose and dose changes",
  "A log of every session",
] as const;

// Both pages are 1240 x 1605 WebP renders of the sample PDF. They are served as they are, so the small print stays sharp.
const page = { width: 1240, height: 1605 } as const;
const pageWidth = "w-[min(82%,40rem)]";
const paper = "h-auto rounded-md border border-ink/20 bg-white";

export default function Documentation() {
  return (
    <Sheet tone="tint" round="top" under="blue" id="documentation">
      <div className="grid items-center gap-10 lg:grid-cols-4 lg:gap-x-10">
        <div>
          <h2 className={type.h3}>Documentation</h2>
          <p className={`${type.body} mt-3 text-pretty`}>
            Landing exports a Home Program Summary for each patient as a PDF, ready to attach to the chart in your clinic’s EHR.
          </p>
          <ul className={`${type.body} mt-6 divide-y divide-hair border-y border-hair text-balance`}>
            {holds.map((line) => (
              <li key={line} className="py-2.5">
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <a href={samplePdf} className={`rounded-sm font-medium text-link underline-offset-4 hover:underline ${focusRing}`}>
              Open the sample PDF <span aria-hidden>→</span>
            </a>
          </p>
        </div>
        <figure className="lg:col-span-3">
          {/* Page 2 sits behind page 1, offset right and down. Page 1 links to the PDF, since a lightbox fitted to the screen height would show the page smaller than it already is. */}
          <div className="relative pb-8">
            <Image
              src="/samples/home-program-summary-2.webp"
              alt="Page 2 of a sample Landing Home Program Summary"
              {...page}
              unoptimized
              className={`${paper} ${pageWidth} absolute top-8 left-[min(18%,10rem)]`}
            />
            <a href={samplePdf} className={`relative block ${pageWidth} rounded-md ${focusRing}`}>
              <Image
                src="/samples/home-program-summary-1.webp"
                alt="Page 1 of a sample Landing Home Program Summary"
                {...page}
                unoptimized
                className={`${paper} w-full`}
              />
            </a>
          </div>
          <figcaption className={`${type.caption} mt-4 text-slate`}>A sample summary with made-up patient data.</figcaption>
        </figure>
      </div>
    </Sheet>
  );
}
