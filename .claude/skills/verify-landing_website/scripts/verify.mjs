#!/usr/bin/env node
import { spawn, spawnSync, execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../..");
const worktreeName = path.basename(root);
const isWindows = process.platform === "win32";
// Windows installs pnpm as a .cmd file, which only cmd.exe can run.
const pnpm = (...args) => (isWindows ? ["cmd.exe", ["/d", "/s", "/c", "pnpm", ...args]] : ["pnpm", args]);

const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

const CHECKS = {
  status: (p) => (p.status >= 400 || p.status === 0 ? [`HTTP ${p.status}`] : []),
  console: (p) => p.console,
  pageErrors: (p) => p.pageErrors,
  requests: (p) => p.requests,
  images: (p) => p.images,
  overflow: (p) => (p.overflow ? [`scrollWidth ${p.overflow.scrollWidth} > clientWidth ${p.overflow.clientWidth}; widest: ${p.overflow.offenders.join(", ")}`] : []),
  unrevealed: (p) => p.unrevealed,
  retiredColors: (p) => p.retiredColors,
  payerClaims: (p) => p.payerClaims,
};

// The headers next.config.mjs puts on a production answer. Change both together.
const SECURITY_HEADERS = {
  "content-security-policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
  "strict-transport-security": "max-age=63072000",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
};

// The closing sheet renders last in <main> on the pages that sell, and nowhere else. It ends on the footer with no space between.
const CLOSING_ROUTES = ["/", "/product", "/getting-started"];
const NO_CLOSING_ROUTES = ["/support", "/careers"];

const NAVIGATION = [
  ["Product", "/product"],
  ["Getting Started", "/getting-started"],
  ["Security", "/security"],
];

// The h2 of each home section in page order. Change them with app/page.tsx.
const HOME_SECTIONS = ["What patients do in Landing", "What PTs do in Landing", "Setting up your clinic", "Awarded by"];
// The lead under the home h1.
const HERO_LEAD = "The PT builds the home exercise plan. The patient films the exercises on a phone and sends the video. The PT watches it and writes back.";

// The temporary redirects in next.config.mjs, from a removed page to the page that replaced it. Change both together.
const REDIRECTS = [
  ["/safesock", "/"],
  ["/company", "/"],
  ["/revenue", "/getting-started"],
  ["/resources", "/product"],
  ["/resources/clinic-planning", "/getting-started"],
  ["/resources/recovery-world-model", "/product"],
];

// Made-up answers for the /careers form, keyed by field name.
const APPLICATION = {
  name: "Test Applicant",
  email: "applicant@example.com",
  interest: "Made-up answer from the verify script.",
  availability: "10 hours a week.",
};
// The form's messages in lib/application.ts. Change both together.
const RESUME_TOO_BIG = "Please keep your resume under 4 MB.";
const SEND_FAILED = "We couldn’t send your application. Please try again.";

function parseArgs(argv) {
  const args = { build: true, doctor: false, routes: null, out: null, port: null, concurrency: 4 };
  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i];
    if (flag === "--no-build") args.build = false;
    else if (flag === "--doctor") args.doctor = true;
    else if (flag === "--routes") args.routes = argv[++i].split(",").map((r) => r.trim()).filter(Boolean);
    else if (flag === "--out") args.out = path.resolve(argv[++i]);
    else if (flag === "--port") args.port = Number(argv[++i]);
    else if (flag === "--concurrency") args.concurrency = Number(argv[++i]);
    else if (flag === "--help" || flag === "-h") {
      console.log("usage: node verify.mjs [--no-build] [--routes /a,/b] [--out DIR] [--port N] [--concurrency N] [--doctor]");
      process.exit(0);
    } else throw new Error(`unknown flag ${flag}`);
  }
  const bad = (args.routes ?? []).filter((route) => !route.startsWith("/"));
  if (bad.length) {
    throw new Error(`routes must start with "/": ${bad.join(", ")}. Git Bash rewrites leading-slash args into Windows paths; rerun with MSYS_NO_PATHCONV=1.`);
  }
  return args;
}

function derivePort() {
  const digest = createHash("sha1").update(root.toLowerCase().replaceAll("\\", "/")).digest();
  return 3100 + (digest.readUInt16BE(0) % 1800);
}

function discoverRoutes() {
  const routes = [];
  const skipped = [];
  const walk = (dir, segments) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        const name = entry.name;
        if (name.startsWith("_") || name.startsWith("@")) continue;
        walk(path.join(dir, name), /^\(.*\)$/.test(name) ? segments : [...segments, name]);
      } else if (/^page\.(tsx|ts|jsx|js|mdx)$/.test(entry.name)) {
        const route = "/" + segments.join("/");
        (segments.some((s) => s.startsWith("[")) ? skipped : routes).push(route);
      }
    }
  };
  walk(path.join(root, "app"), []);
  return { routes: routes.sort(), skipped: skipped.sort() };
}

function portInUse(port) {
  return new Promise((resolve) => {
    const socket = net.connect({ port, host: "127.0.0.1" });
    socket.once("connect", () => (socket.destroy(), resolve(true)));
    socket.once("error", () => resolve(false));
  });
}

