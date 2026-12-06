import Icon from "@/components/Icon";

type SessionStatus = "inProgress" | "notStarted" | "complete" | "overdue";

const sessionChip: Record<SessionStatus, { label: string; className: string }> = {
  inProgress: { label: "In progress", className: "border-transparent bg-sky" },
  notStarted: { label: "Not started", className: "border-navy/20" },
  complete: { label: "Complete", className: "border-transparent bg-navy/10" },
  overdue: { label: "Overdue", className: "border-transparent bg-attention/10 text-attention" },
};

const patient = {
  name: "Daniel Ortiz",
  summary: "ACL reconstruction. Recovery started Sep 1, 2026.",
  stats: [
    { label: "Sessions complete", value: "2 of 3" },
    { label: "Videos to review", value: "2" },
    { label: "Next visit", value: "Thu, Nov 5" },
  ],
};

const brief = {
  nextVisit: "Thu, Nov 5, 2026",
  snapshot: [
    "Week 9 after ACL reconstruction.",
    "Completed 2 of 3 home sessions in the last 4 weeks.",
    "Reported knee discomfort, about 3 out of 10, on the last squat set.",
  ],
  proposals: [
    {
      title: "Continue: Step-up",
      dose: "2 sets of 12",
      rationale: "Three on-time submissions with no flags.",
    },
    {
      title: "Consider a regression: Squat",
      dose: "3 sets of 8 to a box",
      rationale: "Two flagged reps and reported discomfort on the last set.",
    },
  ],
  closing: "Every proposal requires PT review. Nothing has been assigned, sent to the patient, or charted.",
};

type Session = { title: string; detail: string; status: SessionStatus };

const sessionGroups: { label: string; sessions: Session[] }[] = [
  {
    label: "Upcoming",
    sessions: [{ title: "Mobility", detail: "Thu, Nov 5 · 3 exercises", status: "notStarted" }],
  },
  {
    label: "Today",
    sessions: [{ title: "Strength", detail: "Mon, Oct 26 · 3 exercises", status: "inProgress" }],
  },
  {
    label: "Past",
    sessions: [
      { title: "Mobility", detail: "Thu, Oct 22 · 3 exercises", status: "complete" },
      { title: "Strength", detail: "Mon, Oct 19 · 2 exercises", status: "overdue" },
    ],
  },
];

const chipBase = "inline-flex items-center rounded border px-1.5 py-px text-[10.5px] font-medium";
const rowCard = "flex items-center gap-3 rounded-md border border-navy/12 px-2.5 py-1.5";
const smallLabel = "text-[10.5px] font-medium";
const heading = "text-[13px] font-semibold";

function Chip({ status }: { status: SessionStatus }) {
  const { label, className } = sessionChip[status];
  return <span className={`${chipBase} ${className}`}>{label}</span>;
}

function PatientHeader() {
  return (
    <div className="border-b border-navy/10 px-4 pb-3 pt-3 sm:px-5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1">
          <Icon name="chevronLeft" className="size-3.5" />
          Patients
        </span>
        <span className="flex items-center gap-2">
          Next
          <kbd className="min-w-[1.75em] rounded-[0.35em] bg-white px-[0.5em] text-center font-sans text-[0.75em] leading-[1.7em] shadow-[inset_0_-1px_0_color-mix(in_oklab,var(--color-navy)_18%,transparent),0_0_0_1px_var(--color-hair)]">
            J
          </kbd>
        </span>
      </div>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-1">
        <div>
          <p className="text-lg font-semibold tracking-[-0.01em] lg:text-xl">{patient.name}</p>
          <p className="mt-0.5">{patient.summary}</p>
        </div>
        <dl className="flex flex-wrap gap-x-4 gap-y-0.5 lg:ml-auto">
          {patient.stats.map(({ label, value }) => (
            <div key={label} className="flex gap-1.5">
              <dt>{label}</dt>
              <dd className="font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function Brief() {
  return (
    <div className="rounded-lg border border-navy/12 p-3">
      <div className="flex items-start justify-between gap-3">
        <p className={heading}>Next appointment brief</p>
        <span className={`${chipBase} shrink-0 border-transparent bg-sky`}>For your review</span>
      </div>
      <p className="mt-1">Next visit · {brief.nextVisit}</p>
      <p className="mt-2.5 font-medium">Patient snapshot</p>
      <ul className="mt-0.5 list-disc pl-4">
        {brief.snapshot.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <div className="mt-2.5 flex items-center justify-between gap-3">
        <p className="font-medium">Exercise proposals for PT review</p>
        <span className={`${chipBase} shrink-0 border-navy/20`}>In development</span>
      </div>
      <div className="mt-1 space-y-1.5">
        {brief.proposals.map(({ title, dose, rationale }) => (
          <div key={title} className="rounded-md border border-navy/10 px-2.5 py-2">
            <p className="font-medium">{title}</p>
            <p className="mt-0.5">
              <span className="font-medium">Dose</span> {dose}
            </p>
            <p>
              <span className="font-medium">Rationale</span> {rationale}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-2.5">{brief.closing}</p>
    </div>
  );
}

function Sessions() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className={heading}>Sessions</p>
        <span className="rounded border border-transparent bg-navy px-2 py-0.5 text-[11px] font-medium text-white">
          New session
        </span>
      </div>
      <p className="mt-1">2 of 3 sessions complete in the last 4 weeks</p>
      {sessionGroups.map(({ label, sessions }) => (
        <div key={label}>
          <p className={`${smallLabel} mt-2`}>{label}</p>
          <div className="mt-1 space-y-1.5">
            {sessions.map(({ title, detail, status }) => (
              <div key={`${title}-${detail}`} className={rowCard}>
                <div className="min-w-0">
                  <p className="font-medium">{title}</p>
                  <p className="truncate">{detail}</p>
                </div>
                <span className="ml-auto shrink-0">
                  <Chip status={status} />
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const caption = "Sample patient and clinic data, shown for illustration.";

const frame = "pointer-events-none relative select-none overflow-hidden rounded-[18px] border border-navy/10 bg-white text-left text-[11.5px] leading-[1.45] shadow-preview max-sm:shadow-none";

export function ProgressPreview() {
  return (
    <figure className="w-full">
      <div aria-hidden="true" className={frame}>
        <PatientHeader />
        <div className="grid items-start gap-4 px-4 py-3.5 sm:grid-cols-2 sm:px-5">
          <Sessions />
          <Brief />
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-slate">{caption}</figcaption>
    </figure>
  );
}
