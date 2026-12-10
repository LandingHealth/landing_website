import Awards from "@/components/sections/home/Awards";
import ButtonLink from "@/components/ButtonLink";
import Sheet from "@/components/ui/Sheet";
import { contactHref, container, type } from "@/lib/site";

const principles = [
  "Care continues between visits.",
  "The PT makes the clinical calls.",
  "Software takes the routine work.",
  "Measure what happens at home.",
] as const;

const doors = [
  { title: "Landing is hiring for remote roles.", href: "/careers", action: "See open roles" },
  { title: "The Landing team answers questions by email.", href: contactHref, action: "Email the team" },
] as const;

// The about page: the mission, four ideas in large type, the awards row and two links. It carries no rules and no body
// paragraphs under the ideas, because the product pages already explain each one.
export default function CompanySection() {
  return (
    <>
      <section className={`${container} pt-16 pb-16 sm:pt-24 lg:pt-28 lg:pb-24`}>
        <h1 className={`${type.h1} max-w-5xl`}>We’re building the between‑visit layer for physical therapy.</h1>
        <p className={`${type.lead} mt-8 max-w-2xl text-pretty`}>
          Our goal is better outcomes from care that adjusts between visits, with less work for the people who deliver it.
        </p>
      </section>

      <Sheet tone="sky" round="top">
        <h2 className={type.lead}>Four ideas shape every part of Landing.</h2>
        <ol className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-2 lg:mt-12 lg:gap-y-12">
          {principles.map((title) => (
            <li key={title} data-reveal className={type.h2}>
              {title}
            </li>
          ))}
        </ol>
      </Sheet>

      <Sheet tone="white" round="top">
        <Awards />
      </Sheet>

      <section className={`${container} pb-16 lg:pb-20`}>
        <ul className="grid gap-4 md:grid-cols-2 lg:gap-10">
          {doors.map(({ title, href, action }) => (
            <li key={href} className="flex flex-col items-start rounded-3xl bg-sky-soft p-8 max-sm:rounded-2xl sm:p-12">
              <h2 className={type.h3}>{title}</h2>
              <ButtonLink href={href} variant="primary" className="mt-6">
                {action}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