function git(...args) {
  try {
    return execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
  } catch {
    return null;
  }
}

// Stands in for the application sheet, so no run can reach the real one.
async function startSheet() {
  const sheet = { accept: true, received: [] };
  const server = http.createServer(async (request, response) => {
    let body = "";
    for await (const chunk of request.setEncoding("utf8")) body += chunk;
    sheet.received.push(JSON.parse(body));
    response.setHeader("Content-Type", "application/json");
    response.end(JSON.stringify({ ok: sheet.accept }));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  sheet.url = `http://127.0.0.1:${server.address().port}`;
  sheet.stop = () => (server.close(), server.closeAllConnections());
  return sheet;
}

function startServer(port, logFile, sheetUrl) {
  const log = fs.openSync(logFile, "a");
  return spawn(...pnpm("start", "-H", "127.0.0.1", "-p", String(port)), {
    cwd: root,
    detached: !isWindows,
    stdio: ["ignore", log, log],
    env: { ...process.env, PORT: String(port), APPLICATION_SHEET_URL: sheetUrl },
  });
}

function stopServer(child) {
  if (!child || child.exitCode !== null) return;
  if (isWindows) spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  else {
    try {
      process.kill(-child.pid, "SIGTERM");
    } catch {}
  }
}

async function waitForReady(baseUrl, child, timeoutMs = 90_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error(`pnpm start exited with code ${child.exitCode}`);
    try {
      const response = await fetch(baseUrl + "/", { redirect: "manual" });
      if (response.status < 500) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`server not ready at ${baseUrl} after ${timeoutMs}ms`);
}

function slugFor(route) {
  const [pathname, query] = route.split("?");
  const slug = pathname === "/" ? "home" : pathname.slice(1).replaceAll("/", "_");
  return query ? `${slug}_${query.replace(/[^a-z0-9]+/gi, "-")}` : slug;
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const pause = (ms) => new Promise((r) => setTimeout(r, ms));
    for (let y = 0; y < document.documentElement.scrollHeight; y += Math.floor(window.innerHeight * 0.6)) {
      window.scrollTo({ top: y, behavior: "instant" });
      await pause(120);
    }
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
    await pause(400);
  });
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
  await page
    .waitForFunction(() => [...document.images].every((img) => img.complete), null, { timeout: 10_000 })
    .catch(() => {});
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  // Reveal transitions stagger by --reveal-i * 100ms, so let the longest one settle before capturing.
  await page.waitForTimeout(1500);
}

async function inspect(page) {
  return page.evaluate(() => {
    const describe = (el) => {
      const id = el.id ? `#${el.id}` : "";
      const cls = typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/).slice(0, 3).join(".") : "";
      return `${el.tagName.toLowerCase()}${id}${cls}`;
    };
    const docEl = document.documentElement;
    let overflow = null;
    if (docEl.scrollWidth > docEl.clientWidth) {
      const offenders = [...document.body.querySelectorAll("*")]
        .map((el) => ({ el, right: el.getBoundingClientRect().right }))
        .filter(({ right }) => right > docEl.clientWidth + 1)
        .sort((a, b) => b.right - a.right)
        .slice(0, 5)
        .map(({ el, right }) => `${describe(el)} (right ${Math.round(right)})`);
      overflow = { scrollWidth: docEl.scrollWidth, clientWidth: docEl.clientWidth, offenders };
    }
    const images = [...document.images]
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => `broken image ${img.currentSrc || img.src || "(no src)"}`);
    const unrevealed =
      docEl.dataset.motion === "ready"
        ? [...document.querySelectorAll("[data-reveal]:not([data-revealed])")].map(
            (el) => `still hidden after full scroll: ${describe(el)} "${(el.textContent || "").trim().slice(0, 60)}"`,
          )
        : [];
    const links = [...document.querySelectorAll("a[href]")].map((a) => a.href);
    // Colors from earlier palettes. A leftover shows as a theme variable, a utility class, or a computed color. It
    // reads styles, not pixels, so it does not see the colors inside recordings.
    const retired = {
      sun: "255, 197, 61",
      peach: "255, 233, 220",
      navy: "12, 14, 50",
      sky: "220, 235, 244",
      "sky-soft": "238, 245, 249",
      "sky-hover": null,
      orange: "234, 101, 43",
      "orange-hover": "240, 122, 69",
      attention: "164, 71, 30",
      blue: "47, 128, 237",
    };
    const colorProps = ["color", "backgroundColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor", "outlineColor", "fill", "stroke", "textDecorationColor", "boxShadow"];
    const retiredColors = [];
    const rootStyle = getComputedStyle(docEl);
    for (const name of Object.keys(retired)) {
      if (rootStyle.getPropertyValue(`--color-${name}`).trim()) retiredColors.push(`--color-${name} is still defined`);
    }
    for (const el of document.body.querySelectorAll("*")) {
      const style = getComputedStyle(el);
      const classes = typeof el.className === "string" ? el.className : (el.getAttribute("class") ?? "");
      for (const [name, rgb] of Object.entries(retired)) {
        const prop = rgb && colorProps.find((p) => style[p]?.includes(rgb));
        const utility = new RegExp(`(^|[\\s:])[a-z-]+-${name}(/\\d+)?(?=\\s|$)`).test(classes);
        if (prop || utility) retiredColors.push(`${describe(el)} uses ${name} ${prop ? `in ${prop}` : "in its classes"}`);
      }
    }
    // No page may say that Medicare or a remote monitoring code pays a clinic. The check reads all text, closed details
    // included, plus the title, the meta tags and the text that only a screen reader gets.
    const copy = document.body.cloneNode(true);
    for (const el of copy.querySelectorAll("script, style, noscript, template")) el.remove();
    const spoken = [...document.querySelectorAll("[alt], [aria-label], [title]")].flatMap((el) => ["alt", "aria-label", "title"].map((name) => el.getAttribute(name) ?? ""));
    const meta = [...document.querySelectorAll("meta[content]")].map((el) => el.content);
    const claim = /\b(medicare|medicaid|rtm|cpt|989(75|77|79|8[0-9]))\b|remote therapeutic|reimburs/i;
    const payerClaims = [document.title, ...meta, ...spoken, ...[...copy.querySelectorAll("*")].flatMap((el) => [...el.childNodes].filter((node) => node.nodeType === 3).map((node) => node.data))]
      .filter((text) => claim.test(text))
      .map((text) => `names a payer or a billing code: "${text.replace(/\s+/g, " ").trim().slice(0, 120)}"`);
    return { overflow, images, unrevealed, links, retiredColors: retiredColors.slice(0, 10), payerClaims };
  });
}

