// The big telephone: the app's own drawings (body, handset, ring marks), the handset on a real
// coiled cord. It shakes while it rings. Drag the handset off the cradle, or click it, and it
// springs up with a little overshoot while the cord stretches and wobbles.
import { reduced, doodleAt } from "./ink.js";
import { Rope } from "./rope.js";

const NS = "http://www.w3.org/2000/svg";
const VIEW = [-8, -30, 160, 136];          // what the stage shows, in the doodles' own units
const PIVOT = [62, 32];                     // the handset's middle, resting on the dome
const ANCHOR = [105, 95];                   // where the cord leaves the phone
const ATTACH = [93, 42];                    // where the cord joins the handset, at rest
const REST = { dx: 0, dy: 0, rot: 0 };
const LIFT = { dx: -22, dy: -15, rot: -27 };
const CORD = 104;                           // the most the cord will stretch to, in the same units
const FLOOR = 104;                          // the desk
const BOIL_MS = 120;

/** A solid shape under a drawing, so what's behind the phone (the lamp's light, the desk line)
 *  doesn't show through it. `d` is the drawing's own closed outline. */
function solid(inner, d) {
  const p = document.createElementNS(NS, "path");
  p.setAttribute("d", d);
  p.setAttribute("class", "fill");
  inner.insertBefore(p, inner.firstChild);
}
const outlineOf = (name) => window.SCRIBBLE_DOODLES[name].d.split(/(?=M)/)[0];

const rotate = ([x, y], deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [x * c - y * s, x * s + y * c];
};

