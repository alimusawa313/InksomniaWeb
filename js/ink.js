// The site's pen: lumpy hand-drawn outlines for anything that would otherwise be a clean box,
// and the app's doodles mounted through the app's own scribble.js.
// Nothing here makes a perfect shape: every outline is a lopsided path through jittered points.

const NS = "http://www.w3.org/2000/svg";
/** How long a size must hold still before a pen outline is redrawn for it. */
const RESIZE_SETTLE_MS = 180;

export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Seeded random, so a shape looks the same on every visit. */
export function random(seed) {
  let s = (Math.abs(Math.floor(seed)) * 2654435761 + 1013904223) >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

const f = (n) => Math.round(n * 10) / 10;

/** A closed Catmull-Rom spline through the points, as cubic segments (optionally running on past the start). */
function spline(points, extra = 0) {
  const n = points.length;
  const at = (i) => points[((i % n) + n) % n];
  let d = `M${f(at(0)[0])} ${f(at(0)[1])}`;
  for (let i = 0; i < n + extra; i += 1) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/**
 * A lumpy, lopsided outline for a w x h box: each corner is rounded by a different amount, each
 * edge bows its own way and the whole thing leans a little. `cut` snips the bottom-left like a
 * luggage tag. Returns { open, closed, w, h }; open runs a little past its start, like a pen
 * that didn't quite stop.
 */
export function lump(w, h, seed, { amp = 0.09, corner = 0.3, cut = false, inset = 5 } = {}) {
  const r = random(seed);
  const m = Math.min(w, h);
  const j = (k) => (r() - 0.5) * 2 * Math.min(k, 7);
  const lean = j(m * 0.05);
  // the four corners, clockwise from the top-left, each nudged on its own
  const C = [[inset, inset], [w - inset, inset], [w - inset, h - inset], [inset, h - inset]]
    .map(([x, y], i) => [x + j(m * 0.07) + (i === 1 || i === 2 ? -lean : lean), y + j(m * 0.07) + (i < 2 ? lean : -lean)]);
  const pts = [];
  for (let i = 0; i < 4; i += 1) {
    const from = C[i], to = C[(i + 1) % 4];
    const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const ux = (to[0] - from[0]) / len, uy = (to[1] - from[1]) / len;
    const nx = -uy, ny = ux;
    const cap = Math.min(m * corner, 38);
    let r1 = cap * (0.4 + r() * 1.2), r2 = cap * (0.4 + r() * 1.2);
    // two rounded corners never take more than most of the edge between them, or the pen would cross itself
    if (r1 + r2 > len * 0.78) { const k = (len * 0.78) / (r1 + r2); r1 *= k; r2 *= k; }
    const bow = (r() - 0.4) * 2 * Math.min(m * amp, 8);
    const spots = len > m * 2.2 ? [r1, len * (0.38 + j(0.06)), len * (0.66 + j(0.06)), len - r2] : [r1, len * (0.5 + j(0.1)), len - r2];
    spots.forEach((d, k) => {
      const t = d / len;
      const off = bow * Math.sin(Math.PI * t) + (k === 0 || k === spots.length - 1 ? 0 : j(m * 0.02));
      pts.push([from[0] + ux * d + nx * off, from[1] + uy * d + ny * off]);
    });
  }
  if (cut) {
    // snip the bottom-left: swap its two points for a slanted notch
    const k = Math.min(h * 0.5, w * 0.22);
    const i = pts.length - 1;
    pts.splice(i - 1, 2, [inset + k + j(2), h - inset + j(2)], [inset + 1 + j(2), h - inset - k * 0.9 + j(2)]);
  }
  return { open: spline(pts, 1), closed: spline(pts) + "Z", w, h };
}

/** A hand-drawn ring round something: lopsided, a little spiral, and it overshoots where it began. */
export function ring(w, h, seed) {
  const r = random(seed);
  const cx = w / 2, cy = h / 2;
  const a1 = 0.06 + r() * 0.07, a2 = 0.05 + r() * 0.06, a3 = 0.03 + r() * 0.04;
  const p1 = r() * 6.28, p2 = r() * 6.28, p3 = r() * 6.28;
  const turn = 1.16 + r() * 0.08, start = r() * 6.28;
  const pts = [];
  const steps = 26;
  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * turn;
    const th = start + t * Math.PI * 2;
    const lump = 1 + a1 * Math.sin(th + p1) + a2 * Math.sin(2 * th + p2) + a3 * Math.sin(3 * th + p3) + (t - 0.6) * 0.07;
    pts.push([cx + Math.cos(th) * (w / 2) * lump, cy + Math.sin(th) * (h / 2) * lump * (0.92 + 0.1 * Math.cos(th + p2))]);
  }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[Math.max(0, i - 1)], p1b = pts[i], p2b = pts[i + 1], p3b = pts[Math.min(pts.length - 1, i + 2)];
    d += `C${f(p1b[0] + (p2b[0] - p0[0]) / 6)} ${f(p1b[1] + (p2b[1] - p0[1]) / 6)} ${f(p2b[0] - (p3b[0] - p1b[0]) / 6)} ${f(p2b[1] - (p3b[1] - p1b[1]) / 6)} ${f(p2b[0])} ${f(p2b[1])}`;
  }
  return { open: d, closed: d, w, h };
}

function ensureSvg(el, cls) {
  let svg = el.querySelector(`:scope > svg.${cls}`);
  if (!svg) {
    svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", `${cls} ink-shape`);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    el.insertBefore(svg, el.firstChild);
  }
  return svg;
}