async function checkPage(browser, baseUrl, route, viewportName, outDir) {
  const context = await browser.newContext(VIEWPORTS[viewportName]);
  const page = await context.newPage();
  const origin = new URL(baseUrl).origin;
  const result = { route, viewport: viewportName, status: 0, console: [], pageErrors: [], requests: [], images: [], overflow: null, unrevealed: [], retiredColors: [], payerClaims: [], links: [], shots: {} };
  page.on("console", (msg) => {
    if (msg.type() === "error") result.console.push(msg.text());
  });
  page.on("pageerror", (error) => result.pageErrors.push(String(error.stack || error)));
  page.on("response", (response) => {
    if (response.status() >= 400 && new URL(response.url()).origin === origin) {
      result.requests.push(`${response.status()} ${response.request().method()} ${response.url()}`);
    }
  });
  page.on("requestfailed", (request) => {
    const failure = request.failure()?.errorText ?? "";
    if (new URL(request.url()).origin === origin && !failure.includes("ERR_ABORTED")) {
      result.requests.push(`failed (${failure}) ${request.method()} ${request.url()}`);
    }
  });
  try {
    const response = await page.goto(baseUrl + route, { waitUntil: "load", timeout: 60_000 });
    result.status = response?.status() ?? 0;
    await scrollThrough(page);
    Object.assign(result, await inspect(page));
    const slug = slugFor(route);
    result.shots.viewport = `${slug}-${viewportName}-viewport.png`;
    result.shots.full = `${slug}-${viewportName}-full.png`;
    await page.screenshot({ path: path.join(outDir, result.shots.viewport), animations: "disabled" });
    await page.screenshot({ path: path.join(outDir, result.shots.full), fullPage: true, animations: "disabled" });
  } catch (error) {
    result.pageErrors.push(`harness: ${error.message}`);
  } finally {
    await context.close();
  }
  return result;
}

async function checkLinks(urls, origin) {
  const results = [];
  for (const url of urls) {
    let current = url;
    let status = 0;
    let note = "";
    try {
      for (let hop = 0; hop < 6; hop++) {
        const response = await fetch(current, { redirect: "manual" });
        status = response.status;
        const location = response.headers.get("location");
        if (status < 300 || status >= 400 || !location) break;
        const next = new URL(location, current);
        if (next.origin !== origin) {
          note = `redirects off-site to ${next.href}`;
          break;
        }
        current = next.href;
      }
    } catch (error) {
      note = error.message;
    }
    results.push({ url, final: current, status, note, ok: status > 0 && status < 400 });
  }
  return results;
}

