import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST_HTML = path.join(ROOT, "dist", "index.html");
const SSR_ENTRY = path.join(ROOT, "dist-ssr", "entry-server.js");

const template = fs.readFileSync(DIST_HTML, "utf8");
const { render } = await import(pathToFileURL(SSR_ENTRY).href);
const appHtml = render();

const rendered = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
fs.writeFileSync(DIST_HTML, rendered, "utf8");
fs.rmSync(path.join(ROOT, "dist-ssr"), { recursive: true, force: true });
console.log("Prerendered dist/index.html cleanly.");
