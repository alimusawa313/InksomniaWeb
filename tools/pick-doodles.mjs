// Cuts the doodles this site uses out of the app's full list.
//   git -C <Nightline> show origin/main:marketing/kit/doodles.js > /tmp/doodles.js
//   node tools/pick-doodles.mjs /tmp/doodles.js > js/doodles.js
import { readFileSync } from "node:fs";
const USE = ["telephoneBody", "telephoneHandset", "telephoneCord", "ringMarks", "heroMoon", "heroMoonOnly",
  "window", "windowRays", "curtainPanel", "curtainPanelBody", "curtainsClosed", "curtainsOpen", "washingLine", "peg",
  "slip", "noteSlip", "tape", "tapeBody", "zzz", "mothWing", "mothBody", "mothFeelers", "careTag", "arrowRight",
  "arrowLeft", "underline", "doubleUnderline", "tick", "weatherSun", "sunHalf", "speaker", "soundMarks", "moonSmall",
  "star", "threadKnot", "bunting", "paperPlane", "zigzagFill", "blob", "dayFill", "rainDrop", "bell", "cricket",
  "seaWaves", "envelope", "inkBottle", "mailboxBody", "mailboxFlag"];
globalThis.window = {};
(0, eval)(readFileSync(process.argv[2], "utf8"));
const all = window.SCRIBBLE_DOODLES;
const out = {};
for (const name of USE) {
  if (!all[name]) { console.error("missing", name); continue; }
  out[name] = all[name];
}
console.log("// Cut from the app's doodles.js by tools/pick-doodles.mjs. Do not edit by hand.");
console.log("window.SCRIBBLE_DOODLES = " + JSON.stringify(out) + ";");
