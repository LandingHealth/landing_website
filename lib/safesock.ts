export type Still = { src: string; alt: string; width: number; height: number };

export const safesock = {
  summary:
    "SafeSock is a sensor sleeve we’re designing to sit inside a boot, cast, or brace and show how much weight a patient puts on an injured leg between visits.",
  status: "In development with our engineering partners.",
  purpose: "A sensor sleeve designed to show how much weight a patient puts on an injured leg between visits.",
  hero: {
    src: "/safesock/render-white.jpg",
    alt: "Concept render of the SafeSock sleeve, a white sock-like sleeve with a small pod at the calf.",
    width: 1031,
    height: 1168,
  } satisfies Still,
  problem: "Between visits, nobody measures it. SafeSock is designed to fill that gap with a record of the load from every step.",
  measures: [
    { title: "The load on each step.", body: "How much weight goes through the injured leg every time the patient takes a step." },
    { title: "Pressure under the foot.", body: "How that pressure spreads under the foot through each step." },
    { title: "Day by day.", body: "A record that builds across the weeks of healing, not one reading taken in the clinic." },
  ],
  steps: [{ title: "Set the limit" }, { title: "The patient wears SafeSock" }, { title: "Review it before the visit" }],
} as const;
