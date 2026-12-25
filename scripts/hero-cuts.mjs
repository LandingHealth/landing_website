// Renders the patient app recording cuts. The PT review cuts come from scripts/review-recording/cuts.mjs instead.
import { renderCut } from "./zoom-cuts.mjs";

const upscale = 2;

const recordings = {
  patient: { path: "public/workspace/exercise-recording-app.mp4", width: 1742, height: 994 },
};

// Each view is a crop of the recording, given by its left edge, top edge and width in source pixels.
// Keys are output seconds. A hold freezes the recording at a source second for a number of seconds,
// so a screen the recording passes quickly stays long enough to read; keys count the held time.
const cuts = {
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

const wanted = process.argv.slice(2);
for (const name of wanted.length ? wanted : Object.keys(cuts)) renderCut(cuts[name], { upscale });