// Site-wide claims that a per-page check cannot see: header and footer links, the redirects from removed pages, the home
// hero, the order of the home sections, which pages end on the closing sheet, and the footer.
async function checkSite(browser, baseUrl) {
  const findings = [];
  const expect = (ok, message) => {
    if (!ok) findings.push(message);
  };
  const context = await browser.newContext({ ...VIEWPORTS.desktop, reducedMotion: "reduce" });
  const page = await context.newPage();
  try {
    await page.goto(baseUrl + "/", { waitUntil: "load", timeout: 60_000 });
    const nav = await page
      .locator('header nav[aria-label="Primary navigation"] a')
      .evaluateAll((links) => links.map((a) => `${a.textContent.trim()} ${a.getAttribute("href")}`));
    const expected = NAVIGATION.map(([text, href]) => `${text} ${href}`);
    expect(nav.join(", ") === expected.join(", "), `header nav reads ${nav.join(", ")}, not ${expected.join(", ")}`);
    // Removed pages are redirects, so the footer does not link to them.
    for (const [href] of REDIRECTS) {
      const count = await page.locator(`footer a[href="${href}"]`).count();
      expect(count === 0, `footer links to ${href} ${count} time(s), not 0`);
    }

    // The home hero: it fills the first screen, its h1 reads on three lines, and its left column holds the h1, the lead and
    // the two buttons.
    const hero = page.locator("main [data-hero]");
    const [heroBottom, windowHeight] = await hero.evaluate((el) => [Math.round(el.closest("section").getBoundingClientRect().bottom + window.scrollY), window.innerHeight]);
    expect(heroBottom >= windowHeight, `the hero section on / ends at ${heroBottom}px in a ${windowHeight}px window, so the next section shows on the first screen`);
    const leads = await hero.locator("p").evaluateAll((ps, text) => ps.filter((p) => p.textContent.replace(/\s+/g, " ").trim() === text).length, HERO_LEAD);
    expect(leads === 1, `the hero on / holds ${leads} <p> element(s) that read "${HERO_LEAD}", not 1`);
    const leftLinks = await hero.locator(":scope > div:first-child").locator("a[href], [role='link']").evaluateAll((links) => links.map((a) => a.getAttribute("href") ?? ""));
    expect(leftLinks.length === 2, `the hero's left column on / holds ${leftLinks.length} link(s) (${JSON.stringify(leftLinks)}), not the 2 buttons`);
    // The h1 holds three block spans, so it reads on three lines at every width: three span tops, and no span taller than
    // one line, since a span that wraps grows to two.
    for (const width of [1440, 1024, 390]) {
      await page.setViewportSize({ width, height: VIEWPORTS.desktop.viewport.height });
      const { tops, fontSize, heights } = await hero.locator("h1").evaluate((h1) => {
        const spans = [...h1.querySelectorAll(":scope > span")].map((span) => span.getBoundingClientRect());
        return {
          tops: new Set(spans.map((box) => Math.round(box.top))).size,
          fontSize: parseFloat(getComputedStyle(h1).fontSize),
          heights: spans.map((box) => Math.round(box.height)),
        };
      });
      expect(tops === 3, `the h1 on / has ${tops} distinct span top(s) in a ${width}px window, not 3`);
      const tall = heights.filter((height) => height >= fontSize * 1.5);
      expect(tall.length === 0, `the h1 on / has span heights ${heights.join(", ")}px at a ${fontSize}px font in a ${width}px window, so a span wraps past one line`);
    }
    await page.setViewportSize(VIEWPORTS.desktop.viewport);

    const headings = await page.locator("main").evaluate((main) =>
      [...main.querySelectorAll("section")]
        .filter((section) => !section.querySelector("[data-hero]") && !section.matches("[data-closing]"))
        .map((section) => section.querySelector("h2")?.textContent.trim() ?? "(no h2)"),
    );
    expect(headings.join(" | ") === HOME_SECTIONS.join(" | "), `the sections on / after the hero are ${JSON.stringify(headings)}, not ${JSON.stringify(HOME_SECTIONS)}`);

    // The setup section is a timeline. Three numbered rings sit centered on one line that starts at the first ring and
    // ends in an arrowhead at the 15 minutes figure. From 1024px the line runs across and passes the middle of the digits.
    // Below 1024px the line runs down and the figure sits under the arrowhead.
    for (const width of [1440, 1024, 390, 320]) {
      await page.setViewportSize({ width, height: VIEWPORTS.desktop.viewport.height });
      const timeline = await page.locator("main [data-setup-timeline]").evaluateAll((roots) => {
        const root = roots[0];
        if (roots.length !== 1) return { count: roots.length };
        const box = (selector) => root.querySelector(selector)?.getBoundingClientRect();
        const [line, arrow, figure] = [box("[data-setup-line]"), box("[data-setup-arrow]"), box("[data-setup-figure]")];
        const steps = [...root.querySelectorAll("ol > li")];
        if (!line || !arrow || !figure || steps.length !== 3) return { count: 1, steps: steps.length, parts: Boolean(line && arrow && figure) };
        const across = line.width > line.height;
        const middle = (rect) => (across ? (rect.top + rect.bottom) / 2 : (rect.left + rect.right) / 2);
        const rings = steps.map((step) => step.querySelector("span").getBoundingClientRect());
        const names = steps.map((step) => step.querySelector("h3"));
        // The digits' middle is half their drawn height above the baseline, which a zero-size inline box marks.
        const digits = root.querySelector("[data-setup-figure] > span");
        const probe = digits.appendChild(document.createElement("span"));
        probe.style.cssText = "display:inline-block;width:0;height:0";
        const baseline = probe.getBoundingClientRect().bottom;
        probe.remove();
        const font = getComputedStyle(digits);
        const pen = document.createElement("canvas").getContext("2d");
        pen.font = `${font.fontWeight} ${font.fontSize} ${font.fontFamily}`;
        const ink = pen.measureText(digits.textContent);
        return {
          count: 1,
          steps: 3,
          parts: true,
          across,
          numerals: rings.length === 3 ? steps.map((step) => step.querySelector("span").textContent.trim()).join("") : "",
          offRing: Math.max(...rings.map((ring) => Math.abs(middle(line) - middle(ring)))),
          start: across ? line.left - (rings[0].left + rings[0].right) / 2 : line.top - (rings[0].top + rings[0].bottom) / 2,
          arrowToFigure: across ? figure.left - arrow.right : figure.top - arrow.bottom,
          offDigits: across ? baseline - (ink.actualBoundingBoxAscent - ink.actualBoundingBoxDescent) / 2 - middle(line) : 0,
          nameLines: Math.max(...names.map((name) => Math.round(name.getBoundingClientRect().height / parseFloat(getComputedStyle(name).lineHeight)))),
          sideways: document.documentElement.scrollWidth - window.innerWidth,
        };
      });
      const at = `the setup timeline on / in a ${width}px window`;
      expect(timeline.count === 1 && timeline.steps === 3 && timeline.parts, `${at} has ${timeline.count} root(s), ${timeline.steps ?? 0} step(s) and ${timeline.parts ? "its" : "not its"} line, arrowhead and figure`);
      if (timeline.count !== 1 || timeline.steps !== 3 || !timeline.parts) continue;
      expect(timeline.across === width >= 1024, `${at} runs ${timeline.across ? "across" : "down"}`);
      expect(timeline.numerals === "123", `${at} numbers its rings ${timeline.numerals}, not 123`);
      expect(timeline.offRing <= 1, `${at} has a ring ${timeline.offRing}px off the line`);
      expect(Math.abs(timeline.start) <= 1, `${at} starts its line ${timeline.start}px from the middle of the first ring`);
      expect(timeline.arrowToFigure >= 0 && timeline.arrowToFigure <= 40, `${at} leaves ${timeline.arrowToFigure}px between the arrowhead and the 15 minutes figure, not 0 to 40`);
      expect(Math.abs(timeline.offDigits) <= 2, `${at} passes ${timeline.offDigits}px from the middle of the 15`);
      expect(timeline.nameLines <= 2, `${at} wraps a step name to ${timeline.nameLines} lines`);
      expect(timeline.sideways === 0, `${at} scrolls sideways by ${timeline.sideways}px`);
    }
    await page.setViewportSize(VIEWPORTS.desktop.viewport);
    // While the header's Book a demo button is hidden, the logo and the last link's text sit the same distance from the window's edges.
    await page.locator("header div[inert]").waitFor({ state: "attached", timeout: 5_000 }).catch(() => {});
    const edges = await page.evaluate(() => {
      const header = document.querySelector("header");
      const mark = header.querySelector("a svg").getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents([...header.querySelectorAll('nav[aria-label="Primary navigation"] a')].at(-1));
      const [markHeight, wordmarkHeight] = [...header.querySelectorAll("a svg")].slice(0, 2).map((svg) => svg.getBoundingClientRect().height);
      return { left: Math.round(mark.left), right: Math.round(window.innerWidth - range.getBoundingClientRect().right), markHeight, wordmarkHeight };
    });
    expect(edges.left === edges.right, `the header logo on / sits ${edges.left}px from the left edge and the last link's text ${edges.right}px from the right edge`);
    // The header logo is the 24px mark beside the 17px wordmark.
    expect(
      edges.markHeight === 24 && edges.wordmarkHeight === 17,
      `the header logo on / has a ${edges.markHeight}px mark and a ${edges.wordmarkHeight}px wordmark, not 24px and 17px`,
    );

    for (const route of [...CLOSING_ROUTES, ...NO_CLOSING_ROUTES]) {
      await page.goto(baseUrl + route, { waitUntil: "load", timeout: 60_000 });
      const closing = await page.evaluate(() => {
        const sheet = document.querySelector("[data-closing] > div");
        const footer = document.querySelector("footer");
        return {
          count: document.querySelectorAll("[data-closing]").length,
          last: Boolean(document.querySelector("main")?.lastElementChild?.matches("[data-closing]")),
          gap: sheet && footer ? Math.round(footer.getBoundingClientRect().top - sheet.getBoundingClientRect().bottom) : null,
        };
      });
      if (CLOSING_ROUTES.includes(route)) {
        expect(closing.count === 1 && closing.last, `${route} has ${closing.count} closing sheet(s)${closing.last ? "" : ", not last in <main>"}`);
        expect(closing.gap === 0, `${route} leaves ${closing.gap}px between the closing sheet and the footer, not 0`);
      } else {
        expect(closing.count === 0, `${route} renders the closing sheet`);
      }

      // The footer has no top border and holds two rows of links. The closing sheet and the footer
      // share one color and hold no drawing.
      for (const width of [1440, 1024, 768, 390]) {
        await page.setViewportSize({ width, height: VIEWPORTS.desktop.viewport.height });
        const join = await page.evaluate(() => {
          const footer = document.querySelector("footer");
          const sheet = document.querySelector("[data-closing] > div");
          const rows = new Map();
          for (const item of footer.querySelectorAll("ul:first-of-type > li")) {
            const top = Math.round(item.getBoundingClientRect().top);
            rows.set(top, (rows.get(top) ?? 0) + 1);
          }
          return {
            border: getComputedStyle(footer).borderTopWidth,
            rows: [...rows.values()],
            sameColor: sheet ? getComputedStyle(sheet).backgroundColor === getComputedStyle(footer).backgroundColor : null,
            drawings: document.querySelectorAll("[data-closing] svg, footer svg").length,
            sideways: document.documentElement.scrollWidth - window.innerWidth,
          };
        });
        const where = `${route} at ${width}px`;
        expect(join.border === "0px", `the footer on ${where} has a ${join.border} top border, not 0px`);
        expect(width < 1024 || join.rows.length === 1, `the footer's page links on ${where} take ${join.rows.length} rows, not 1`);
        expect(!join.rows.includes(1), `the footer on ${where} leaves one page link alone on a row`);
        expect(join.sideways <= 0, `${where} scrolls sideways by ${join.sideways}px`);
        expect(join.drawings === 0, `the closing sheet and the footer on ${where} hold ${join.drawings} drawings, not 0`);
        if (CLOSING_ROUTES.includes(route)) {
          expect(join.sameColor === true, `the closing sheet and the footer on ${where} differ in background color`);
        }
      }
      await page.setViewportSize(VIEWPORTS.desktop.viewport);
    }

  } catch (error) {
    findings.push(`harness: ${error.message.split("\n")[0]}`);
  } finally {
    await context.close();
  }

  // The app loop in the hero needs motion on, so it gets its own context. It plays while it is on screen and stops off screen.
  const motion = await browser.newContext(VIEWPORTS.desktop);
  try {
    const home = await motion.newPage();
    await home.goto(baseUrl + "/", { waitUntil: "load", timeout: 60_000 });
    const loop = home.locator("main [data-hero] video");
    const count = await loop.count();
    expect(count === 1, `the hero on / holds ${count} video(s), not 1`);
    const played = await loop.first().evaluate(async (video) => {
      const deadline = Date.now() + 10_000;
      while (video.currentTime < 0.5 && Date.now() < deadline) await new Promise((resolve) => setTimeout(resolve, 100));
      return video.currentTime;
    });
    expect(played >= 0.5, `the hero video on / reached ${played}s in 10s, so it does not play`);
    await home.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
    await home.waitForTimeout(500);
    expect(await loop.first().evaluate((video) => video.paused), "the hero video on / keeps playing off screen");
  } catch (error) {
    findings.push(`harness: hero video ${error.message.split("\n")[0]}`);
  } finally {
    await motion.close();
  }

  // next.config.mjs sends these on every answer, pages and public files alike. A page that breaks the policy logs a console error,
  // which the page checks above report.
  for (const route of ["/", "/security", "/.well-known/security.txt"]) {
    const { headers } = await fetch(baseUrl + route);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      expect(headers.get(name) === value, `GET ${route} sends ${name} ${JSON.stringify(headers.get(name))}, not ${JSON.stringify(value)}`);
    }
  }

  // RFC 9116: security.txt needs a Contact and one Expires in the future, and its Policy link has to land on the reporting section.
  const securityTxt = await fetch(baseUrl + "/.well-known/security.txt");
  const securityFields = (await securityTxt.text()).trim().split(/\r?\n/).map((line) => line.split(/: (.*)/).slice(0, 2));
  const field = (name) => securityFields.filter(([key]) => key === name).map(([, value]) => value);
  expect(securityTxt.status === 200 && /^text\/plain; charset=utf-8$/i.test(securityTxt.headers.get("content-type") ?? ""), `security.txt answered ${securityTxt.status} ${securityTxt.headers.get("content-type")}, not 200 text/plain; charset=utf-8`);
  expect(field("Expires").length === 1 && new Date(field("Expires")[0]) > new Date(), `security.txt has Expires ${JSON.stringify(field("Expires"))}, not one date in the future`);
  const policy = new URL(field("Policy")[0] ?? "/", baseUrl);
  const securityPage = await fetch(baseUrl + policy.pathname).then((response) => response.text());
  const reporting = securityPage.split(`<section id="${policy.hash.slice(1) || "report"}"`)[1]?.split("</section>")[0] ?? "";
  expect(field("Contact").length === 1 && reporting.includes(`href="${field("Contact")[0]}"`), `security.txt gives Contact ${JSON.stringify(field("Contact"))}, which ${policy.pathname}${policy.hash} does not link to`);

  for (const [route, destination] of REDIRECTS) {
    const answer = await fetch(baseUrl + route, { redirect: "manual" }).then(
      (response) => ({ status: response.status, location: response.headers.get("location") ?? "" }),
      (error) => ({ status: error.message, location: "" }),
    );
    const target = answer.location ? new URL(answer.location, baseUrl) : null;
    expect(
      answer.status === 307 && target?.pathname === destination && !target.search && !target.hash,
      `GET ${route} answered ${answer.status} with location ${JSON.stringify(answer.location)}, not 307 to ${destination}`,
    );
  }
  return findings;
}

