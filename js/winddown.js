// The wind-down page: a slow drawn breath (in 4, hold, out 6) and three sleep sounds made live
// in Web Audio, ported from the app. Nothing plays until the visitor taps.
import { reduced, outline, ring } from "./ink.js";
import { startStars } from "./stars.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

/* ---------- the breath ---------- */
const BREATH = [
  { name: "in", words: "breathe in", ms: 4000 },
  { name: "hold", words: "hold", ms: 2000 },
  { name: "out", words: "breathe out", ms: 6000 },
];
const CYCLE_MS = BREATH.reduce((sum, p) => sum + p.ms, 0);
const SMALLEST = 0.68, LARGEST = 0.94;
const RING_BOX = 400;

/** Which part of the breath it is at `ms` into the cycle, and how many whole seconds into it. */
function phaseAt(ms) {
  let left = ms % CYCLE_MS;
  for (const phase of BREATH) {
    if (left < phase.ms) return { phase, second: Math.floor(left / 1000) + 1 };
    left -= phase.ms;
  }
  return { phase: BREATH[0], second: 1 };
}

function drawBreathShape() {
  const svg = $("#breath-art"), guide = $("#breath-guide");
  const box = RING_BOX, side = box * 0.9, shift = `translate(${(box - side) / 2} ${(box - side) / 2})`;
  // a lopsided hand-drawn loop that overshoots where it began, twice, by two hands
  const a = ring(side, side, 17), b = ring(side, side, 29);
  svg.setAttribute("viewBox", `0 0 ${box} ${box}`);
  window.Scribble.mount(svg, { d: a.open + " " + b.open, w: box, h: box }, { seed: 17, width: 5, tremor: 1, size: [box, box], aspect: "xMidYMid meet", color: "currentColor" });
  svg.querySelectorAll(".scribble-hand").forEach((h) => h.setAttribute("transform", shift));
  // a faint fill, so the loop reads as something that fills with air
  const fill = document.createElementNS("http://www.w3.org/2000/svg", "path");
  fill.setAttribute("d", a.closed);
  fill.setAttribute("class", "fillring");
  fill.setAttribute("transform", shift);
  svg.insertBefore(fill, svg.firstChild);
  // the size it grows to: a faint, loose loop
  const g = ring(box * 0.96, box * 0.96, 41);
  guide.setAttribute("viewBox", `0 0 ${box} ${box}`);
  window.Scribble.mount(guide, { d: g.open, w: box, h: box }, { seed: 41, width: 2.6, tremor: 0.8, size: [box, box], aspect: "xMidYMid meet", color: "currentColor" });
  guide.querySelectorAll(".scribble-hand").forEach((h) => h.setAttribute("transform", `translate(${box * 0.02} ${box * 0.02})`));
}

function startBreathing() {
  const art = $("#breath-art"), word = $("#breath-word"), count = $("#breath-count"), toggle = $("#breath-toggle");
  let elapsed = 0, startedAt = performance.now(), running = true, shown = "";
  const anim = reduced ? null : art.animate(
    [
      { transform: `scale(${SMALLEST})`, easing: "ease-in-out" },
      { transform: `scale(${LARGEST})`, offset: BREATH[0].ms / CYCLE_MS },
      { transform: `scale(${LARGEST})`, offset: (BREATH[0].ms + BREATH[1].ms) / CYCLE_MS, easing: "ease-in-out" },
      { transform: `scale(${SMALLEST})` },
    ],
    { duration: CYCLE_MS, iterations: Infinity },
  );
  if (reduced) art.style.transform = `scale(${(SMALLEST + LARGEST) / 2})`;

  const now = () => (running ? elapsed + performance.now() - startedAt : elapsed);
  const show = () => {
    const { phase, second } = phaseAt(now());
    const key = `${phase.name}${second}`;
    if (key === shown) return;
    shown = key;
    word.textContent = phase.words;
    count.textContent = phase.name === "hold" ? `${second} of 2` : `${second} of ${phase.ms / 1000}`;
  };
  show();
  setInterval(show, 200);

  toggle.addEventListener("click", () => {
    if (running) { elapsed = now(); running = false; anim?.pause(); }
    else { startedAt = performance.now(); running = true; anim?.play(); }
    toggle.textContent = running ? "pause the breathing" : "carry on breathing";
    toggle.setAttribute("aria-pressed", String(!running));
  });
}

