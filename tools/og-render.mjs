// Renders tools/og-page.html to assets/og-<page>.png at 1200x630, with headless Chrome over the
// DevTools protocol (Node 22's built-in WebSocket). Serve the site first:  python3 -m http.server 8123
//   node tools/og-render.mjs [page ...]
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PAGES = process.argv.length > 2 ? process.argv.slice(2) : ["pricing", "faq", "about", "wind-down"];
const port = 9700 + Math.floor(Math.random() * 200);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const proc = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "og-"))}`, "--no-first-run", "about:blank"], { stdio: "ignore" });
try {
  let page;
  for (let i = 0; i < 50 && !page; i += 1) {
    try { page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page"); } catch { /* not up yet */ }
    await sleep(200);
  }
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  let id = 0; const pending = new Map();
  ws.addEventListener("message", (m) => { const d = JSON.parse(m.data); if (pending.has(d.id)) { pending.get(d.id)(d.result); pending.delete(d.id); } });
  const send = (method, params = {}) => new Promise((res) => { id += 1; pending.set(id, res); ws.send(JSON.stringify({ id, method, params })); });
  await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  for (const name of PAGES) {
    await send("Page.navigate", { url: `http://127.0.0.1:8123/tools/og-page.html?page=${name}` });
    await sleep(1800);
    const shot = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(join(ROOT, "assets", `og-${name}.png`), Buffer.from(shot.data, "base64"));
    console.log(`wrote assets/og-${name}.png`);
  }
} finally { proc.kill(); process.exit(0); }
