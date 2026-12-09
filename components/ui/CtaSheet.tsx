import ButtonLink from "@/components/ButtonLink";
import { demo, demoHref, type } from "@/lib/site";

// Rendered once by the root layout, so every page closes on the same call to action.
export default function CtaSheet() {
  return (
    <section className="bg-cta px-4 py-20 text-center text-navy sm:px-10 lg:py-25">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <h2 className={type.h2}>{demo.heading}</h2>
        <ButtonLink href={demoHref} variant="navy" className="mt-8">Book a demo</ButtonLink>
      </div>
    </section>
  );
}
