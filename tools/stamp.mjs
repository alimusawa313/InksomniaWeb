// Puts a short fingerprint of each stylesheet and script into the links that load it
// (css/page.css?v=1a2b3c4d), so a visitor's browser fetches a file again only when it changed.
// Run after any change to css/ or js/: node tools/stamp.mjs (build-pages.mjs runs it too).
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const fingerprint = (file) => createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 8);

/** Every index.html of the site: the home page and one folder deep. */
function pages() {
  const found = [join(ROOT, "index.html")];
  for (const name of readdirSync(ROOT)) {
    const page = join(ROOT, name, "index.html");
    if (statSync(join(ROOT, name)).isDirectory() && existsSync(page)) found.push(page);
  }
  return found;
}

const LINK = /((?:href|src)=")(\/?)((?:css|js)\/[\w./-]+\.(?:css|js))(?:\?v=[0-9a-f]+)?(")/g;

export function stamp() {
  for (const page of pages()) {
    const before = readFileSync(page, "utf8");
    const after = before.replace(LINK, (all, attr, slash, path, quote) => {
      const file = join(ROOT, path);
      if (!existsSync(file)) throw new Error(`${page} links to ${path}, which does not exist`);
      return `${attr}${slash}${path}?v=${fingerprint(file)}${quote}`;
    });
    if (after !== before) writeFileSync(page, after);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) stamp();
