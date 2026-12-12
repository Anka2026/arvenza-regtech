#!/usr/bin/env node
/**
 * One-off image pipeline for public/ assets (sharp).
 * - Screenshot webp files get a 1200w sibling (`*-1200.webp`) for srcSet.
 * - Legacy PNG masters are converted to webp; the console frame is cropped away.
 * - Portrait and logo are resized to the size they are rendered at (2x).
 *
 * Usage: node scripts/optimize-public-images.mjs
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const pub = (p) => path.join(root, "public", p);
const WEBP = { quality: 82, effort: 6 };

async function toWebp(input, output, { width, extract } = {}) {
  let pipeline = sharp(input);
  if (extract) pipeline = pipeline.extract(extract);
  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true });
  const info = await pipeline.webp(WEBP).toFile(output);
  console.log(`${path.relative(root, output)}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}

async function withSmallVariant(fullPath) {
  const small = fullPath.replace(/\.webp$/, "-1200.webp");
  await toWebp(fullPath, small, { width: 1200 });
}

const conversions = [
  {
    from: "assets/screenshots/cbam/cbam-calculation-engine-main.png",
    to: "assets/screenshots/cbam/cbam-calculation-engine-main.webp",
  },
  {
    from: "assets/screenshots/cbam-console/dashboard.png",
    to: "assets/screenshots/cbam-console/dashboard.webp",
    // Asset ships with a baked-in device frame; keep only the application UI.
    extract: { left: 46, top: 44, width: 1578, height: 853 },
  },
  {
    from: "assets/screenshots/supplier-evidence/dashboard.png",
    to: "assets/screenshots/supplier-evidence/dashboard-tr.webp",
  },
  {
    from: "assets/screenshots/supplier-evidence/dashboard-en.png",
    to: "assets/screenshots/supplier-evidence/dashboard-en.webp",
  },
  {
    from: "assets/screenshots/esg-workspace/dashboard.png",
    to: "assets/screenshots/esg-workspace/dashboard-tr.webp",
  },
  {
    from: "assets/screenshots/esg-workspace/dashboard-en.png",
    to: "assets/screenshots/esg-workspace/dashboard-en.webp",
  },
];

for (const { from, to, extract } of conversions) {
  if (!fs.existsSync(pub(from))) continue;
  await toWebp(pub(from), pub(to), { extract });
}

const screenshotsDir = pub("assets/screenshots");
for (const dir of fs.readdirSync(screenshotsDir)) {
  const abs = path.join(screenshotsDir, dir);
  if (!fs.statSync(abs).isDirectory()) continue;
  for (const file of fs.readdirSync(abs)) {
    if (!file.endsWith(".webp") || file.endsWith("-1200.webp")) continue;
    await withSmallVariant(path.join(abs, file));
  }
}

const portrait = "assets/team/burcu-simsek.jpg";
if (fs.existsSync(pub(portrait))) {
  await toWebp(pub(portrait), pub("assets/team/burcu-simsek-800.webp"), { width: 800 });
}

const logo = "assets/brand/arvenza-logo-header.jpg";
if (fs.existsSync(pub(logo))) {
  await toWebp(pub(logo), pub("assets/brand/arvenza-logo-mark-160.webp"), { width: 160 });
}