export function createPhone(svg, { onPickUp, onClunk } = {}) {
  const state = { mode: "ring", ...REST, vx: 0, vy: 0, vr: 0, drag: null, target: REST };
  let rope = null, shake, cordPath, handsetG, hitRect, handsetInner, marksG, px = 1, awake = true;
  let lastT = 0, acc = 0, lastFrame = -1, running = false, visible = true;

  const attachWorld = () => {
    const [rx, ry] = rotate([ATTACH[0] - PIVOT[0], ATTACH[1] - PIVOT[1]], state.rot);
    return [PIVOT[0] + state.dx + rx, PIVOT[1] + state.dy + ry];
  };

  function build() {
    svg.replaceChildren();
    svg.setAttribute("viewBox", VIEW.join(" "));
    px = svg.getBoundingClientRect().width / VIEW[2] || 3;
    const pen = Math.max(2.6, Math.min(4.6, px * 0.8));
    // the desk the phone stands on
    doodleAt(svg, "doubleUnderline", { x: VIEW[0] - 4, y: 97, w: VIEW[2] + 8, h: 9, px, pen: pen * 0.85, seed: 4, aspect: "none" });
    shake = document.createElementNS(NS, "g");
    shake.setAttribute("class", "shake");
    svg.appendChild(shake);
    solid(doodleAt(shake, "telephoneBody", { px, pen, seed: 2 }), outlineOf("telephoneBody"));
    cordPath = document.createElementNS(NS, "path");
    cordPath.setAttribute("class", "cord");
    cordPath.setAttribute("stroke-width", String(pen));
    shake.appendChild(cordPath);
    handsetG = document.createElementNS(NS, "g");
    handsetG.setAttribute("class", "handset-g");
    handsetG.setAttribute("tabindex", "0");
    handsetG.setAttribute("role", "button");
    handsetG.setAttribute("aria-label", "the handset. press enter to pick up, or drag it up");
    shake.appendChild(handsetG);
    handsetInner = doodleAt(handsetG, "telephoneHandset", { px, pen, seed: 3 });
    solid(handsetInner, outlineOf("telephoneHandset"));
    hitRect = document.createElementNS(NS, "rect");
    hitRect.setAttribute("class", "hit");
    ["x:4", "y:10", "width:112", "height:44"].forEach((kv) => { const [k, v] = kv.split(":"); hitRect.setAttribute(k, v); });
    handsetG.appendChild(hitRect);
    marksG = document.createElementNS(NS, "g");
    marksG.setAttribute("class", "marks");
    shake.appendChild(marksG);
    doodleAt(marksG, "ringMarks", { px, pen, seed: 6 });
    if (state.mode === "ring" && !reduced) shake.classList.add("ringing");
    svg.classList.toggle("up", state.mode === "up");
    rope = new Rope(ANCHOR, attachWorld(), 70);
    rope.floor = FLOOR;
    for (let i = 0; i < 260; i += 1) rope.step(ANCHOR, attachWorld());
    bind();
    draw(true);
  }

  // ---- pointer, touch and keys
  function toUnits(e) {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    return [p.x, p.y];
  }
  function bind() {
    hitRect.addEventListener("pointerdown", (e) => {
      if (state.mode === "down") return;
      e.preventDefault();
      hitRect.setPointerCapture(e.pointerId);
      const [ux, uy] = toUnits(e);
      state.drag = { sx: e.clientX, sy: e.clientY, moved: false, gx: ux - (PIVOT[0] + state.dx), gy: uy - (PIVOT[1] + state.dy) };
      handsetG.classList.add("dragging");
      awake = true;
    });
    hitRect.addEventListener("pointermove", (e) => {
      const d = state.drag;
      if (!d) return;
      if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 7) d.moved = true;
      if (!d.moved) return;
      const [ux, uy] = toUnits(e);
      const dx = ux - d.gx - PIVOT[0], dy = uy - d.gy - PIVOT[1];
      state.target = { dx, dy, rot: Math.max(-38, Math.min(8, -dy * 0.9 + dx * 0.15)) };
    });
    const release = (e) => {
      const d = state.drag;
      if (!d) return;
      state.drag = null;
      handsetG.classList.remove("dragging");
      if (e.type === "pointercancel") { state.target = state.mode === "up" ? LIFT : REST; return; }
      if (!d.moved || state.target.dy < -9) { if (state.mode === "ring") pickUp(); else state.target = LIFT; }
      state.target = state.mode === "up" ? LIFT : REST;
    };
    hitRect.addEventListener("pointerup", release);
    hitRect.addEventListener("pointercancel", release);
    hitRect.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
    handsetG.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && state.mode === "ring") { e.preventDefault(); pickUp(); }
    });
  }

  // ---- states
  function pickUp() {
    if (state.mode !== "ring") return;
    state.mode = "up";
    state.target = LIFT;
    awake = true;
    shake.classList.remove("ringing");
    svg.classList.add("up");
    svg.setAttribute("aria-label", "the handset is up. the call is on.");
    onPickUp?.();
  }
  function hangUp() {
    return new Promise((resolve) => {
      state.mode = "down";
      state.target = REST;
      state.drag = null;
      awake = true;
      svg.classList.remove("up");
      let clunked = false;
      const watch = () => {
        if (!clunked && state.dy > -2.5 && state.vy >= 0) { clunked = true; onClunk?.(); setTimeout(resolve, 450); return; }
        if (!clunked) requestAnimationFrame(watch);
      };
      if (reduced) { Object.assign(state, REST, { vx: 0, vy: 0, vr: 0 }); clunked = true; onClunk?.(); resolve(); return; }
      watch();
    });
  }
  function reset() {
    state.mode = "ring";
    state.target = REST;
    awake = true;
    svg.classList.remove("up");
    svg.setAttribute("aria-label", "a ringing telephone. pick up the handset by dragging it, or press it.");
    if (!reduced) shake?.classList.add("ringing");
  }
  function quiet() { shake?.classList.remove("ringing"); }

  // ---- motion
  function physics(h) {
    const t = state.target;
    const k = state.drag?.moved ? 520 : 190, c = state.drag?.moved ? 34 : 12.5;
    for (const [pos, vel, key] of [["dx", "vx", "dx"], ["dy", "vy", "dy"], ["rot", "vr", "rot"]]) {
      const a = k * (t[key] - state[pos]) - c * state[vel];
      state[vel] += a * h;
      state[pos] += state[vel] * h;
    }
    // the cord only reaches so far: the handset can't leave it behind
    const reach = CORD;
    let w = attachWorld();
    let dist = Math.hypot(w[0] - ANCHOR[0], w[1] - ANCHOR[1]);
    if (dist > reach) {
      const nx = (w[0] - ANCHOR[0]) / dist, ny = (w[1] - ANCHOR[1]) / dist;
      state.dx -= nx * (dist - reach); state.dy -= ny * (dist - reach);
      const vn = state.vx * nx + state.vy * ny;
      if (vn > 0) { state.vx -= nx * vn * 1.3; state.vy -= ny * vn * 1.3; }
      w = attachWorld();
    }
    rope.step(ANCHOR, w);
  }

  function draw(force) {
    const frame = Math.floor(performance.now() / BOIL_MS);
    if (!force && !awake && frame === lastFrame) return;
    lastFrame = frame;
    const w = attachWorld();
    const taut = Math.max(0, Math.hypot(w[0] - ANCHOR[0], w[1] - ANCHOR[1]) / CORD - 0.55) / 0.45;
    cordPath.setAttribute("d", rope.path(reduced ? 0 : frame, { taut }));
    handsetG.setAttribute("transform", `translate(${state.dx.toFixed(2)} ${state.dy.toFixed(2)}) rotate(${state.rot.toFixed(2)} ${PIVOT[0]} ${PIVOT[1]})`);
  }

  function tick(t) {
    if (!running) return;
    requestAnimationFrame(tick);
    if (!visible || document.hidden) { lastT = t; return; }
    const dt = Math.min(0.05, (t - lastT) / 1000 || 0);
    lastT = t;
    acc += dt;
    while (acc >= 1 / 60) { if (awake) physics(1 / 60); acc -= 1 / 60; }
    if (awake) {
      const still = Math.abs(state.vx) + Math.abs(state.vy) + Math.abs(state.vr) < 0.05
        && Math.abs(state.dy - state.target.dy) < 0.05 && !state.drag && rope.motion() < 0.04;
      if (still) awake = false;
    }
    draw(false);
  }
  function start() {
    if (running) return;
    running = true;
    requestAnimationFrame((t) => { lastT = t; tick(t); });
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(svg);
  }

  build();
  start();
  let resizeTimer = 0, lastWidth = svg.getBoundingClientRect().width;
  new ResizeObserver(() => {
    const w = svg.getBoundingClientRect().width;
    if (Math.abs(w - lastWidth) < 4) return;
    lastWidth = w;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(build, 150);
  }).observe(svg);

  return { pickUp, hangUp, reset, quiet, get mode() { return state.mode; }, get state() { return state; }, el: () => svg };
}
