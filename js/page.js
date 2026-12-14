// The inner pages (pricing, faq, about, wind-down and the three alternative pages): the same pen as the home page, reused from
// ink.js and below.js. Everything here is plain HTML first; this only draws the hand-made parts.
import { outline, doodle } from "./ink.js";
import { setupBelow } from "./below.js";

const NS = "http://www.w3.org/2000/svg";
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

/** The header: the app's moon beside the name, and the luggage tag on its string. */
function drawHeader() {
  doodle($(".logo-moon"), "heroMoonOnly", { seed: 5, pen: 2.6, crop: true });
  outline($(".tag-body"), { seed: 7, amp: 0.06, corner: 0.3, pen: 3 });
  const str = $(".tag-string");
  str.setAttribute("viewBox", "0 0 12 40");
  window.Scribble.mount(str, { d: "M6 -2 C2 8 10 16 5 25 C3 31 8 35 6 42", w: 12, h: 40 }, { seed: 6, width: 3, tremor: 0.5, size: [12, 40], aspect: "none", color: "currentColor" });
}

/** A hand-drawn underline under every small label. */
function drawKickers() {
  $$(".kicker").forEach((k, i) => {
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("class", "kick-line"); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    k.appendChild(s); k.classList.add("drawn");
    doodle(s, "underline", { seed: 40 + i, pen: 2.4, aspect: "none" });
  });
}

/** Any <svg data-doodle="name"> becomes that doodle of the app's, drawn at the size css gives it. */
function drawMarks() {
  $$("svg[data-doodle]").forEach((svg, i) => {
    const { doodle: name, seed, pen, crop, fill } = svg.dataset;
    doodle(svg, name, { seed: Number(seed) || 150 + i, pen: Number(pen) || 2.6, crop: crop === "1", fillBody: fill || null, aspect: fill ? "none" : "xMidYMid meet" });
  });
}

/** The long hand-drawn line down the side of the night on the about page. */
function drawNightLine() {
  const rule = $(".nl-rule");
  if (!rule) return;
  rule.setAttribute("viewBox", "0 0 30 400");
  rule.setAttribute("preserveAspectRatio", "none");
  window.Scribble.mount(rule, { d: "M15 0 C11 60 19 120 15 200 C11 280 19 340 15 400", w: 30, h: 400 }, { seed: 8, width: 2.8, tremor: 0.6, size: [30, 400], aspect: "none", color: "currentColor" });
  rule.querySelectorAll(".scribble-hand path").forEach((p) => { p.setAttribute("vector-effect", "non-scaling-stroke"); p.setAttribute("stroke-width", "2.8"); });
}

function drawBoxes() {
  $$(".plan").forEach((el, i) => outline(el, { seed: 300 + i, amp: 0.05, corner: 0.14, pen: 3.4 }));
  $$(".q").forEach((el, i) => outline(el, { seed: 320 + i, amp: 0.07, corner: 0.34, pen: 3 }));
  $$(".vs-cell.us").forEach((el, i) => outline(el, { seed: 340 + i, amp: 0.05, corner: 0.14, pen: 3 }));
  $$(".nt").forEach((el, i) => outline(el, { seed: 380 + i, amp: 0.06, corner: 0.2, pen: 2.8 }));
  $$(".sheet .paper").forEach((el, i) => outline(el, { seed: 400 + i, amp: 0.04, corner: 0.1, pen: 3 }));
  $$(".vs-rule").forEach((s, i) => doodle(s, "underline", { seed: 360 + i, pen: 2.4, aspect: "none" }));
  $$(".taped .tape").forEach((s, i) => doodle(s, "tape", { seed: 60 + i, pen: 2.2, fillBody: "tapeBody", aspect: "none" }));
  $$(".plan .tape").forEach((s, i) => doodle(s, "tape", { seed: 66 + i, pen: 2.2, fillBody: "tapeBody", aspect: "none" }));
}

export function boot() {
  try {
    drawHeader();
    drawKickers();
    drawMarks();
    drawNightLine();
    drawBoxes();
    setupBelow();
  } catch (err) {
    console.error("inksomnia: the pen could not start, the plain page is still here", err);
  }
}

if (window.Scribble && window.SCRIBBLE_DOODLES) {
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(boot);
}
