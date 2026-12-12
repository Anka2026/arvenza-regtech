#!/usr/bin/env node
/**
 * Verify resources hub i18n keys: every locale mirrors the English resourcesPage and
 * nav.resourcesMenu trees, and every id referenced by lib/regulatory-radar.ts and
 * lib/resources-config.ts has its texts.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const LOCALES = ["en", "tr", "nl"];

function loadMessages(locale) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "messages", `${locale}.json`), "utf8"));
}

function flatten(obj, prefix = "") {
  return Object.entries(obj).flatMap(([key, value]) => {
    const next = prefix ? `${prefix}.${key}` : key;
    return value && typeof value === "object" ? flatten(value, next) : [[next, value]];
  });
}

function idsFrom(file, pattern) {
  const source = fs.readFileSync(path.join(ROOT, file), "utf8");
  return [...source.matchAll(pattern)].map((m) => m[1]);
}

const milestoneIds = idsFrom("lib/regulatory-radar.ts", /\{ id: "([A-Za-z]+)"/g);
const updateKeys = idsFrom("lib/regulatory-radar.ts", /\{ key: "([a-z]+)", sourceUrl/g);
const libraryKeys = idsFrom("lib/resources-config.ts", /\{ key: "([A-Za-z]+)", format/g);

const REQUIRED = [
  ...milestoneIds.flatMap((id) => [`radar.milestones.${id}.title`, `radar.milestones.${id}.body`]),
  ...updateKeys.flatMap((key) =>
    ["title", "status", "whatChanged", "meaning", "nextStep", "legalReference"].map((f) => `updates.items.${key}.${f}`)
  ),
  ...libraryKeys.flatMap((key) =>
    ["title", "description", "inside.item1", "inside.item2"].map((f) => `library.items.${key}.${f}`)
  ),
];

const en = loadMessages("en");
const enResources = new Map(flatten(en.resourcesPage));
const enNav = new Map(flatten(en.nav.resourcesMenu));
let failed = false;

if (milestoneIds.length === 0 || updateKeys.length === 0 || libraryKeys.length === 0) {
  console.error("✗ could not read ids from lib/regulatory-radar.ts or lib/resources-config.ts");
  process.exit(1);
}

for (const locale of LOCALES) {
  const messages = loadMessages(locale);
  const resources = new Map(flatten(messages.resourcesPage ?? {}));
  const nav = new Map(flatten(messages.nav?.resourcesMenu ?? {}));
  const problems = [];

  for (const key of enResources.keys()) {
    const value = resources.get(key);
    if (typeof value !== "string" || !value.trim()) problems.push(`missing resourcesPage.${key}`);
  }
  for (const key of resources.keys()) {
    if (!enResources.has(key)) problems.push(`extra resourcesPage.${key}`);
  }
  for (const key of enNav.keys()) {
    if (!nav.get(key)) problems.push(`missing nav.resourcesMenu.${key}`);
  }
  for (const key of REQUIRED) {
    if (!resources.get(key)) problems.push(`missing resourcesPage.${key} (referenced by lib)`);
  }

  if (problems.length) {
    failed = true;
    console.error(`✗ ${locale}: ${problems.length} problem(s)`);
    for (const p of problems) console.error(`    ${p}`);
  } else {
    console.log(`✓ ${locale}: ${resources.size} resourcesPage keys, ${REQUIRED.length} data-driven keys present`);
  }
}

if (failed) process.exit(1);
console.log("\nAll resources hub i18n keys OK");
