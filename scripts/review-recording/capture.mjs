// Frame-by-frame recording of the PT review screen on the fake PT app.
// Needs to run: the PT app serving its fake-data stub, at PT_APP_URL; the staff test clip
// landing_backend/assets/demo-media/videos/curtsy_lunge-fault.mp4, at REVIEW_CLIP; ffmpeg; and Playwright's
// Chromium (pnpm exec playwright install chromium). A master takes about 13 minutes. cuts.mjs makes the site cuts from it.
// The review data and the video are swapped in the browser (review-swap.mjs and the media route).
//   node capture.mjs measure                 print element boxes in crop coordinates
//   node capture.mjs frames 0,66,203 DIR     run the whole timeline, save only these frames as PNG into DIR
//   node capture.mjs master OUT.mp4          run the whole timeline and pipe every frame into ffmpeg
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { swapPayload } from "./review-swap.mjs";

for (const name of ["PT_APP_URL", "REVIEW_CLIP"]) {
  if (!process.env[name]) throw new Error(`${name} is not set; see the header of this file`);
}
const BASE = process.env.PT_APP_URL;
const RID = "33333333-3333-4333-8333-333333333331";
const CLIP = readFileSync(process.env.REVIEW_CLIP);
// A 1626 px wide window puts the review at the old clip's column widths (video 932, panel 466).
// The crop drops the left nav and the empty gutter, so the frame is 1482x994 CSS px like the old clip.
const VIEW = { width: 1626, height: 994 };
const CROP = { x: 134, y: 0, width: 1482, height: 994 };
const DPR = Number(process.env.DPR ?? 3);
const FPS = 30;
const FRAMES = 620;
const TEXT = "Your left knee drifts in as you step back. Keep it lined up over your toes, and slow the lowering down.";

// Timeline, in output seconds, read off the old clip.
const T = {
  toPlay: [1.1, 1.87],
  play: { down: 64, up: 66 }, // frames
  playStart: 2.2,
  toFlag: [5.5, 6.2],
  flag: { down: 201, up: 203 },
  flagStart: 203 / 30,
  flagAt: 11.7,
  toPause: [9.8, 10.47],
  pause: { down: 323, up: 325 },
  toComment: [11.0, 12.1],
  comment: { down: 371, up: 373 },
  typeFrom: 12.75,
  typeTo: 17.1,
  toEnd: [17.8, 18.6],
};

const ease = (u) => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, u)))) / 2;
const lerp = (a, b, u) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u });

function cursorAt(t, P) {
  const legs = [
    [T.toPlay, P.idle, P.play],
    [T.toFlag, P.play, P.flag],
    [T.toPause, P.flag, P.play],
    [T.toComment, P.play, P.comment],
    [T.toEnd, P.comment, P.end],
  ];
  let at = P.idle;
  for (const [[t0, t1], a, b] of legs) {
    if (t < t0) return at;
    at = t >= t1 ? b : lerp(a, b, ease((t - t0) / (t1 - t0)));
  }
  return at;
}

function videoTimeAt(i) {
  const t = i / FPS;
  if (i < T.play.up) return 0;
  if (i < T.flag.up) return t - T.playStart;
  const pauseT = T.pause.up / FPS;
  return T.flagAt + Math.max(0, Math.min(t, pauseT) - T.flagStart);
}

function typedAt(t) {
  if (t < T.typeFrom) return 0;
  return Math.min(TEXT.length, 1 + Math.floor(((t - T.typeFrom) / (T.typeTo - T.typeFrom)) * (TEXT.length - 1)));
}

