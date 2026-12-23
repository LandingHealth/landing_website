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
  { title: "Clinic flyer (PDF)", href: flyerHref, download: true },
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

      <Sheet tone="tint" round="top" className="lg:grid lg:grid-cols-4 lg:items-start lg:gap-x-10">
        <SectionHeading align="left" title="Plan your clinic’s first steps." className="lg:col-span-2" />
        <ul data-guides className="mt-8 border-b border-hair sm:mt-10 lg:col-span-2 lg:mt-0">
          {guides.map((guide) => (
            <li key={guide.title} className="border-t border-hair">
              <Link
                href={guide.href}
                download={"download" in guide ? true : undefined}
                prefetch={"download" in guide ? false : undefined}
                className={`${type.h3} group flex items-center justify-between gap-4 py-4 sm:py-5 ${focusRing}`}
              >
                <span className="underline-offset-4 group-hover:underline">{guide.title}</span>
                <span aria-hidden>{"download" in guide ? "↓" : "→"}</span>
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
