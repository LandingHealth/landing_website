// The review cuts on the site, made from a DPR 3 master that capture.mjs records.
// Needs to run: ffmpeg, and the master at REVIEW_MASTER. The master needs the fake-data PT app and the staff
// test clip (see capture.mjs). It is 15 MB, so it is not in the repo. The cuts go to public/workspace,
// or to REVIEW_CUTS_OUT when it is set.
// Views stay in the old 1482x994 CSS pixel space; `upscale = 3` maps them onto the 4446x2982 master,
// so the scale step before zoompan is a no-op and every crop reads the captured pixels directly.
// Keys match the earlier 1x cuts. Views changed where the current app layout moved things vertically; each `old` comment gives the earlier view.
//   node cuts.mjs [desktop] [phone]
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

if (!process.env.REVIEW_MASTER) throw new Error("REVIEW_MASTER is not set; see the header of this file");
const DIR = process.env.REVIEW_CUTS_OUT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../public/workspace");
const fps = 30;
const upscale = 3;

const recordings = {
  review: { path: process.env.REVIEW_MASTER, width: 1482, height: 994 },
};

const cuts = {
  phone: {
    source: recordings.review,
    output: `${DIR}/exercise-review-app-phone.mp4`,
    out: { width: 1080, height: 724 },
    crf: Number(process.env.PHONE_CRF ?? 23),
    views: {
      full: { x: 0, y: 0, w: recordings.review.width },
      // old { x: 0, y: 118, w: 1110 }
      review: { x: 0, y: 129, w: 1090 },
      // old { x: 902, y: 128, w: 578 }
      comment: { x: 862, y: 141, w: 620 },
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
  desktop: {
    source: recordings.review,
    output: `${DIR}/exercise-review-app-zoom.mp4`,
    out: { width: 2236, height: 1500 },
    // crf 21 made 6.2 MB; 26 is the lowest that fits under 4 MB, and text and footage still read the same at 1:1.
    crf: Number(process.env.ZOOM_CRF ?? 26),
    views: {
      full: { x: 0, y: 0, w: recordings.review.width },
      // old { x: 0, y: 118, w: 1000 }
      patient: { x: 10, y: 126.5, w: 972 },
      // old { x: 0, y: 440, w: 800 }
      flag: { x: 0, y: 433, w: 800 },
      // old { x: 130, y: 172, w: 800 }
      rep: { x: 130, y: 168.6, w: 800 },
      // old { x: 962, y: 118, w: 520 }
      comment: { x: 962, y: 139, w: 520 },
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
  const { path: source, width: sourceWidth, height: sourceHeight } = cut.source;
  const width = segmentExpression(cut, (view) => view.w * upscale);
  const zoom = `${sourceWidth * upscale}/(${width})`;
  const x = segmentExpression(cut, (view) => view.x * upscale);
  const y = segmentExpression(cut, (view) => view.y * upscale);

  const filter = [
    `scale=${sourceWidth * upscale}:${sourceHeight * upscale}:flags=lanczos`,
    `zoompan=z='${zoom}':x='${x}':y='${y}':d=1:s=${cut.out.width}x${cut.out.height}:fps=${fps}`,
    "format=yuv420p",
  ].join(",");

  const args = ["-v", "error", "-y", "-i", source, "-vf", filter, "-an", "-c:v", "libx264", "-preset", "slow", "-crf", String(cut.crf), "-profile:v", "high", "-movflags", "+faststart", cut.output];
  console.log(["ffmpeg", ...args.map((a) => (/[\s'(),]/.test(a) ? `"${a}"` : a))].join(" "));
  execFileSync("ffmpeg", args, { stdio: "inherit" });
  console.log(`wrote ${cut.output}`);
}

const wanted = process.argv.slice(2);
for (const name of wanted.length ? wanted : Object.keys(cuts)) render(cuts[name]);
