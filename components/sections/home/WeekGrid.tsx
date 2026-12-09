import type { CSSProperties } from "react";

const days = 7;
const hoursPerDay = 24;
// One visit on day two and one on day four, both mid-morning.
const clinicHours = new Set([1 * hoursPerDay + 10, 3 * hoursPerDay + 10]);
const homeHours = days * hoursPerDay - clinicHours.size;

const week = Array.from({ length: days * hoursPerDay }, (_, index) => ({
  index,
  clinic: clinicHours.has(index),
  wave: (index % hoursPerDay) + Math.floor(index / hoursPerDay) * 3,
}));

// One cell per hour of the week, a day to a row on desktop and to two rows on phones.
// The legend is the text alternative, so the grid itself is hidden from assistive tech.
export default function WeekGrid() {
  return (
    <figure className="mx-auto mt-10 max-w-5xl lg:mt-12">
      <div aria-hidden data-reveal="week" className="grid grid-cols-12 gap-1 sm:grid-cols-24 sm:gap-1.5">
        {week.map(({ index, clinic, wave }) =>
          clinic ? (
            <span key={index} className="aspect-square rounded-[3px] bg-navy" />
          ) : (
            <span
              key={index}
              data-hour="home"
              style={{ "--hour-i": wave } as CSSProperties}
              className="aspect-square rounded-[3px] bg-orange"
            />
          ),
        )}
      </div>
      <figcaption className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-2 font-medium text-navy">
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-3.5 rounded-[3px] bg-navy" />
          {clinicHours.size} hours in your clinic
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-3.5 rounded-[3px] bg-orange" />
          {homeHours} hours at home
        </span>
      </figcaption>
    </figure>
  );
}
