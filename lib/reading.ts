// How Landing reads a home video, as /product and home print it. Each figure and sentence was checked against the analysis
// code. Print these and no others: no accuracy, speed, model coverage or hardware claims.

export type Figure = { value: string; unit: string };

// One rep of a donkey kick by a Landing staff member, with the tracked body drawn in. 114 frames at 30 fps, looping.
export const meshLoop = { src: "/workspace/mesh-loop.mp4", poster: "/workspace/mesh-loop-poster.jpg", width: 1920, height: 1080 } as const;

export const bodySurface: Figure = { value: "18,439", unit: "points on the body surface" };
export const bodyMeasures: Figure = { value: "43", unit: "body measures" };

export const readSteps: readonly { title: string; body: string; figure?: Figure }[] = [
  {
    title: "The video is checked first.",
    body: "A malware scan clears the video before any software reads it. A person detector then picks the large, central person who stays in frame, so someone walking past is ignored.",
  },
  {
    title: "The body is tracked in 3D.",
    body: "SAM 3D Body, a body model from Meta, poses the body 10 times a second and fits a full body surface to each pose. The video is analyzed on Landing’s own servers at AWS.",
    figure: bodySurface,
  },
  {
    title: "Movement becomes measurements.",
    body: "Landing reads 28 points on the body in 3D, in metres, and computes body measures such as how far the knee drifts inward.",
    figure: bodyMeasures,
  },
  {
    title: "Reps are counted.",
    body: "A rep runs from leaving the start position to returning to it, and it counts only if the movement goes far enough. A squat needs 30 degrees of knee bend.",
    figure: { value: "30°", unit: "knee bend for a squat rep" },
  },
  {
    title: "A flag marks the moment.",
    body: "When a rep passes its limit, Landing flags it at the peak of the movement, so the PT jumps straight to that second. Each check runs only from a camera angle that can show the mistake.",
  },
  {
    title: "People confirm it.",
    body: "A Landing team member reviews every analyzed video before your PT sees it. Your PT then marks each flag correct or incorrect and can add one the software missed.",
  },
];

export const library: readonly Figure[] = [
  { value: "5,952", unit: "exercises in the library" },
  { value: "18,281", unit: "known movement mistakes" },
  { value: "5,501", unit: "research citations" },
];
