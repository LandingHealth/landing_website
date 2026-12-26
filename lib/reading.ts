// What Landing measures in a home video, as /product and home print it. Each figure was checked against the analysis code.
// Print these and no others: no accuracy, speed, model, vendor or hardware claims.

export type Figure = { value: string; unit: string };

// One rep of a donkey kick by a Landing staff member, with the tracked body drawn in. 114 frames at 30 fps, looping.
export const meshLoop = { src: "/workspace/mesh-loop.mp4", poster: "/workspace/mesh-loop-poster.webp", width: 1920, height: 1080 } as const;

export const bodySurface: Figure = { value: "18,439", unit: "points on the body surface" };
export const bodyMeasures: Figure = { value: "43", unit: "body measures" };

// The two figures under the 18,439 figure on /product: the measures, then the exercise library.
// The clip beside them already draws two measures on the body, so the label gives no example.
export const measuredFigures: readonly Figure[] = [bodyMeasures, { value: "5,952", unit: "exercises in Landing’s library" }];
