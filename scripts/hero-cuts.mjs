import { execFileSync } from "node:child_process";

const fps = 30;
const upscale = 2;

const recordings = {
  review: { path: "public/workspace/exercise-review-app.mp4", width: 1482, height: 994 },
  patient: { path: "public/workspace/exercise-recording-app.mp4", width: 1742, height: 994 },
};

// Each view is a crop of the recording, given by its left edge, top edge and width in source pixels.
// Keys are output seconds. A hold freezes the recording at a source second for a number of seconds,
// so a screen the recording passes quickly stays long enough to read; keys count the held time.
const cuts = {
  phone: {
    source: recordings.review,
    output: "public/workspace/exercise-review-app-phone.mp4",
    out: { width: 1080, height: 724 },
    views: {
      full: { x: 0, y: 0, w: recordings.review.width },
      review: { x: 0, y: 118, w: 1110 },
      comment: { x: 902, y: 128, w: 578 },
    },
    keys: [
      [0, "full"],
      [1.2, "full"],
      [2.6, "review"],
      [10.6, "review"],
      [12.2, "comment"],
      [18.8, "comment"],
      [20.3, "full"],
      [20.7, "full"],
    ],
  },
  // The desktop cut follows the PT's attention: the patient, the flag on the timeline, the flagged rep, then the comment.
  desktop: {
    source: recordings.review,
    output: "public/workspace/exercise-review-app-zoom.mp4",
    out: { width: recordings.review.width, height: recordings.review.height },
    views: {
      full: { x: 0, y: 0, w: recordings.review.width },
      patient: { x: 0, y: 118, w: 1000 },
      flag: { x: 0, y: 440, w: 800 },
      rep: { x: 130, y: 172, w: 800 },
      comment: { x: 962, y: 118, w: 520 },
    },
    keys: [
      [0, "full"],
      [0.9, "full"],
      [2.0, "patient"],
      [5.6, "patient"],
      [6.6, "flag"],
      [7.8, "flag"],
      [8.6, "rep"],
      [10.8, "rep"],
      [11.9, "comment"],
      [19.4, "comment"],
      [20.4, "full"],
      [20.7, "full"],
    ],
  },
  // The patient cut follows the patient: the exercise card, the camera setup, the position prompts, the camera view, then the recording control.
  recording: {
    source: recordings.patient,
    output: "public/workspace/exercise-recording-app-zoom.mp4",
    out: { width: recordings.patient.width, height: recordings.patient.height },
    // The camera footage costs more bits than the review screens, so a higher crf keeps the file under 2 MB.
    crf: 30,
    holds: [
      [0, 3],
      [2.6, 1],
    ],
    views: {
      full: { x: 0, y: 0, w: recordings.patient.width },
      card: { x: 471, y: 20, w: 800 },
      setup: { x: 501, y: 70, w: 740 },
      prompt: { x: 150, y: 268, w: 1000 },
      camera: { x: 9, y: 132, w: 1281 },
      control: { x: 1302, y: 362, w: 440 },
    },
    keys: [
      [0, "full"],
      [0.8, "full"],
      [1.9, "card"],
      [4.3, "card"],
      [4.9, "setup"],
      [7.3, "setup"],
      [8.2, "prompt"],
      [19.8, "prompt"],
      [20.7, "camera"],
      [25.6, "camera"],
      [26.6, "control"],
      [30.0, "control"],
      [30.9, "full"],
      [31.0, "full"],
    ],
  },
  recordingPhone: {
    source: recordings.patient,
    output: "public/workspace/exercise-recording-app-phone.mp4",
    out: { width: 1080, height: 616 },
    holds: [
      [0, 3],
      [2.6, 1],
    ],
    views: {
      full: { x: 0, y: 0, w: recordings.patient.width },
      card: { x: 521, y: 72, w: 700 },
      camera: { x: 9, y: 132, w: 1281 },
      control: { x: 1302, y: 362, w: 440 },
    },
    keys: [
      [0, "full"],
      [0.8, "full"],
      [1.9, "card"],
      [7.3, "card"],
      [8.4, "camera"],
      [25.6, "camera"],
      [26.6, "control"],
      [30.0, "control"],
      [30.9, "full"],
      [31.0, "full"],
    ],
  },
};

const fixed = (value) => value.toFixed(4);

function holdFilters(holds) {
  // Each loop filter sees the frames the earlier holds already added.
  let added = 0;
  return holds.map(([at, seconds]) => {
    const frames = Math.round(seconds * fps);
    const filter = `loop=loop=${frames}:size=1:start=${Math.round(at * fps) + added}`;
    added += frames;
    return filter;
  });
}

function segmentExpression({ views, keys }, pick) {
  // zoompan evaluates `in` as the input frame number.
  let expression = fixed(pick(views[keys.at(-1)[1]]));
  for (let index = keys.length - 2; index >= 0; index--) {
    const [t0, from] = keys[index];
    const [t1, to] = keys[index + 1];
    const f0 = t0 * fps;
    const f1 = t1 * fps;
    const a = pick(views[from]);
    const b = pick(views[to]);
    const eased = `(1-cos(PI*(in-${f0})/${f1 - f0}))/2`;
    const value = a === b ? fixed(a) : `(${fixed(a)}+(${fixed(b - a)})*${eased})`;
    expression = `if(lt(in,${f1}),${value},${expression})`;
  }
  return expression;
}

function render(cut) {
  const { path: source, width: sourceWidth, height: sourceHeight } = cut.source;
  const width = segmentExpression(cut, (view) => view.w * upscale);
  const zoom = `${sourceWidth * upscale}/(${width})`;
  const x = segmentExpression(cut, (view) => view.x * upscale);
  const y = segmentExpression(cut, (view) => view.y * upscale);

  const filter = [
    ...holdFilters(cut.holds ?? []),
    `scale=${sourceWidth * upscale}:${sourceHeight * upscale}:flags=lanczos`,
    `zoompan=z='${zoom}':x='${x}':y='${y}':d=1:s=${cut.out.width}x${cut.out.height}:fps=${fps}`,
    "format=yuv420p",
  ].join(",");

  execFileSync(
    "ffmpeg",
    ["-v", "error", "-y", "-i", source, "-vf", filter, "-an", "-c:v", "libx264", "-preset", "slow", "-crf", String(cut.crf ?? 26), "-profile:v", "high", "-movflags", "+faststart", cut.output],
    { stdio: "inherit" },
  );
  console.log(`wrote ${cut.output}`);
}

const wanted = process.argv.slice(2);
for (const name of wanted.length ? wanted : Object.keys(cuts)) render(cuts[name]);