// Sends the /careers form the ways that used to lose a resume or the typed answers.
async function checkCareersForm(browser, baseUrl, sheet) {
  const findings = [];
  const expect = (ok, message) => {
    if (!ok) findings.push(`careers form: ${message}`);
  };
  const pdf = (name, bytes) => ({ name, mimeType: "application/pdf", buffer: Buffer.alloc(bytes, "%PDF-1.4 ") });
  const small = pdf("small.pdf", 2000);
  const run = async (name, steps) => {
    const context = await browser.newContext({ ...VIEWPORTS.desktop, reducedMotion: "reduce" });
    const page = await context.newPage();
    page.setDefaultTimeout(30_000);
    sheet.accept = true;
    sheet.received = [];
    const shows = (text) => page.locator("#apply").getByText(text).waitFor().then(() => true, () => false);
    const send = () => page.getByRole("button", { name: "Submit application" }).click();
    const expectAnswersKept = async () => {
      for (const [field, value] of Object.entries(APPLICATION)) {
        const kept = await page.locator(`#apply [name="${field}"]`).inputValue();
        expect(kept === value, `${name}: the ${field} field holds "${kept}" after the failed send, not "${value}"`);
      }
    };
    const expectSent = async (resume) => {
      expect(await shows("Thanks. We got your application."), `${name}: the last send does not show the thank-you message`);
      const got = sheet.received.at(-1)?.resume;
      const matches = resume ? got?.name === resume.name && got.data === resume.buffer.toString("base64") : got === null;
      expect(matches, `${name}: the last send carried ${got ? got.name : "no resume"}, not ${resume ? resume.name : "an application without a resume"}`);
    };
    try {
      await page.goto(baseUrl + "/careers", { waitUntil: "networkidle", timeout: 60_000 });
      for (const [field, value] of Object.entries(APPLICATION)) await page.locator(`#apply [name="${field}"]`).fill(value);
      await steps({ context, resume: page.locator('#apply input[type="file"]'), shows, send, expectAnswersKept, expectSent });
    } catch (error) {
      expect(false, `${name}: ${error.message}`);
    } finally {
      await context.close();
    }
  };

  await run("second send", async ({ resume, shows, send, expectAnswersKept, expectSent }) => {
    sheet.accept = false;
    await resume.setInputFiles(small);
    await send();
    expect(await shows(SEND_FAILED), "second send: a refused send shows no error");
    await expectAnswersKept();
    expect(await shows(small.name), "second send: the resume name is gone after the refused send");
    sheet.accept = true;
    await send();
    await expectSent(small);
  });
  await run("cleared resume", async ({ resume, shows, send, expectSent }) => {
    await resume.setInputFiles(small);
    await resume.setInputFiles([]);
    expect(await shows("No file chosen"), "cleared resume: the resume name stays after the choice is cleared");
    await send();
    await expectSent(null);
  });
  await run("6 MB resume", async ({ resume, shows, send, expectAnswersKept, expectSent }) => {
    await resume.setInputFiles(pdf("large.pdf", 6 * 1024 * 1024));
    await send();
    expect(await shows(RESUME_TOO_BIG), `6 MB resume: the form does not show "${RESUME_TOO_BIG}"`);
    await expectAnswersKept();
    await resume.setInputFiles(small);
    await send();
    await expectSent(small);
  });
  await run("cut connection", async ({ context, resume, shows, send, expectAnswersKept, expectSent }) => {
    await resume.setInputFiles(small);
    await context.setOffline(true);
    await send();
    expect(await shows(SEND_FAILED), "cut connection: the form shows no error");
    await expectAnswersKept();
    await context.setOffline(false);
    await send();
    await expectSent(small);
  });
  return findings;
}

