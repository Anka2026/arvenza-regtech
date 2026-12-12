/**
 * Builds the 1200×630 Open Graph image at public/og/arvenza-og.png.
 * Run: node scripts/generate-og-image.mjs
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const out = path.join(root, "public/og/arvenza-og.png");
const logo = path.join(root, "public/assets/brand/arvenza-logo-mark-160.webp");
const screenshot = path.join(root, "public/assets/screenshots/cbam/cbam-calculation-engine-main.webp");

const W = 1200;
const H = 630;

const background = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g1" cx="0.85" cy="0.1" r="0.7">
      <stop offset="0" stop-color="#22d3ee" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#22d3ee" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="0.1" cy="1" r="0.8">
      <stop offset="0" stop-color="#6366f1" stop-opacity="0.32"/>
      <stop offset="1" stop-color="#6366f1" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="#0b1b30"/>
  <rect width="100%" height="100%" fill="url(#g1)"/>
  <rect width="100%" height="100%" fill="url(#g2)"/>
  <text x="72" y="236" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="58" font-weight="700" fill="#ffffff" letter-spacing="-1.5">Arvenza RegTech</text>
  <text x="72" y="300" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="27" font-weight="500" fill="#cbd5e1">EU sustainability compliance platform</text>
  <text x="72" y="346" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="22" font-weight="500" fill="#67e8f9" letter-spacing="2">CBAM · EUDR · DPP · PPWR</text>
  <text x="72" y="560" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="18" fill="#94a3b8">arvenza.net</text>
</svg>`);

async function main() {
  const layers = [];

  if (fs.existsSync(logo)) {
    const tileMask = Buffer.from('<svg width="64" height="64"><rect width="64" height="64" rx="14" ry="14"/></svg>');
    const tile = await sharp(logo)
      .resize(64, 64, { fit: "contain", background: "#ffffff" })
      .composite([{ input: tileMask, blend: "dest-in" }])
      .png()
      .toBuffer();
    layers.push({ input: tile, left: 72, top: 92 });
  }

  if (fs.existsSync(screenshot)) {
    const shotW = 560;
    const shotH = Math.round((shotW * 941) / 1672);
    const radius = 14;
    const mask = Buffer.from(
      `<svg width="${shotW}" height="${shotH}"><rect width="${shotW}" height="${shotH}" rx="${radius}" ry="${radius}"/></svg>`
    );
    const shot = await sharp(screenshot)
      .resize(shotW, shotH)
      .composite([{ input: mask, blend: "dest-in" }])
      .png()
      .toBuffer();
    layers.push({ input: shot, left: W - shotW - 40, top: Math.round((H - shotH) / 2) + 40 });
  }

  fs.mkdirSync(path.dirname(out), { recursive: true });
  await sharp(background).composite(layers).png({ compressionLevel: 9, palette: false }).toFile(out);
  const { size } = fs.statSync(out);
  console.log(`og image → ${path.relative(root, out)} (${Math.round(size / 1024)} KB)`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
