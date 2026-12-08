import { execFileSync } from "node:child_process";

const source = "public/workspace/exercise-review-app.mp4";
const sourceWidth = 1482;
const sourceHeight = 994;
const fps = 30;
const upscale = 2;

// Each view is a crop of the recording, given by its left edge, top edge and width in source pixels.
const cuts = {
  phone: {
    output: "public/workspace/exercise-review-app-phone.mp4",
    out: { width: 1080, height: 724 },
    views: {
      full: { x: 0, y: 0, w: sourceWidth },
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
    output: "public/workspace/exercise-review-app-zoom.mp4",
    out: { width: sourceWidth, height: sourceHeight },
    views: {
      full: { x: 0, y: 0, w: sourceWidth },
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
};

const fixed = (value) => value.toFixed(4);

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
  const width = segmentExpression(cut, (view) => view.w * upscale);
  const zoom = `${sourceWidth * upscale}/(${width})`;
  const x = segmentExpression(cut, (view) => view.x * upscale);
  const y = segmentExpression(cut, (view) => view.y * upscale);

  const filter = [
    `scale=${sourceWidth * upscale}:${sourceHeight * upscale}:flags=lanczos`,
    `zoompan=z='${zoom}':x='${x}':y='${y}':d=1:s=${cut.out.width}x${cut.out.height}:fps=${fps}`,
    "format=yuv420p",
  ].join(",");

  execFileSync(
    "ffmpeg",
    ["-v", "error", "-y", "-i", source, "-vf", filter, "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "26", "-profile:v", "high", "-movflags", "+faststart", cut.output],
    { stdio: "inherit" },
  );
  console.log(`wrote ${cut.output}`);
}

const wanted = process.argv.slice(2);
for (const name of wanted.length ? wanted : Object.keys(cuts)) render(cuts[name]);