/* ---------- the sounds ---------- */
const PLAY_FOR_S = 45 * 60;
const FADE_IN_S = 3;
const FADE_OUT_S = 60;
const PUT_AWAY_S = 0.5;
const SAMPLE_RATE = 44100;
const NOTES = {
  rain: "rain on the window.",
  crickets: "two crickets, chirping in threes.",
  sea: "the sea, in and out.",
};
const QUIET = "tap one to start. nothing plays until you do.";

let ctx = null, loaded = null, current = null, token = 0, endTimer = 0;

function note(text) { $("#sound-note").textContent = text; }
function press(kind) { $$(".snd").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.sound === kind))); }

async function context() {
  if (!ctx) ctx = new AudioContext({ sampleRate: SAMPLE_RATE });
  if (!loaded) loaded = ctx.audioWorklet.addModule(new URL("./sleep-worklet.js", import.meta.url));
  await loaded;
  if (ctx.state !== "running") await ctx.resume();
  return ctx;
}

function putAway(sound, seconds = PUT_AWAY_S) {
  const { gain, node } = sound;
  const t = ctx.currentTime;
  gain.gain.cancelScheduledValues(t);
  gain.gain.setValueAtTime(gain.gain.value, t);
  gain.gain.linearRampToValueAtTime(0, t + seconds);
  setTimeout(() => { node.disconnect(); gain.disconnect(); }, seconds * 1000 + 100);
}

function stop() {
  clearTimeout(endTimer);
  if (current) { putAway(current); current = null; }
  press(null);
  note(QUIET);
}

async function play(kind) {
  const mine = ++token;
  if (current) { putAway(current); current = null; }
  clearTimeout(endTimer);
  press(kind);
  note("one second...");
  let audio;
  try { audio = await context(); } catch (err) {
    console.error("inksomnia: the sounds could not start", err);
    press(null);
    note("this browser can't make the sounds. the breathing still works.");
    return;
  }
  if (mine !== token) return;
  const seed = Date.now();
  const node = new AudioWorkletNode(audio, "sleep-sound", {
    numberOfInputs: 0, outputChannelCount: [1],
    processorOptions: { kind, seedLo: seed % 4294967296, seedHi: Math.floor(seed / 4294967296) },
  });
  const gain = audio.createGain();
  gain.gain.value = 0;
  node.connect(gain).connect(audio.destination);
  // the app's own timing: fades in, plays for 45 minutes, then fades away on its own
  const t = audio.currentTime;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(1, t + FADE_IN_S);
  gain.gain.setValueAtTime(1, t + PLAY_FOR_S);
  gain.gain.linearRampToValueAtTime(0, t + PLAY_FOR_S + FADE_OUT_S);
  current = { kind, node, gain };
  note(`${NOTES[kind]} it fades out on its own after 45 minutes.`);
  endTimer = setTimeout(() => { if (current && current.kind === kind) { current = null; press(null); note("it has faded away. goodnight."); audio.suspend(); } }, (PLAY_FOR_S + FADE_OUT_S) * 1000);
}

function setupSounds() {
  if (!("AudioContext" in window) || !("audioWorklet" in AudioContext.prototype)) {
    note("this browser can't make the sounds. the breathing still works.");
    $$(".snd").forEach((b) => { b.disabled = true; });
    return;
  }
  note(QUIET);
  $$(".snd").forEach((b) => b.addEventListener("click", () => {
    if (current && current.kind === b.dataset.sound) stop();
    else play(b.dataset.sound);
  }));
  // the tab is put away: the sound goes with it
  window.addEventListener("pagehide", () => { if (current) putAway(current, 0.2); });
}

function boot() {
  startStars($("#wd-sky"), { still: reduced });
  try { drawBreathShape(); } catch (err) { console.error("inksomnia: the breath could not be drawn", err); }
  $$(".snd").forEach((el, i) => outline(el, { seed: 400 + i, amp: 0.08, corner: 0.3, pen: 3.4 }));
  outline($("#breath-toggle"), { seed: 410, amp: 0.14, corner: 0.5, pen: 3 });
  startBreathing();
  setupSounds();
}

// page.js has drawn the doodles on the buttons by now; this adds the breath and the sounds
if (window.Scribble && window.SCRIBBLE_DOODLES) (document.fonts ? document.fonts.ready : Promise.resolve()).then(boot);
