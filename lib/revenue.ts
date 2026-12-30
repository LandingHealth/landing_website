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
  programPatients: { label: "Patients on your program after discharge", short: "patients", min: 1, max: 500, step: 1, default: 40, format: count.format },
  programFee: { label: "Monthly program fee per patient", short: "fee per patient each month", min: 25, max: 1000, step: 1, default: 100, format: formatDollars },
} as const satisfies Record<string, InputSpec>;

export type InputKey = keyof typeof revenueInputs;

export function clampInput(key: InputKey, value: number): number {
  const spec = revenueInputs[key];
  if (!Number.isFinite(value)) return spec.default;
  const stepped = Math.round(value / spec.step) * spec.step;
  return Math.min(spec.max, Math.max(spec.min, stepped));
}

export function programRevenue({ programPatients, programFee }: Record<InputKey, number>) {
  const perMonth = programPatients * programFee;
  return { perMonth, perYear: perMonth * 12 };
}
