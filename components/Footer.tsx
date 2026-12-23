import Link from "next/link";
import { JoinArcs } from "@/components/sections/home/HeroArcs";
import { footerLinks } from "@/lib/site";

const focusRingOnDark = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const linkClass = `rounded-sm text-base font-medium text-white underline-offset-4 hover:underline ${focusRingOnDark}`;
const rowClass = "flex flex-wrap gap-x-5 gap-y-3 sm:gap-x-7";

function FooterLinks({ links }: { links: (typeof footerLinks)["pages"] }) {
  return links.map(({ label, href }) => (
    <li key={label}>
      {href.startsWith("/") ? (
        <Link href={href} className={linkClass}>
          {label}
        </Link>
      ) : (
        <a href={href} {...(href.startsWith("https://") && { target: "_blank", rel: "noopener noreferrer" })} className={linkClass}>
          {label}
        </a>
      )}
    </li>
  ));
}

// From lg the page links sit in one row like the header links, and the right padding keeps the row clear of the half circle
// at the join. Below lg a width limit wraps the page links into rows of four and three, or three and four on a phone, so no
// link sits alone on a row. The copyright line shares the last row with the contact links. The footer has no top border, so the
// footer continues the charcoal closing sheet on the pages that end in one.
export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-charcoal px-4 pt-6 pb-16 text-white sm:px-6">
      <JoinArcs part="footer" />
      <nav aria-label="Footer" className="flex max-w-md flex-col gap-8 sm:gap-6 lg:max-w-none lg:pr-60">
        <ul className={rowClass}>
          <FooterLinks links={footerLinks.pages} />
        </ul>
        <ul className={rowClass}>
          <li className="text-base text-white/55">© {new Date().getFullYear()} Landing Health</li>
          <FooterLinks links={footerLinks.contact} />
        </ul>
      </nav>
    </footer>
  );
}
