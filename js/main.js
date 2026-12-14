import { reduced, outline, doodle, newSvg, lump } from "./ink.js";
import { now, mothTime, words } from "./clock.js";
import * as sound from "./sound.js";
import { createPhone } from "./phone.js";
import { startStars } from "./stars.js";
import { initScenes, drawOn } from "./scenes.js";
import { setupBelow } from "./below.js";

const root = document.documentElement;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const NS = "http://www.w3.org/2000/svg";
history.scrollRestoration = "manual";

const t = now();
if (reduced) root.classList.add("still-page");

/* ---------- whose clock: only a light touch ---------- */
$("#clock-text").textContent = `it's ${words(t)} where you are.${mothTime(t.h) ? " the moth is up too." : ""}`;
const moth = $("#moth");
if (mothTime(t.h)) moth.hidden = false;

/* ---------- the little drawn things: the app's own doodles, redrawn by the three hands ---------- */
function drawChrome() {
  doodle($(".logo-moon"), "heroMoonOnly", { seed: 5, pen: 2.6, crop: true });

  const snd = $("#sound");
  doodle($(".sound-art"), "speaker", { seed: 10, pen: 2.6 });
  doodle(newSvg(snd, "sound-marks"), "soundMarks", { seed: 11, pen: 2.6 });
  doodle(newSvg(snd, "sound-strike"), { d: "M3 3 C8 7 14 13 21 19 M4 4 C10 8 15 12 20 18", w: 24, h: 22 }, { seed: 12, pen: 2.8 });
  const marks = snd.querySelector(".sound-marks");
  Object.assign(marks.style, { position: "absolute", right: "2px", top: "12px", width: "12px", height: "24px", opacity: "0" });

  // the tag: a lumpy luggage tag with the hole cut out, hanging on a string
  outline($(".tag-body"), { seed: 7, cut: true, amp: 0.1, corner: 0.34, pen: 3 });
  const str = $(".tag-string");
  str.setAttribute("viewBox", "0 0 12 40");
  window.Scribble.mount(str, { d: "M6 -2 C2 8 10 16 5 25 C3 31 8 35 6 42", w: 12, h: 40 }, { seed: 6, width: 3, tremor: 0.5, size: [12, 40], aspect: "none", color: "currentColor" });

  // the moon that rides down the night
  doodle($("#nc-moon"), "moonSmall", { seed: 3, pen: 2.4, crop: true });
  const line = $("#nc-line");
  line.setAttribute("viewBox", "0 0 6 400");
  window.Scribble.mount(line, { d: "M3 0 C1 60 5 120 3 200 C1 280 5 340 3 400", w: 6, h: 400 }, { seed: 8, width: 2.6, tremor: 0.5, size: [6, 400], aspect: "none", color: "currentColor" });

  // the moth, from the app's moth parts
  const msvg = moth.querySelector("svg");
  msvg.setAttribute("viewBox", "-2 -12 70 50");
  const part = (name, x, y, w, h, flip, cls) => {
    const g = document.createElementNS(NS, "g");
    if (cls) g.setAttribute("class", cls);
    const inner = document.createElementNS(NS, "svg");
    inner.setAttribute("x", x); inner.setAttribute("y", y); inner.setAttribute("width", w); inner.setAttribute("height", h);
    if (flip) g.setAttribute("transform", "translate(66 0) scale(-1 1)");
    g.appendChild(inner); msvg.appendChild(g);
    doodle(inner, name, { seed: 120 + x, pen: 1.8, tremor: 0.5 });
  };
  part("mothWing", 3, 2, 29, 31, false, "wing wing-l");
  part("mothWing", 3, 2, 29, 31, true, "wing wing-r");
  part("mothBody", 26, 0, 14, 34, false);
  part("mothFeelers", 18, -10, 30, 14, false);

  // hand-drawn underlines under the little labels
  $$(".kicker").forEach((k, i) => {
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("class", "kick-line"); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    k.appendChild(s); k.classList.add("drawn");
    doodle(s, "underline", { seed: 40 + i, pen: 2.4, aspect: "none" });
  });

  // tape that straddles the picture's edge, solid
  $$(".tape").forEach((s, i) => doodle(s, "tape", { seed: 60 + i, pen: 2.2, fillBody: "tapeBody", aspect: "none" }));

  // the curtain rod: one wobbly pen line with a knob at each end
  const rod = $(".rod");
  rod.setAttribute("viewBox", "0 0 400 24");
  window.Scribble.mount(rod, { d: "M2 13 C60 10 140 15 200 12 C260 9 340 14 398 11 M-6 8 C-10 13 -4 19 2 16 C7 13 4 6 -2 8 M402 7 C397 10 400 18 406 15 C411 12 408 5 402 7", w: 400, h: 24 }, { seed: 71, width: 4, tremor: 0.8, size: [400, 24], aspect: "none", color: "currentColor" });

}

