import type { ReactNode } from "react";
import { RuledRows, TrustHero, TrustSection, type TrustRow } from "@/components/sections/trust/TrustPage";
import Sheet from "@/components/ui/Sheet";
import { type } from "@/lib/site";

export type PolicyPart = { id: string; title: string; scope: string; rows: readonly TrustRow[] };

export default function PolicyPage({ title, lead, meta, parts }: { title: string; lead: ReactNode; meta?: string; parts: readonly PolicyPart[] }) {
  return (
    <main>
      <TrustHero title={title} lead={lead} meta={meta} jumpLinks={parts.map(({ id, title: label, scope }) => ({ id, label, note: scope }))} />
      <Sheet tone="tint" round="both">
        {parts.map(({ id, title: heading, scope, rows }, index) => (
          <TrustSection
            key={id}
            id={id}
            index={index}
            title={heading}
            aside={<p className={`${type.small} mt-3 max-w-sm leading-[1.4] text-slate`}>{scope}</p>}
          >
            <RuledRows rows={rows} />
          </TrustSection>
        ))}
      </Sheet>
    </main>
  );
}
