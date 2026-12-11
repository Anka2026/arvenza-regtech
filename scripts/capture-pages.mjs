#!/usr/bin/env node
/** Capture full-page screenshots for visual spot checks: node scripts/capture-pages.mjs tr/platform tr/platform/lumen */
import { mkdirSync } from "node:fs";
import puppeteer from "puppeteer";

const BASE = process.env.SMOKE_BASE_URL ?? "http://localhost:3028";
const OUT_DIR = process.env.CAPTURE_DIR ?? ".captures";
const targets = process.argv.slice(2);

mkdirSync(OUT_DIR, { recursive: true });
const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

for (const target of targets) {
  await page.goto(`${BASE}/${target}`, { waitUntil: "networkidle2", timeout: 60000 });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 800));
  const file = `${OUT_DIR}/${target.replace(/\//g, "_")}.png`;
  await page.screenshot({ path: file, fullPage: true });
  console.log(file);
}

await browser.close();
