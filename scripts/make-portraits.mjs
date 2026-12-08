// One-off: crops the original photo to the hero portrait and writes AVIF/WebP sizes.
// No retouching: crop and resize only.
//   git show origin/main:src/assets/profile.jpeg > /tmp/profile-original.jpeg
//   NPM_ROOT=$(npm root -g) node scripts/make-portraits.mjs /tmp/profile-original.jpeg
// Uses the globally installed sharp; it is not a project dependency.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const sharp = require(`${process.env.NPM_ROOT}/sharp`);

const source = process.argv[2];
if (!source) throw new Error("usage: node scripts/make-portraits.mjs <original.jpeg>");

// 4:5 crop of the 3024 x 4032 original: face, hair, raised hand, watch and shirt lettering.
const crop = { left: 800, top: 700, width: 1640, height: 2050 };

for (const width of [480, 800, 1200]) {
  const height = Math.round((width * 5) / 4);
  const base = () => sharp(source).rotate().extract(crop).resize(width, height, { fit: "cover" });
  await base().avif({ quality: 55, effort: 6 }).toFile(`public/img/portrait-${width}.avif`);
  await base().webp({ quality: 78, effort: 6 }).toFile(`public/img/portrait-${width}.webp`);
}
console.log("portraits written");
