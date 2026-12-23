// Imported by capture.mjs. It needs nothing else to run, but it only fits the RSC payload of the fake PT app's
// stub review, so a change to that page's payload can break it.
// Rewrites the review page's RSC payload in the browser so the stub review reads
// Julian Chavez / Curtsy lunge / one Knee valgus flag at 0:11.7 on a 35.1 s clip.
// Only JSON rows are touched; text (T) and stream (o) rows keep their length prefixes.

export const SWAP = {
  patientName: "Julian Chavez",
  first: "Julian",
  exercise: "Curtsy lunge",
  submitted: "Nov 20, 2026",
  note: "Left side felt wobbly.",
  footer: "Next: Wall sit.",
  durationMs: 35100,
  flagAtMs: 11700,
  steps: [3, 4],
};

const isEl = (n) => Array.isArray(n) && n[0] === "$" && typeof n[1] === "string" && n.length === 4;

function walk(node, visit) {
  const out = visit(node);
  if (out !== undefined) return out;
  if (Array.isArray(node)) return node.map((c) => walk(c, visit));
  if (node && typeof node === "object") return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, walk(v, visit)]));
  return node;
}

function find(node, test) {
  let hit;
  walk(node, (n) => {
    if (hit === undefined && test(n)) hit = n;
    return undefined;
  });
  return hit;
}

// "$18:props:children:2:..." -> value inside the same row. Element arrays address props as index 3.
function resolvePath(root, path) {
  let v = root;
  for (const seg of path) {
    if (isEl(v)) v = { type: v[1], key: v[2], props: v[3] }[seg];
    else v = v[seg]; // nosemgrep: javascript.lang.security.audit.prototype-pollution.prototype-pollution-loop.prototype-pollution-loop - the loop only reads, and never assigns to an object
  }
  return v;
}

function inlineSelfRefs(root, rowId) {
  const prefix = `$${rowId}:`;
  const resolveAll = (n) =>
    walk(n, (x) => {
      if (typeof x === "string" && x.startsWith(prefix)) return resolveAll(structuredClone(resolvePath(root, x.slice(prefix.length).split(":"))));
      return undefined;
    });
  return resolveAll(root);
}

function swapWorkspaceRow(rowId, json) {
  const root = inlineSelfRefs(json, rowId);
  const ws = find(root, (n) => isEl(n) && n[3] && "playbackUrl" in n[3]);
  const p = ws[3];

  // Header: back link, title, submitted date, "N of M" steps with both arrows live.
  const header = find(p.header, (n) => isEl(n) && n[3] && "back" in n[3] && "title" in n[3])[3];
  header.back.label = SWAP.patientName;
  header.title = SWAP.exercise;
  const sub = header.subtitle[3].children;
  sub[1] = SWAP.submitted;
  const steps = find(header.children, (n) => Array.isArray(n) && n.length === 3 && n[1] === " of " && typeof n[0] === "number");
  steps[0] = SWAP.steps[0];
  steps[2] = SWAP.steps[1];
  const prev = find(header.children, (n) => isEl(n) && n[1] === "button" && n[3]?.disabled === true);
  if (prev) prev[3].disabled = false;

  // Clip and analysis: no reps, one checked fault row, one model flag.
  p.durationMs = SWAP.durationMs;
  const grid = p.review.analysis.grid;
  const knee = grid.rows.find((r) => r.fault.code === "knee_valgus") ?? grid.rows.find((r) => /knee/i.test(JSON.stringify(r.fault)));
  const flagId = "66666666-6666-4666-8666-666666666661";
  grid.reps = [];
  grid.rows = [{ ...knee, kind: "checked", cells: [], flagCount: 1 }];
  const model = p.review.items.find((i) => i.kind === "flag" && i.fault === "knee_valgus") ?? p.review.items[0];
  p.review.items = [
    {
      kind: "flag",
      addedBy: "model",
      id: model.id ?? flagId,
      atMs: SWAP.flagAtMs,
      label: "Knee valgus",
      repNo: null,
      fault: "knee_valgus",
      reading: null,
      history: [],
      comment: { draftId: null, commentId: null, text: "", send: false, sent: false },
    },
  ];
  p.review.removed = [];
  p.review.reps = [];
  p.review.faults = grid.rows.map((r) => r.fault).concat(
    (p.review.faults ?? []).filter((f) => f && f.code !== "knee_valgus"),
  );
  p.review.missed = { open: true };

  p.sent = [];
  p.patient = { ...p.patient, first: SWAP.first, title: SWAP.exercise, patientNote: SWAP.note, published: [] };
  p.footerNote = SWAP.footer;
  return root;
}

function swapGlanceRow(json) {
  return walk(json, (n) => {
    if (Array.isArray(n) && n[0] === "Done ") return ["Done ", 6, " of ", 6, false];
    if (Array.isArray(n) && n[0] === "Pain ") return ["Pain ", ["$", "span", null, { children: ["3 → 2", "/10"] }]];
    if (typeof n === "string" && n.startsWith("Difficulty ")) return "Difficulty 4/10";
    return undefined;
  });
}

function swapBriefRow(json) {
  return walk(json, (n) => {
    if (typeof n === "string" && /^From /.test(n)) return `From ${SWAP.first}`;
    if (isEl(n) && n[1] === "p" && n[3] && "data-human" in n[3] && Array.isArray(n[3].children) && n[3].children[0] === "“")
      return ["$", "p", n[2], { ...n[3], children: ["“", SWAP.note, "”"] }];
    return undefined;
  });
}

const ROW = /^([0-9a-f]+):([[{"].*)$/s;

/** Returns { text, touched } where touched lists which rewrites ran. */
export function swapPayload(text) {
  const touched = [];
  const lines = text.split("\n");
  const out = lines.map((line) => {
    const m = ROW.exec(line);
    if (!m) return line;
    const [, id, body] = m;
    const has = (s) => body.includes(s);
    if (!(has('"playbackUrl"') || has('"Difficulty ') || has('"From '))) return line;
    let json;
    try {
      json = JSON.parse(body);
    } catch {
      return line;
    }
    if (has('"playbackUrl"')) {
      json = swapWorkspaceRow(id, json);
      touched.push(`workspace:${id}`);
    }
    if (has('"Difficulty ')) {
      json = swapGlanceRow(json);
      touched.push(`glance:${id}`);
    }
    if (has('"From ')) {
      json = swapBriefRow(json);
      touched.push(`brief:${id}`);
    }
    return `${id}:${JSON.stringify(json)}`;
  });
  return { text: out.join("\n"), touched };
}
