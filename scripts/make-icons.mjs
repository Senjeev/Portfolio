// One-off: renders public/favicon.svg to PNG icons and favicon.ico.
// Uses puppeteer-core from the global lighthouse install (not a project dependency):
//   NPM_ROOT=$(npm root -g) node scripts/make-icons.mjs
import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
const require = createRequire(import.meta.url);
const puppeteer = require(`${process.env.NPM_ROOT}/lighthouse/node_modules/puppeteer-core`);

const svg = await readFile("public/favicon.svg", "utf8");
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const page = await browser.newPage();
for (const [size, file] of [[512, "public/icon-512.png"], [192, "public/icon-192.png"], [180, "public/apple-touch-icon.png"]]) {
  await page.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
  await page.setContent(`<body style="margin:0;background:transparent">${svg.replace("<svg ", `<svg width="${size}" height="${size}" `)}</body>`);
  await writeFile(file, await page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } }));
}
await browser.close();
execFileSync("python3", ["-c", "from PIL import Image; Image.open('public/icon-512.png').convert('RGBA').save('public/favicon.ico', sizes=[(16,16),(32,32),(48,48)])"]);
console.log("icons written");
