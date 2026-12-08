// Runs after `vite build` and the SSR build: injects the rendered page into dist/index.html.
import { readFile, writeFile, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const dist = path.resolve("dist");
const { render } = await import(pathToFileURL(path.resolve("dist-server/entry-server.js")).href);
const file = path.join(dist, "index.html");
const html = await readFile(file, "utf8");
if (!html.includes("<!--app-html-->")) throw new Error("prerender: <!--app-html--> placeholder missing in dist/index.html");
await writeFile(file, html.replace("<!--app-html-->", () => render()));
await rm("dist-server", { recursive: true, force: true });
console.log("prerender: wrote dist/index.html");
