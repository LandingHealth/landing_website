import { type } from "@/lib/site";

// The calculator keeps to three text sizes: the yearly total, the row numerals, and the small labels.
export const totalNumber = `${type.h1} tabular-nums`;
// Browsers give a text field at least the font's normal line height, so the numerals beside it use the same.
export const rowNumber = "text-3xl font-semibold leading-[normal] tracking-[-0.02em] tabular-nums";
export const smallLabel = `${type.small} leading-snug text-slate`;
export const operator = "text-3xl leading-[normal] text-mute";

// Inputs, operators and the result sit in fixed columns so the × and = keep their place as the numbers grow.
// Each input fills three grid rows (number, label, slider). On phones the result takes a fourth row.
export const equation =
  "grid grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)] items-start gap-x-3 sm:grid-cols-[minmax(0,12rem)_1.5rem_minmax(0,12rem)_1.5rem_10rem] sm:gap-x-5";
