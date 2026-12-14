// The rest of the page. It is all real HTML already; this only adds the pen: lumpy frames,
// washing lines that sway and slide with momentum, margin arrows.
import { reduced, outline, doodle, doodleAt, sagPath, random } from "./ink.js";

const NS = "http://www.w3.org/2000/svg";

/** A washing line along a scrolling track: a sagging pen line, a peg on each item, items that sway. */
function washingLine(scroller) {
  const track = scroller.querySelector(".track");
  const items = [...track.querySelectorAll(".peg-item")];
  let art = track.querySelector(":scope > svg.lineart");
  if (!art) {
    art = document.createElementNS(NS, "svg");
    art.setAttribute("class", "lineart");
    art.setAttribute("aria-hidden", "true");
    track.insertBefore(art, track.firstChild);
  }
  const draw = () => {
    art.replaceChildren();
    const w = track.scrollWidth, h = 70;
    art.setAttribute("width", w); art.setAttribute("height", h); art.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const d = sagPath(w, h, 11, 0.22) + " " + sagPath(w, h, 12, 0.2);
    window.Scribble.mount(art, { d, w, h }, { seed: 4, width: 4, tremor: 1.1, size: [w, h], aspect: "none", color: "currentColor" });
    // where the line is, under each item: the peg goes there
    const probe = document.createElementNS(NS, "path");
    probe.setAttribute("d", sagPath(w, h, 11, 0.22));
    art.appendChild(probe);
    const total = probe.getTotalLength();
    items.forEach((it, i) => {
      const cx = it.offsetLeft + it.offsetWidth / 2;
      let lo = 0, hi = total;
      for (let k = 0; k < 18; k += 1) { const mid = (lo + hi) / 2; if (probe.getPointAtLength(mid).x < cx) lo = mid; else hi = mid; }
      const y = probe.getPointAtLength(lo).y;
      it.style.setProperty("--line-y", `${y.toFixed(1)}px`);
      let peg = it.querySelector(":scope > svg.peg");
      if (!peg) { peg = document.createElementNS(NS, "svg"); peg.setAttribute("class", "peg"); peg.setAttribute("aria-hidden", "true"); it.insertBefore(peg, it.firstChild); }
      peg.replaceChildren();
      doodle(peg, "peg", { seed: 30 + i, pen: 2.6 });
    });
    probe.remove();
  };
  draw();
  new ResizeObserver(() => { clearTimeout(draw.t); draw.t = setTimeout(draw, 120); }).observe(track);

  // sway, and a swing when touched
  items.forEach((it, i) => {
    it.style.setProperty("--sway-delay", `${(-i * 0.9).toFixed(2)}s`);
    it.style.setProperty("--sway-time", `${(4.6 + (i % 3) * 0.7).toFixed(2)}s`);
    const swing = () => { it.classList.remove("swing"); void it.offsetWidth; it.classList.add("swing"); };
    it.addEventListener("pointerenter", swing);
    it.addEventListener("pointerdown", swing);
  });

  // drag the line sideways with a mouse, and let it coast; fingers swipe it natively
  let drag = null, coast = 0;
  scroller.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    cancelAnimationFrame(coast);
    drag = { x: e.clientX, left: scroller.scrollLeft, last: e.clientX, t: performance.now(), v: 0, moved: false };
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 5) { drag.moved = true; scroller.classList.add("dragging"); }
    if (!drag.moved) return;
    const now = performance.now();
    drag.v = (drag.last - e.clientX) / Math.max(1, now - drag.t);
    drag.last = e.clientX; drag.t = now;
    scroller.scrollLeft = drag.left - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!drag) return;
    const d = drag; drag = null;
    scroller.classList.remove("dragging");
    if (!d.moved) return;
    scroller.addEventListener("click", (e) => e.preventDefault(), { capture: true, once: true });
    let v = d.v * 16;
    const glide = () => {
      scroller.scrollLeft += v; v *= 0.94;
      if (Math.abs(v) > 0.4) coast = requestAnimationFrame(glide);
    };
    if (!reduced) coast = requestAnimationFrame(glide);
  });
  scroller.addEventListener("dragstart", (e) => e.preventDefault());
}

export function setupBelow() {
  document.querySelectorAll(".block .pic").forEach((el, i) => {
    outline(el, { seed: 40 + i, fill: false, clip: [...el.querySelectorAll("img")], amp: 0.022, corner: 0.08, pen: 3.4, inset: 3 });
  });
  document.querySelectorAll(".name").forEach((el, i) => outline(el, { seed: 80 + i, amp: 0.14, corner: 0.5, pen: 2.8 }));
  document.querySelectorAll(".slip").forEach((el, i) => outline(el, { seed: 60 + i, amp: 0.05, corner: 0.16, pen: 3.4 }));
  const circled = document.querySelector(".circled");
  if (circled) outline(circled, { seed: 77, kind: "ring", fill: false, pen: 4 });
  document.querySelectorAll(".block .note-arrow").forEach((el, i) => doodle(el, "arrowRight", { seed: 130 + i, pen: 2.8 }));
  document.querySelectorAll(".btn").forEach((b, i) => outline(b, { seed: 20 + i, amp: 0.13, corner: 0.5, pen: 3.4 }));
  document.querySelectorAll(".line-scroll").forEach(washingLine);
}