const CURSOR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="18" viewBox="0 0 12 18"><path d="M1 1 L1 15.2 L4.4 12 L6.6 16.9 L8.6 16 L6.5 11.2 L11 11.2 Z" fill="#000" stroke="#fff" stroke-width="1.1" stroke-linejoin="round"/></svg>`;

async function open(dpr) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: VIEW, deviceScaleFactor: dpr });
  const page = await ctx.newPage();
  const problems = [];
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") problems.push(`console.error: ${m.text().slice(0, 300)}`);
  });
  await page.goto(`${BASE}/__as/pt`, { waitUntil: "networkidle" });
  await page.goto(`${BASE}/reviews`, { waitUntil: "networkidle" });
  await page.route("**/__verify/media/squat.mp4", async (route) => {
    const range = route.request().headers()["range"];
    const total = CLIP.length;
    const head = { "content-type": "video/mp4", "accept-ranges": "bytes" };
    if (!range) return route.fulfill({ status: 200, headers: { ...head, "content-length": String(total) }, body: CLIP });
    const [, s, e] = /bytes=(\d*)-(\d*)/.exec(range);
    const start = s === "" ? total - Number(e) : Number(s);
    const end = s !== "" && e !== "" ? Math.min(Number(e), total - 1) : total - 1;
    return route.fulfill({
      status: 206,
      headers: { ...head, "content-range": `bytes ${start}-${end}/${total}`, "content-length": String(end - start + 1) },
      body: CLIP.subarray(start, end + 1),
    });
  });
  const swaps = [];
  await page.route(
    (url) => url.pathname.startsWith(`/reviews/${RID}`),
    async (route) => {
      const resp = await route.fetch();
      if (!(resp.headers()["content-type"] ?? "").includes("x-component")) return route.fulfill({ response: resp });
      const { text, touched } = swapPayload(await resp.text());
      swaps.push(`${route.request().method()} ${touched.join(",") || "none"}`);
      return route.fulfill({ response: resp, body: text });
    },
  );
  // Client-side navigation, so only the RSC fetch carries review data and nothing has to hydrate over stub HTML.
  await page.evaluate((rid) => window.next.router.push(`/reviews/${rid}`), RID);
  await page.waitForFunction(() => {
    const v = document.querySelector("video");
    return v && v.readyState >= 4 && Math.abs(v.duration - 35.1) < 0.05;
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1500);
  return { browser, page, problems, swaps };
}

async function measure(page) {
  return page.evaluate((crop) => {
    const box = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.x - crop.x, y: r.y - crop.y, w: r.width, h: r.height };
    };
    const marker = [...document.querySelectorAll('button[data-tour-pick="marker"]')];
    return {
      video: box(document.querySelector("video")),
      play: box(document.querySelector('button[aria-label="Play"]')),
      marker: marker.map(box),
      textarea: box(document.querySelector("textarea")),
      title: box(document.querySelector("h1")),
      steps: [...document.querySelectorAll("button,span")].filter((e) => e.textContent.trim() === "1 of 1").map(box),
      send: box([...document.querySelectorAll("button")].find((b) => b.textContent.trim() === "Review and send")),
      note: box([...document.querySelectorAll("button")].find((b) => b.textContent.trim() === "Note")),
      scrollW: document.documentElement.scrollWidth,
      scrollH: document.documentElement.scrollHeight,
    };
  }, CROP);
}

function pointsFrom(m) {
  const c = (b) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });
  return {
    idle: { x: m.video.x + 0.745 * m.video.w, y: m.video.y + 0.705 * m.video.h },
    play: c(m.play),
    flag: c(m.marker[0]),
    comment: { x: m.textarea.x + 0.5 * m.textarea.w, y: m.textarea.y + 0.54 * m.textarea.h },
    end: { x: m.video.x + m.video.w + 24, y: m.video.y + 0.767 * m.video.h },
  };
}

async function installCursorAndClock(page) {
  await page.evaluate((svg) => {
    const el = document.createElement("div");
    el.id = "__rr_cursor";
    el.innerHTML = svg;
    Object.assign(el.style, { position: "fixed", left: "0px", top: "0px", width: "12px", height: "18px", pointerEvents: "none", zIndex: "2147483647", transform: "translate(-1px,-1px)" });
    document.documentElement.appendChild(el);
    // Frozen clock: the element keeps playing state but never advances; the capture sets currentTime per frame.
    // The app reads playbackRate to light the speed button, so the instance getter still reports 1x.
    const v = document.querySelector("video");
    const proto = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "playbackRate");
    Object.defineProperty(v, "playbackRate", { configurable: true, get: () => 1, set: () => {} });
    proto.set.call(v, 0);
  }, CURSOR_SVG);
}

async function setFrameState(page, { cursor, time }) {
  await page.evaluate(
    async ({ cursor, time, crop }) => {
      const el = document.getElementById("__rr_cursor");
      el.style.left = `${cursor.x + crop.x}px`;
      el.style.top = `${cursor.y + crop.y}px`;
      const v = document.querySelector("video");
      if (time !== null && Math.abs(v.currentTime - time) > 0.0005) {
        const seeked = new Promise((res) => v.addEventListener("seeked", res, { once: true }));
        v.currentTime = time;
        await seeked;
        await Promise.race([new Promise((res) => v.requestVideoFrameCallback(res)), new Promise((res) => setTimeout(res, 250))]);
        // Each seek fires "waiting", which flashes Chrome's native controls for a few hundred ms. 800 ms lets them fade out fully.
        await new Promise((res) => setTimeout(res, 800));
      }
      await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    },
    { cursor, time, crop: CROP },
  );
}

async function run(mode, arg, dir) {
  const started = Date.now();
  const { browser, page, problems, swaps } = await open(mode === "measure" ? 1 : DPR);
  const m = await measure(page);
  if (mode === "measure") {
    console.log(JSON.stringify({ measure: m, points: pointsFrom(m), swaps, problems }, null, 1));
    await browser.close();
    return;
  }
  const P = pointsFrom(m);
  await installCursorAndClock(page);
  const want = mode === "frames" ? new Set(arg.split(",").map(Number)) : null;
  let ff = null;
  if (mode === "master") {
    ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "12", "-pix_fmt", "yuv420p", "-profile:v", "high", "-movflags", "+faststart", arg], { stdio: ["pipe", "inherit", "inherit"] });
  }
  const mouseAt = (p) => page.mouse.move(p.x + CROP.x, p.y + CROP.y);
  const log = [];
  let typed = 0;
  let lastKeyT = null;
  for (let i = 0; i < FRAMES; i++) {
    const t = i / FPS;
    const cursor = cursorAt(t, P);
    await mouseAt(cursor);
    for (const click of [T.play, T.flag, T.pause, T.comment]) {
      if (i === click.down) await page.mouse.down();
      if (i === click.up) await page.mouse.up();
    }
    if (i === T.play.up || i === T.flag.up) await page.waitForTimeout(4000); // native controls fade out while playing; the long seek shows them again
    if (i === T.pause.up) await page.waitForTimeout(1500); // native controls fade back in when paused
    const want_typed = typedAt(t);
    if (want_typed > typed) {
      await page.keyboard.type(TEXT.slice(typed, want_typed));
      typed = want_typed;
      lastKeyT = t;
    }
    // Caret: solid from the focus click through typing, then a 0.5 s on, 0.5 s off blink after the last key.
    let caret = "hide";
    if (i >= T.comment.down) {
      const since = typed === TEXT.length && lastKeyT !== null ? t - lastKeyT : 0;
      const on = Math.floor(since / 0.5) % 2 === 0;
      if (on) {
        if (lastKeyT !== t) await page.keyboard.press("End");
        caret = "initial";
      }
    }
    await setFrameState(page, { cursor, time: i < T.play.up ? null : videoTimeAt(i) + 0.001 });
    if (want && !want.has(i)) continue;
    const png = await page.screenshot({ clip: CROP, caret, type: "png" });
    if (ff) {
      if (!ff.stdin.write(png)) await new Promise((res) => ff.stdin.once("drain", res));
    } else writeFileSync(`${dir}/f${String(i).padStart(3, "0")}.png`, png);
    if (i % 60 === 0) {
      const state = await page.evaluate(() => {
        const v = document.querySelector("video");
        return { ct: v.currentTime.toFixed(3), paused: v.paused, clock: document.body.innerText.match(/\d:\d\d\.\d \/ 0:35\.1/)?.[0] ?? null };
      });
      log.push(`frame ${i} t=${t.toFixed(3)} ${JSON.stringify(state)} ${((Date.now() - started) / 1000).toFixed(1)}s`);
      console.log(log.at(-1));
    }
  }
  if (ff) {
    ff.stdin.end();
    await new Promise((res, rej) => ff.on("close", (code) => (code === 0 ? res() : rej(new Error(`ffmpeg exited ${code}`)))));
  }
  const text = await page.evaluate(() => document.body.innerText);
  console.log(JSON.stringify({ points: P, swaps, problems, textareaValue: await page.inputValue("textarea"), leftovers: ["Alex", "Carter", "Squat", "squat", "@"].filter((w) => text.includes(w)) }));
  console.log(`elapsed ${((Date.now() - started) / 1000).toFixed(1)} s`);
  await browser.close();
}

const [mode = "measure", arg, dir] = process.argv.slice(2);
await run(mode, arg, dir);
