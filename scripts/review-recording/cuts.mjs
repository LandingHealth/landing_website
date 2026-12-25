// The review cuts on the site, made from a DPR 3 master that capture.mjs records.
// Needs to run: ffmpeg, and the master at REVIEW_MASTER. The master needs the fake-data PT app and the staff
// test clip (see capture.mjs). It is 15 MB, so it is not in the repo. The cuts go to public/workspace,
// or to REVIEW_CUTS_OUT when it is set.
// Views stay in the old 1482x994 CSS pixel space; `upscale = 3` maps them onto the 4446x2982 master,
// so the scale step before zoompan is a no-op and every crop reads the captured pixels directly.
// Keys match the earlier 1x cuts. Views changed where the current app layout moved things vertically.
//   node cuts.mjs [desktop] [phone]
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderCut } from "../zoom-cuts.mjs";

if (!process.env.REVIEW_MASTER) throw new Error("REVIEW_MASTER is not set; see the header of this file");
const DIR = process.env.REVIEW_CUTS_OUT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../public/workspace");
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
      review: { x: 0, y: 129, w: 1090 },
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
      patient: { x: 10, y: 126.5, w: 972 },
      flag: { x: 0, y: 433, w: 800 },
      rep: { x: 130, y: 168.6, w: 800 },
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

const wanted = process.argv.slice(2);
for (const name of wanted.length ? wanted : Object.keys(cuts)) renderCut(cuts[name], { upscale, printCommand: true });
