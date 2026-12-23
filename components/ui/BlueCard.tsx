import IndexNumber from "@/components/ui/IndexNumber";
import { type } from "@/lib/site";

export type BlueCardItem = { title: string; body?: string };

export default function BlueCard({
  title,
  body,
  items,
  numbered = false,
  className = "",
}: {
  title: string;
  body?: string;
  items: readonly BlueCardItem[];
  numbered?: boolean;
  className?: string;
}) {
  return (
    <div className={`blue-fill rounded-3xl px-6 py-10 max-sm:rounded-2xl sm:p-12 lg:grid lg:grid-cols-2 lg:gap-x-20 lg:p-16 ${className}`}>
      <div className="flex flex-col items-start">
        <h2 className={type.h2}>{title}</h2>
        {body && <p className={`${type.body} mt-3`}>{body}</p>}
      </div>
      <ol className="mt-10 divide-y divide-hair max-sm:flex max-sm:flex-col max-sm:gap-6 max-sm:divide-y-0 lg:mt-0">
        {items.map(({ title: itemTitle, body: itemBody }, index) => (
          <li key={itemTitle} className={`py-6 first:pt-0 last:pb-0 max-sm:border-b max-sm:border-hair max-sm:pt-0 max-sm:pb-6 max-sm:last:pb-6 ${numbered ? "grid grid-cols-[2.5rem_1fr] items-baseline max-sm:flex max-sm:flex-col max-sm:items-start max-sm:gap-3" : ""}`}>
            {numbered && <IndexNumber index={index} />}
            <h3 className={type.h3}>{itemTitle}</h3>
            {itemBody && <p className={`${type.body} mt-2 ${numbered ? "col-start-2 max-sm:mt-0" : ""}`}>{itemBody}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