async function pool(items, size, worker) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) {
        const index = next++;
        results[index] = await worker(items[index]);
      }
    }),
  );
  return results;
}

function printSummary(pages, links, site, outDir) {
  const names = Object.keys(CHECKS);
  const rows = pages.map((p) => [p.route, p.viewport, ...names.map((n) => (n === "status" ? String(p.status) : String(CHECKS[n](p).length)))]);
  const header = ["route", "viewport", ...names];
  const widths = header.map((h, i) => Math.max(h.length, ...rows.map((r) => r[i].length)));
  const line = (cells) => cells.map((c, i) => c.padEnd(widths[i])).join("  ");
  console.log("\n" + line(header));
  console.log(widths.map((w) => "-".repeat(w)).join("  "));
  for (const row of rows) console.log(line(row));
  const brokenLinks = links.filter((l) => !l.ok);
  console.log(`\nlinks: ${links.length} same-origin checked, ${brokenLinks.length} broken`);
  for (const l of brokenLinks) console.log(`  ${l.status} ${l.url}${l.final !== l.url ? ` -> ${l.final}` : ""} (from ${l.from.join(", ")})`);
  console.log(`site: ${site.length} finding(s) across header nav, footer links, redirects from removed pages, the home hero, the home sections, the setup timeline, header edges, closing sheet, footer, security headers and security.txt`);
  for (const finding of site) console.log(`  FAIL site: ${finding.slice(0, 220)}`);
  for (const p of pages) {
    for (const n of names) {
      for (const finding of CHECKS[n](p)) console.log(`  FAIL ${p.route} [${p.viewport}] ${n}: ${finding.split("\n")[0].slice(0, 220)}`);
    }
  }
  console.log(`\nevidence: ${outDir}`);
}

