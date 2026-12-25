// Renders one zoom cut of a recording with ffmpeg. hero-cuts.mjs and review-recording/cuts.mjs hold the cuts.
import { execFileSync } from "node:child_process";

const fps = 30;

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

export function renderCut(cut, { upscale, printCommand = false }) {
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

  const args = ["-v", "error", "-y", "-i", source, "-vf", filter, "-an", "-c:v", "libx264", "-preset", "slow", "-crf", String(cut.crf ?? 26), "-profile:v", "high", "-movflags", "+faststart", cut.output];
  if (printCommand) console.log(["ffmpeg", ...args.map((a) => (/[\s'(),]/.test(a) ? `"${a}"` : a))].join(" "));
  execFileSync("ffmpeg", args, { stdio: "inherit" });
  console.log(`wrote ${cut.output}`);
}
