import ButtonLink from "@/components/ButtonLink";
import IndexNumber from "@/components/ui/IndexNumber";
import { type } from "@/lib/site";

export type DarkCardItem = { title: string; body?: string };

export default function DarkCard({
  title,
  body,
  items,
  action,
  stat,
  numbered = false,
  className = "",
}: {
  title: string;
  body?: string;
  items: readonly DarkCardItem[];
  action?: { label: string; href: string };
  stat?: { value: string; label: string };
  numbered?: boolean;
  className?: string;
}) {
  return (
    <div className={`rounded-3xl bg-navy px-6 py-10 text-white max-sm:rounded-2xl sm:p-12 lg:grid lg:grid-cols-2 lg:gap-x-20 lg:p-16 ${className}`}>
      <div className="flex flex-col items-start">
        <h2 className={type.h2}>{title}</h2>
        {body && <p className={`${type.bodyOnDark} mt-3`}>{body}</p>}
        {stat && <span aria-hidden className="hidden h-10 shrink-0 lg:block" />}
        {stat && (
          <div className="mt-10 w-full border-t border-white/25 pt-6 lg:mt-auto">
            <p className="text-[clamp(3rem,2rem+3vw,4.5rem)] leading-none font-medium tracking-[-0.02em] tabular-nums">
              {stat.value}
            </p>
            <p className={`${type.bodyOnDark} mt-3`}>{stat.label}</p>
          </div>
        )}
        {action && (
          <ButtonLink href={action.href} variant="onDark" className={stat ? "mt-8" : "mt-8 lg:mt-auto"}>
            {action.label}
          </ButtonLink>
        )}
      </div>
      <ol className="mt-10 divide-y divide-white/25 max-sm:flex max-sm:flex-col max-sm:gap-6 max-sm:divide-y-0 lg:mt-0">
        {items.map(({ title: itemTitle, body: itemBody }, index) => (
          <li key={itemTitle} className={`py-6 first:pt-0 last:pb-0 max-sm:border-b max-sm:border-white/25 max-sm:pt-0 max-sm:pb-6 max-sm:last:pb-6 ${numbered ? "grid grid-cols-[2.5rem_1fr] items-baseline max-sm:flex max-sm:flex-col max-sm:items-start max-sm:gap-3" : ""}`}>
            {numbered && <IndexNumber index={index} onDark />}
            <h3 className={type.h3}>{itemTitle}</h3>
            {itemBody && <p className={`${type.bodyOnDark} mt-2 ${numbered ? "col-start-2 max-sm:mt-0" : ""}`}>{itemBody}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