async function doctor(port) {
  const baseUrl = `http://127.0.0.1:${port}`;
  const report = { root, worktree: worktreeName, head: git("rev-parse", "--short", "HEAD"), dirty: Boolean(git("status", "--porcelain")), port };
  report.portInUse = await portInUse(port);
  if (report.portInUse) {
    try {
      const response = await fetch(baseUrl + "/", { redirect: "manual" });
      report.portServer = `${response.status} x-powered-by=${response.headers.get("x-powered-by")}`;
    } catch (error) {
      report.portServer = error.message;
    }
  }
  report.buildId = fs.existsSync(path.join(root, ".next/BUILD_ID")) ? fs.readFileSync(path.join(root, ".next/BUILD_ID"), "utf8").trim() : null;
  report.nodeModules = fs.existsSync(path.join(root, "node_modules/playwright"));
  try {
    const browser = await chromium.launch();
    report.chromium = browser.version();
    await browser.close();
  } catch (error) {
    report.chromium = `launch failed: ${error.message.split("\n")[0]}`;
  }
  console.log(JSON.stringify(report, null, 2));
  const ready = !report.portInUse && report.nodeModules && !String(report.chromium).startsWith("launch failed");
  console.log(ready ? "doctor: ready" : "doctor: NOT ready (port taken, deps missing, or chromium cannot launch)");
  return ready ? 0 : 1;
}