/**
 * Gives an element a lumpy pen outline (and a paper fill, so what's behind it is covered).
 * Redrawn when the element's size changes. `clip` elements are cut to the same lumpy shape.
 */
export function outline(el, { seed = 1, pen = 2.6, fill = true, stroke = true, kind = "lump", clip = [], amp, corner, cut } = {}) {
  el.classList.add("inked");
  const svg = ensureSvg(el, "ink-shape-svg");
  let lastW = 0, lastH = 0;
  const draw = () => {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (!w || !h || (Math.abs(w - lastW) < 2 && Math.abs(h - lastH) < 2)) return;
    lastW = w; lastH = h;
    svg.replaceChildren();
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.setAttribute("preserveAspectRatio", "none");
    const shape = kind === "ring" ? ring(w, h, seed) : lump(w, h, seed, { amp, corner, cut });
    if (fill) {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", shape.closed);
      p.setAttribute("class", "fill");
      svg.appendChild(p);
    }
    clip.forEach((c) => { c.style.clipPath = `path("${shape.closed}")`; });
    if (stroke) window.Scribble.mount(svg, { d: shape.open, w, h }, { seed, width: pen, tremor: 0.8, size: [w, h], aspect: "none", color: "currentColor" });
    // the svg fills the element, so while a window is being resized the old outline just
    // stretches; the pen keeps its width
    svg.querySelectorAll("path").forEach((pth) => pth.setAttribute("vector-effect", "non-scaling-stroke"));
  };
  draw();
  // redrawn once the size stops changing: redrawing on every frame of a resize is what stuttered
  let timer = 0;
  new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(draw, RESIZE_SETTLE_MS); }).observe(el);
  return draw;
}

/** Mounts one of the app's doodles into an svg element, drawn at the svg's CSS size. */
export function doodle(svg, name, { seed = 1, pen = 2.4, tremor = 0.9, color = "currentColor", fillBody = null, aspect = "xMidYMid meet", crop = false } = {}) {
  const box = svg.getBoundingClientRect();
  const D = typeof name === "string" ? window.SCRIBBLE_DOODLES[name] : name;
  if (fillBody) {
    const body = document.createElementNS(NS, "path");
    body.setAttribute("d", window.SCRIBBLE_DOODLES[fillBody].d);
    body.setAttribute("class", "fill");
    svg.setAttribute("viewBox", `0 0 ${D.w} ${D.h}`);
    svg.setAttribute("preserveAspectRatio", aspect);
    svg.appendChild(body);
  }
  window.Scribble.mount(svg, name, { seed, width: pen, tremor, size: [box.width || D.w, box.height || D.h], aspect, color });
  if (aspect === "none") {
    // stretched on purpose: keep the pen the same width everywhere
    svg.querySelectorAll(".scribble-hand path").forEach((pth) => { pth.setAttribute("vector-effect", "non-scaling-stroke"); pth.setAttribute("stroke-width", String(pen)); });
  }
  if (crop) {
    // show only what is drawn, and keep the pen the width asked for at the size it is shown
    const bb = svg.getBBox();
    svg.setAttribute("viewBox", `${bb.x - 3} ${bb.y - 3} ${bb.width + 6} ${bb.height + 6}`);
    const scale = Math.min(box.width / (bb.width + 6), box.height / (bb.height + 6)) || 1;
    svg.querySelectorAll(".scribble-hand path").forEach((pth) => pth.setAttribute("stroke-width", String(pen / scale)));
  }
  return svg;
}

export function newSvg(parent, cls = "") {
  const svg = document.createElementNS(NS, "svg");
  if (cls) svg.setAttribute("class", cls);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  parent.appendChild(svg);
  return svg;
}

/** A doodle placed inside a bigger drawing, in that drawing's own units. `px` is how many screen pixels one unit is. */
export function doodleAt(parent, name, { x = 0, y = 0, w, h, px = 1, seed = 1, pen = 3, tremor = 0.9, aspect = "xMidYMid meet", cls = "" }) {
  const D = typeof name === "string" ? window.SCRIBBLE_DOODLES[name] : name;
  const inner = document.createElementNS(NS, "svg");
  inner.setAttribute("x", x); inner.setAttribute("y", y);
  inner.setAttribute("width", w ?? D.w); inner.setAttribute("height", h ?? D.h);
  if (cls) inner.setAttribute("class", cls);
  parent.appendChild(inner);
  const size = [(w ?? D.w) * px, (h ?? D.h) * px];
  window.Scribble.mount(inner, name, { seed, width: pen, tremor, size, aspect, color: "currentColor" });
  if (aspect === "none") {
    inner.querySelectorAll(".scribble-hand path").forEach((pth) => { pth.setAttribute("vector-effect", "non-scaling-stroke"); pth.setAttribute("stroke-width", String(pen)); });
  }
  return inner;
}

/** A long, slightly sagging hand-drawn line, as a path in a w x h box: a washing line, a desk, a rod. */
export function sagPath(w, h, seed, sag = 0.6) {
  const r = random(seed);
  const y0 = h * (0.15 + r() * 0.15), y1 = h * (0.15 + r() * 0.2);
  const dip = h * sag * (0.7 + r() * 0.5);
  const x1 = w * (0.3 + r() * 0.08), x2 = w * (0.62 + r() * 0.1);
  return `M0 ${f(y0)} C${f(x1)} ${f(y0 + dip)} ${f(x2)} ${f(y1 + dip * 1.1)} ${f(w)} ${f(y1)}`;
}
