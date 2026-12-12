#!/usr/bin/env node
/** Smoke-check site and platform module routes for client runtime errors and raw i18n keys */
import puppeteer from "puppeteer";

const BASE = process.env.SMOKE_BASE_URL ?? "http://localhost:3028";
const LOCALES = ["en", "tr", "nl"];
const EXTRA_PATHS = ["", "/solutions", "/demo", "/company", "/industries", "/trust", "/resources"];
const MODULE_SLUGS = [
  "cbam",
  "cbam-atlas",
  "lumen",
  "cbam-console",
  "ppwr",
  "agri-climate",
  "eudr",
  "digital-product-passport",
  "supplier-evidence",
  "esg-workspace",
  "water-efficiency",
];
const ALL_PATHS = [...EXTRA_PATHS, ...MODULE_SLUGS.map((slug) => `/platform/${slug}`)];
const PATHS = process.env.SMOKE_PATHS ? process.env.SMOKE_PATHS.split(",") : ALL_PATHS;
const RAW_KEY_PATTERN =
  /\b(?:platformModules|softwareShared|platformHub|solutionsHub|solutionsPage|home|nav|metadata|demo|companyPage)\.[a-zA-Z0-9_]+\.[a-zA-Z0-9_.]+/g;

async function checkRoute(page, locale, routePath) {
  const url = `${BASE}/${locale}${routePath}`;
  const errors = [];
  const warnings = [];

  const onPageError = (err) => {
    errors.push({ kind: "pageerror", message: err.message, stack: err.stack });
  };
  const pending = [];
  const onConsole = (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    if (text.startsWith("Failed to load resource")) {
      warnings.push(text);
      return;
    }
    pending.push(
      Promise.all(
        msg.args().map((arg) =>
          arg.evaluate((v) => (v instanceof Error ? v.message : String(v))).catch(() => ""),
        ),
      ).then((parts) => {
        errors.push({ kind: "console", message: parts.filter(Boolean).join(" ") || text });
      }),
    );
  };

  page.on("pageerror", onPageError);
  page.on("console", onConsole);

  let status = 0;
  try {
    const res = await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
    status = res?.status() ?? 0;
    await new Promise((r) => setTimeout(r, 1200));
    await Promise.all(pending);
  } finally {
    page.off("pageerror", onPageError);
    page.off("console", onConsole);
  }

  const { bodyText, brokenImages } = await page.evaluate(() => ({
    bodyText: document.body?.innerText ?? "",
    brokenImages: [...document.images]
      .filter((img) => img.complete && img.naturalWidth === 0 && img.getAttribute("src"))
      .map((img) => img.getAttribute("src")),
  }));
  const crashed = bodyText.includes("Application error");
  const rawKeys = [...new Set(bodyText.match(RAW_KEY_PATTERN) ?? [])];

  return { url, status, crashed, errors, warnings, rawKeys, brokenImages };
}

async function main() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const failures = [];

  for (const routePath of PATHS) {
    for (const locale of LOCALES) {
      const result = await checkRoute(page, locale, routePath);
      const ok =
        result.status >= 200 &&
        result.status < 400 &&
        !result.crashed &&
        result.errors.length === 0 &&
        result.rawKeys.length === 0 &&
        result.brokenImages.length === 0;

      const label = `${locale}${routePath || "/"}`;
      if (ok) {
        console.log(`✓ ${label}${result.warnings.length ? `  (${result.warnings.length} resource warning)` : ""}`);
        continue;
      }
      console.log(`✗ ${label}`);
      if (result.status) console.log(`  status: ${result.status}`);
      if (result.crashed) console.log("  crashed: Application error visible");
      if (result.rawKeys.length) console.log(`  raw i18n: ${result.rawKeys.join(", ")}`);
      if (result.brokenImages.length) console.log(`  broken images: ${result.brokenImages.join(", ")}`);
      for (const err of result.errors) {
        console.log(`  ${err.kind}: ${err.message}`);
        if (err.stack) console.log(err.stack.split("\n").slice(0, 6).join("\n"));
      }
      failures.push({ label, ...result });
    }
  }

  await browser.close();

  if (failures.length) {
    console.log(`\n${failures.length} route check(s) failed`);
    process.exit(1);
  }

  console.log(`\nAll ${PATHS.length * LOCALES.length} routes OK`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
