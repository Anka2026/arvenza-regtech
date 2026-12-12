#!/usr/bin/env node
/**
 * Capture screenshots for visual spot checks: node scripts/capture-pages.mjs tr/platform tr/platform/lumen
 * CAPTURE_VIEWPORTS=1 also saves viewport-sized slices (better detail than one tall image).
 */
import { mkdirSync } from "node:fs";
import puppeteer from "puppeteer";

const BASE = process.env.SMOKE_BASE_URL ?? "http://localhost:3028";
const OUT_DIR = process.env.CAPTURE_DIR ?? ".captures";
const SLICES = process.env.CAPTURE_VIEWPORTS === "1";
const targets = process.argv.slice(2);

mkdirSync(OUT_DIR, { recursive: true });
const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

for (const target of targets) {
  await page.goto(`${BASE}/${target}`, { waitUntil: "networkidle2", timeout: 60000 });
  await page.evaluate(() => {
    for (const el of document.querySelectorAll("body [class*='cookie'], body [aria-label*='ookie']")) {
      if (getComputedStyle(el).position === "fixed") el.remove();
    }
  });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 250));
    }
    window.scrollTo(0, 0);
    await Promise.all(
      [...document.images].map((img) =>
        img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; setTimeout(r, 8000); }),
      ),
    );
  });
  await new Promise((r) => setTimeout(r, 800));
  const name = target.replace(/\//g, "_");
  const file = `${OUT_DIR}/${name}.png`;
  await page.screenshot({ path: file, fullPage: true });
  console.log(file);

  if (SLICES) {
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let i = 0, y = 0; y < height; i++, y += 900) {
      const slice = `${OUT_DIR}/${name}-${String(i).padStart(2, "0")}.png`;
      await page.screenshot({ path: slice, clip: { x: 0, y, width: 1440, height: Math.min(900, height - y) } });
      console.log(slice);
    }
  }
}

await browser.close();
