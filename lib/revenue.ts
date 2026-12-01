type InputSpec = {
  label: string;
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
  recoveryPatients: { label: "Patients using Landing in recovery", min: 1, max: 500, step: 1, default: 40, format: count.format },
  monitoringPerPatient: { label: "Your estimate of monitoring reimbursement per patient each month", min: 0, max: 300, step: 1, default: 100, format: formatDollars },
  programPatients: { label: "Patients on your program after discharge", min: 1, max: 500, step: 1, default: 40, format: count.format },
  programFee: { label: "Monthly program fee per patient", min: 25, max: 1000, step: 1, default: 100, format: formatDollars },
  homePatients: { label: "Patients you monitor at home", min: 1, max: 500, step: 1, default: 40, format: count.format },
  rtmPerPatient: { label: "RTM revenue per patient each month", min: 0, max: 300, step: 1, default: 100, format: formatDollars },
} as const satisfies Record<string, InputSpec>;

export const rtmCodes = [
  { code: "98975", use: "Setup and patient education, once per episode" },
  { code: "98985", use: "Device supply, 2 to 15 days in 30" },
  { code: "98977", use: "Device supply, 16 to 30 days in 30" },
  { code: "98979", use: "Treatment management, first 10 to 19 minutes in a month" },
  { code: "98980", use: "Treatment management, first 20 minutes in a month" },
  { code: "98981", use: "Treatment management, each additional 20 minutes" },
] as const;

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
