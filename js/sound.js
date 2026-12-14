// Sound stays off until the visitor taps the speaker. Nothing is fetched before that.
const FILES = { ring: "ring-0", pick: "pickUp-0", scratch: "scratch-0", click: "lib-click-soft", clunk: "clunk" };
const cache = {};
let on = false;
const listeners = [];

function audio(name) {
  if (!cache[name]) { cache[name] = new Audio(`assets/sound/${FILES[name]}.mp3`); cache[name].preload = "auto"; }
  return cache[name];
}
export const isOn = () => on;
export function onChange(fn) { listeners.push(fn); }
export function set(value) { on = value; if (!on) stopRing(); listeners.forEach((fn) => fn(on)); }
export function play(name, volume = 0.6) {
  if (!on) return;
  const a = audio(name);
  a.volume = volume;
  a.currentTime = 0;
  a.play().catch(() => {});
}
let ringTimer = 0;
export function startRing() {
  if (!on) return;
  stopRing();
  const ring = () => { play("ring", 0.45); ringTimer = setTimeout(ring, 2600); };
  ring();
}
export function stopRing() { clearTimeout(ringTimer); ringTimer = 0; if (cache.ring) cache.ring.pause(); }
export const ringing = () => ringTimer !== 0;