async function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exit(2);
  }
  const port = args.port ?? derivePort();
  if (args.doctor) process.exit(await doctor(port));

  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const outDir = args.out ?? path.join(path.dirname(root), ".verify-evidence", worktreeName, stamp);
  fs.mkdirSync(outDir, { recursive: true });
  const discovered = discoverRoutes();
  const routes = args.routes ?? discovered.routes;
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`worktree ${root}\nport ${port}\nroutes ${routes.length}\nevidence ${outDir}`);

  if (await portInUse(port)) {
    console.error(`port ${port} is already in use; another run may own it. Pass --port or stop that run first.`);
    process.exit(2);
  }

  if (args.build) {
    console.log("pnpm build ...");
    const build = spawnSync(...pnpm("build"), { cwd: root, encoding: "utf8" });
    fs.writeFileSync(path.join(outDir, "build.log"), (build.stdout ?? "") + (build.stderr ?? ""));
    if (build.status !== 0) {
      console.error(`pnpm build failed (exit ${build.status}); see ${path.join(outDir, "build.log")}`);
      process.exit(2);
    }
  }

  const sheet = await startSheet();
  const server = startServer(port, path.join(outDir, "server.log"), sheet.url);
  const shutdown = () => stopServer(server);
  process.on("exit", shutdown);
  process.on("SIGINT", () => process.exit(130));
  process.on("SIGTERM", () => process.exit(143));

  let browser;
  try {
    await waitForReady(baseUrl, server);
    browser = await chromium.launch();
    const jobs = routes.flatMap((route) => Object.keys(VIEWPORTS).map((viewport) => ({ route, viewport })));
    const pages = await pool(jobs, args.concurrency, ({ route, viewport }) => {
      process.stdout.write(`  ${viewport.padEnd(7)} ${route}\n`);
      return checkPage(browser, baseUrl, route, viewport, outDir);
    });

    const origin = new URL(baseUrl).origin;
    const linkSources = new Map();
    for (const p of pages) {
      for (const href of p.links) {
        const url = new URL(href);
        if (url.origin !== origin) continue;
        url.hash = "";
        const sources = linkSources.get(url.href) ?? new Set();
        sources.add(p.route);
        linkSources.set(url.href, sources);
      }
    }
    const links = (await checkLinks([...linkSources.keys()].sort(), origin)).map((l) => ({ ...l, from: [...linkSources.get(l.url)] }));

    const site = [...(await checkSite(browser, baseUrl)), ...(await checkCareersForm(browser, baseUrl, sheet))];
    const failures =
      pages.reduce((sum, p) => sum + Object.values(CHECKS).reduce((s, check) => s + check(p).length, 0), 0) + links.filter((l) => !l.ok).length + site.length;
    const report = {
      startedAt: stamp,
      worktree: root,
      head: git("rev-parse", "HEAD"),
      dirty: Boolean(git("status", "--porcelain")),
      baseUrl,
      viewports: VIEWPORTS,
      routes,
      skippedDynamicRoutes: discovered.skipped,
      failures,
      ok: failures === 0,
      pages: pages.map((p) => ({ ...p, links: undefined })),
      links,
      site,
    };
    fs.writeFileSync(path.join(outDir, "report.json"), JSON.stringify(report, null, 2));
    printSummary(pages, links, site, outDir);
    console.log(failures === 0 ? "PASS" : `FAIL: ${failures} finding(s)`);
    process.exitCode = failures === 0 ? 0 : 1;
  } catch (error) {
    console.error(`harness error: ${error.message}; server log at ${path.join(outDir, "server.log")}`);
    process.exitCode = 2;
  } finally {
    await browser?.close();
    shutdown();
    sheet.stop();
  }
}

main();
