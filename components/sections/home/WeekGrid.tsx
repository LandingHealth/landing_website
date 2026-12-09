import type { CSSProperties } from "react";
import { type } from "@/lib/site";

const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const hoursPerDay = 24;
// From sm the grid is a day to a row, so the two visits sit on Tuesday and Thursday at 10. The phone rows of 12 are not days, so there the visits are the first two cells.
const wideClinic = new Set([1 * hoursPerDay + 10, 3 * hoursPerDay + 10]);
const phoneClinic = new Set([0, 1]);
const clinicHours = wideClinic.size;
const homeHours = dayNames.length * hoursPerDay - clinicHours;

// data-hour says where a cell is a home hour: everywhere, only on phones, or only from sm. The fill wave in globals.css reads it.
const cell = (index: number) => {
  if (wideClinic.has(index)) return { hour: "home-phone", fill: "bg-orange sm:bg-navy" };
  if (phoneClinic.has(index)) return { hour: "home-wide", fill: "bg-navy sm:bg-orange" };
  return { hour: "home", fill: "bg-orange" };
};

const week = dayNames.map((day, dayIndex) => ({
  day,
  hours: Array.from({ length: hoursPerDay }, (_, hour) => {
    const index = dayIndex * hoursPerDay + hour;
    return { index, wave: hour + dayIndex * 3, ...cell(index) };
  }),
}));

// One cell per hour of the week, a labelled day to a row from sm and rows of 12 on phones.
// The legend is the text alternative, so the grid itself is hidden from assistive tech.
export default function WeekGrid() {
  return (
    <figure className="mx-auto mt-10 max-w-5xl lg:mt-12">
      <div aria-hidden data-reveal="week" className="grid grid-cols-12 gap-1 sm:grid-cols-[auto_repeat(24,minmax(0,1fr))] sm:gap-1.5">
        {week.map(({ day, hours }) => [
          <span key={day} className={`${type.caption} hidden items-center pr-2 text-mute sm:flex`}>
            {day}
          </span>,
          ...hours.map(({ index, wave, hour, fill }) => (
            <span
              key={index}
              data-hour={hour}
              style={{ "--hour-i": wave } as CSSProperties}
              className={`aspect-square rounded-[3px] ${fill}`}
            />
          )),
        ])}
      </div>
      <figcaption className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-2 font-medium text-navy">
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-3.5 rounded-[3px] bg-navy" />
          {clinicHours} hours in your clinic
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-3.5 rounded-[3px] bg-orange" />
          {homeHours} hours at home
        </span>
      </figcaption>
    </figure>
  );
}
