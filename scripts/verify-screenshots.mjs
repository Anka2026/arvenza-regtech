#!/usr/bin/env node
/**
 * Verify all product screenshot paths resolve to files under public/
 * Usage: node scripts/verify-screenshots.mjs
 */
import fs from "node:fs";
import path from "node:path";

const PUBLIC = path.join(process.cwd(), "public");

/** Every master below must also ship a `-1200.webp` sibling for srcSet. */
const MASTERS = [
  "/assets/screenshots/cbam/cbam-calculation-engine-main.webp",
  "/assets/screenshots/cbam-console/dashboard.webp",
  "/assets/screenshots/supplier-evidence/dashboard-tr.webp",
  "/assets/screenshots/supplier-evidence/dashboard-en.webp",
  "/assets/screenshots/esg-workspace/dashboard-tr.webp",
  "/assets/screenshots/esg-workspace/dashboard-en.webp",
  ...["en", "tr", "nl"].flatMap((locale) =>
    ["cbam-engine", "cbam-atlas", "eudr", "dpp", "ppwr", "agri-climate", "lumen"].map(
      (dir) => `/assets/screenshots/${dir}/dashboard-${locale}.webp`,
    ),
  ),
  "/assets/screenshots/water-efficiency/dashboard-tr.webp",
];

const PATHS = [
  ...MASTERS,
  ...MASTERS.map((p) => p.replace(/\.webp$/, "-1200.webp")),
  "/assets/brand/arvenza-logo-mark-160.webp",
  "/assets/team/burcu-simsek-800.webp",
  "/og/arvenza-og.png",
];

const missing = [];
const found = [];

for (const urlPath of PATHS) {
  const filePath = path.join(PUBLIC, urlPath.replace(/^\//, ""));
  if (fs.existsSync(filePath)) {
    found.push(urlPath);
  } else {
    missing.push(urlPath);
  }
}

console.log("Screenshot asset verification");
console.log("===========================");
console.log(`Found: ${found.length}/${PATHS.length}`);
for (const p of found) console.log(`  ✓ ${p}`);

if (missing.length) {
  console.log(`\nMissing: ${missing.length}`);
  for (const p of missing) console.log(`  ✗ ${p}`);
  process.exit(1);
}

console.log("\nAll screenshot paths OK");
process.exit(0);
