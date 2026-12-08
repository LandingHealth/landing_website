import { type } from "@/lib/site";

type SessionStatus = "inProgress" | "notStarted" | "complete" | "overdue";

const sessionChip: Record<SessionStatus, { label: string; className: string }> = {
  inProgress: { label: "In progress", className: "border-transparent bg-sky" },
  notStarted: { label: "Not started", className: "border-navy/20" },
  complete: { label: "Complete", className: "border-transparent bg-navy/10" },
  overdue: { label: "Overdue", className: "border-attention/40 bg-attention/10" },
};

const patient = { name: "Daniel Ortiz", nextVisit: "Next visit Thu, Nov 5" };

const sessions: { title: string; date: string; status: SessionStatus }[] = [
  { title: "Mobility", date: "Thu, Nov 5", status: "notStarted" },
  { title: "Strength", date: "Mon, Oct 26", status: "inProgress" },
  { title: "Mobility", date: "Thu, Oct 22", status: "complete" },
  { title: "Strength", date: "Mon, Oct 19", status: "overdue" },
];

// Three text styles: the patient's name, the session and status labels, and the dates.
const label = `${type.small} font-medium`;
const meta = `${type.small} text-slate`;

const caption = "Sample patient and clinic data, shown for illustration.";

const frame =
  "pointer-events-none relative w-full select-none overflow-hidden rounded-xl bg-white text-left shadow-preview max-sm:shadow-none";

export function ProgressPreview() {
  return (
    <figure className="w-full">
      <div aria-hidden="true" className={frame}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-hair px-5 py-4">
          <p className={type.h3}>{patient.name}</p>
          <p className={meta}>{patient.nextVisit}</p>
        </div>
        <ul className="px-5">
          {sessions.map(({ title, date, status }) => (
            <li key={date} className="flex items-center gap-3 border-b border-hair py-3 last:border-0">
              <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
                <span className={label}>{title}</span>
                <span className={`${meta} whitespace-nowrap`}>{date}</span>
              </span>
              <span className={`${label} ml-auto shrink-0 whitespace-nowrap rounded border px-2 py-0.5 ${sessionChip[status].className}`}>
                {sessionChip[status].label}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className={`${type.caption} mt-3 text-center text-slate`}>{caption}</figcaption>
    </figure>
  );
}
