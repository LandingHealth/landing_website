import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/Article";
import SectionHeading from "@/components/ui/SectionHeading";
import Sheet from "@/components/ui/Sheet";
import { resources } from "@/lib/resources";
import { flyerHref, focusRing, type } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources | Landing",
  description:
    "Guides for clinics evaluating Landing, a clinic planning page on two ways Landing adds revenue, and articles on Landing’s product, research, and perspective.",
};

const guides = [
  { title: "Getting started", href: "/getting-started" },
  { title: "Security", href: "/security" },
  { title: "Clinic planning", href: "/#calculator" },
  { title: "Clinic flyer", href: flyerHref, download: true },
] as const;

export default function ResourcesPage() {
  return (
    <main>
      <Sheet>
        <SectionHeading
          as="h1"
          align="center"
          title="Learn how Landing works and why we build it"
        />
      </Sheet>

      <Sheet tone="sky" round="top">
        <SectionHeading title="Plan your clinic’s first steps." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((guide) => (
            <li key={guide.title}>
              <Link
                href={guide.href}
                download={"download" in guide ? true : undefined}
                prefetch={"download" in guide ? false : undefined}
                className={`group flex h-full flex-col items-center rounded-3xl bg-white p-6 text-center transition-colors duration-150 hover:bg-white/70 motion-reduce:transition-none sm:p-8 ${focusRing}`}
              >
                <h3 className={`${type.h3} underline-offset-4 group-hover:underline`}>{guide.title}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-base font-medium text-navy">
                  {"download" in guide ? "Download PDF" : "Open guide"}
                  <span aria-hidden>{"download" in guide ? "↓" : "→"}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Sheet>

      <Sheet round="top">
        <SectionHeading title="Product, research, and perspective." />
        <ul className="mt-10 grid gap-x-10 gap-y-[30px] sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
          {resources.map((resource) => (
            <li key={resource.slug} className="min-w-0">
              <ArticleCard resource={resource} rowOnPhones />
            </li>
          ))}
        </ul>
      </Sheet>
    </main>
  );
}