/* the morning window behind the phone at the end */
function drawDayWindow() {
  doodle($(".dw-frame"), "window", { seed: 90, pen: 3 });
  doodle($(".dw-sun"), "weatherSun", { seed: 91, pen: 3, crop: true });
  doodle($(".dw-rays"), "windowRays", { seed: 92, pen: 2.6 });
}

/* accents: a few stars and z's drawn on top of the pictures, boiling like the app's */
function drawAccents() {
  const put = (host, name, css, seed, cls = "") => {
    const el = $(host); if (!el) return;
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("class", `acc ${cls}`); s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    Object.assign(s.style, css);
    el.appendChild(s);
    doodle(s, name, { seed, pen: 2.2, crop: name !== "zzz" });
  };
  put("#hero", "star", { left: "12%", top: "26%", width: "34px", height: "34px" }, 201, "acc-wide");
  put("#hero", "star", { right: "9%", top: "21%", width: "26px", height: "26px" }, 202);
  put("#hero", "star", { left: "46%", top: "58%", width: "22px", height: "22px" }, 203);
  put("#calls .stage", "star", { right: "10%", top: "17%", width: "28px", height: "28px" }, 204);
  put("#talks .stage", "star", { right: "6%", top: "14%", width: "30px", height: "30px" }, 205);
  put("#draws .stage", "zzz", { right: "6%", bottom: "9%", width: "56px", height: "45px" }, 206, "acc-pale");
}

/* the pen outline of the drawing, two passes, so it can be drawn on as you scroll */
function drawPenline() {
  const frame = $(".frame"), svg = $("#penline");
  const draw = () => {
    const w = frame.clientWidth, h = frame.clientHeight;
    if (!w || !h) return;
    svg.replaceChildren();
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const a = lump(w, h, 31, { amp: 0.018, corner: 0.05, inset: 4 }), b = lump(w, h, 32, { amp: 0.03, corner: 0.06, inset: 10 });
    window.Scribble.mount(svg, { d: a.open + " " + b.open, w, h }, { seed: 31, width: 3.4, tremor: 0.9, size: [w, h], aspect: "none", color: "currentColor" });
  };
  draw();
  let timer = 0;
  new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(draw, 150); }).observe(frame);
  outline($(".frame-pic"), { seed: 33, fill: false, stroke: false, amp: 0.02, corner: 0.05, inset: 4, clip: $$(".frame-pic img") });
}

/* ---------- boot ---------- */
function boot() {
  try {
    drawChrome();
    drawAccents();
    drawPenline();
    drawDayWindow();
    setupBelow();

    // the call: the handset comes up as you scroll (or you pick it up yourself)
    const whisper = $("#whisper");
    const phoneApi = createPhone($("#phone"), {
      onPickUp() { sound.stopRing(); sound.play("pick", 0.7); whisper.textContent = "hello? it's late. how was your day?"; },
      onClunk() { sound.play("clunk", 0.8); },
    });
    const note = $("#desk-note");
    const phone2 = createPhone($("#phone2"), {
      onPickUp() {
        sound.play("pick", 0.7);
        note.textContent = "good morning. it rings again tonight.";
        setTimeout(() => phone2.hangUp().then(() => { phone2.reset(); phone2.quiet(); }), 2600);
      },
      onClunk() { sound.play("clunk", 0.8); },
    });
    phone2.quiet();

    // sound: off until asked
    const snd = $("#sound");
    snd.addEventListener("click", () => { sound.set(!sound.isOn()); if (sound.isOn()) sound.play("click", 0.5); });
    sound.onChange((on) => {
      snd.setAttribute("aria-pressed", String(on));
      snd.setAttribute("aria-label", on ? "sound is on. tap to turn it off" : "sound is off. tap to turn it on");
      snd.classList.toggle("on", on);
      snd.querySelector(".sound-marks").style.opacity = on ? "1" : "0";
    });

    // the night clock
    const timeEl = $("#nc-time"), moonEl = $("#nc-moon");
    const onClock = ({ time, day }) => {
      timeEl.textContent = time;
      if (day !== undefined && moonEl.dataset.day !== String(day)) {
        moonEl.dataset.day = String(day);
        moonEl.replaceChildren();
        doodle(moonEl, day ? "weatherSun" : "moonSmall", { seed: 3, pen: 2.4, crop: true });
      }
    };

    startStars($("#stars"), { still: reduced });
    if (!reduced) {
      const shown = initScenes({ phone: $("#phone"), phoneApi, onClock, sound });
      if (shown) root.classList.add("fly");
    } else {
      // reduced motion: no scroll show, but the header still turns to ink over the cream sections
      $("#nightclock").hidden = true;
      const cream = new Set();
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => (e.isIntersecting ? cream.add(e.target) : cream.delete(e.target)));
        root.classList.toggle("on-cream", cream.size > 0);
      }, { rootMargin: "-48px 0px -90% 0px" });
      $$(".cream").forEach((el) => io.observe(el));
    }
  } catch (err) {
    console.error("inksomnia: the show could not start, the plain page is still here", err);
    root.classList.remove("fly");
  }
}

if (window.Scribble && window.SCRIBBLE_DOODLES) {
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(boot);
}
