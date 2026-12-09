type InputSpec = {
  label: string;
  // The visible label under the number. It repeats words from `label`, which stays the accessible name.
  short: string;
  min: number;
  max: number;
  step: number;
  default: number;
  format: (value: number) => string;
};

const count = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export const formatDollars = (value: number) => dollars.format(value);

export const revenueInputs = {
  recoveryPatients: { label: "Patients using Landing in recovery", short: "patients", min: 1, max: 500, step: 1, default: 40, format: count.format },
  monitoringPerPatient: { label: "Reimbursement per patient each month", short: "per patient each month", min: 0, max: 300, step: 1, default: 100, format: formatDollars },
  programPatients: { label: "Patients on your program after discharge", short: "patients", min: 1, max: 500, step: 1, default: 40, format: count.format },
  programFee: { label: "Monthly program fee per patient", short: "fee per patient", min: 25, max: 1000, step: 1, default: 100, format: formatDollars },
  homePatients: { label: "Patients you monitor at home", short: "patients", min: 1, max: 500, step: 1, default: 40, format: count.format },
  rtmPerPatient: { label: "RTM payment per patient each month", short: "per patient each month", min: 0, max: 300, step: 1, default: 100, format: formatDollars },
} as const satisfies Record<string, InputSpec>;

type RtmCode = { code: string; use: string; rate: number };

// Rounded CY 2026 Medicare national averages, non-facility. They vary by locality and payer.
export const rtmCodeGroups = [
  { name: "Setup", note: "Once per episode", codes: [{ code: "98975", use: "Setup and education", rate: 22 }] },
  {
    name: "Device supply",
    note: "Each 30 days, one of the two",
    codes: [
      { code: "98985", use: "2 to 15 days of data", rate: 40 },
      { code: "98977", use: "16 to 30 days of data", rate: 40 },
    ],
  },
  {
    name: "Treatment management",
    note: "PT time each month",
    codes: [
      { code: "98979", use: "10 to 19 minutes", rate: 26 },
      { code: "98980", use: "First 20 minutes", rate: 54 },
      { code: "98981", use: "Each extra 20 minutes", rate: 41 },
    ],
  },
] as const;

const rtmRate = (code: string) => rtmCodeGroups.flatMap((group): ReadonlyArray<RtmCode> => group.codes).find((row) => row.code === code)!.rate;

// A month with 16+ days of data and 20 minutes of PT review: 98977 + 98980.
export const rtmSessionsMonth = rtmRate("98977");
export const rtmReviewMonth = rtmRate("98980");
export const typicalRtmMonth = rtmSessionsMonth + rtmReviewMonth;

// The home hero's yearly figure: a typical RTM month for each patient, for twelve months.
export const rtmYear = (patients: number) => patients * typicalRtmMonth * 12;

export type InputKey = keyof typeof revenueInputs;

export function clampInput(key: InputKey, value: number): number {
  const spec = revenueInputs[key];
  if (!Number.isFinite(value)) return spec.default;
  const stepped = Math.round(value / spec.step) * spec.step;
  return Math.min(spec.max, Math.max(spec.min, stepped));
}

export function parseInput(key: InputKey, raw: string): number {
  const digits = raw.replace(/\D/g, "");
  return clampInput(key, digits === "" ? NaN : Number(digits));
}

export function revenueStreams(inputs: Record<InputKey, number>) {
  const { recoveryPatients, monitoringPerPatient, programPatients, programFee, homePatients, rtmPerPatient } = inputs;
  const recovery = recoveryPatients * monitoringPerPatient;
  const afterDischarge = programPatients * programFee;
  const homeMonitoring = homePatients * rtmPerPatient;
  const total = recovery + afterDischarge + homeMonitoring;
  const perYear = total * 12;
  return {
    recovery,
    afterDischarge,
    homeMonitoring,
    total,
    perYear,
    recoveryFormula: `${count.format(recoveryPatients)} patients × ${formatDollars(monitoringPerPatient)} = ${formatDollars(recovery)}`,
    afterDischargeFormula: `${count.format(programPatients)} patients × ${formatDollars(programFee)} = ${formatDollars(afterDischarge)}`,
    homeMonitoringFormula: `${count.format(homePatients)} patients × ${formatDollars(rtmPerPatient)} = ${formatDollars(homeMonitoring)}`,
    totalFormula: `${formatDollars(recovery)} + ${formatDollars(afterDischarge)} + ${formatDollars(homeMonitoring)} = ${formatDollars(total)}`,
    perYearFormula: `${formatDollars(total)} × 12 months = ${formatDollars(perYear)}`,
  };
}
