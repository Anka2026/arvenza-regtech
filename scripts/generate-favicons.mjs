/**
 * Builds favicon / app icons from the Arvenza wave mark (scripts/source-assets/arvenza-wave.png).
 * Output: public/icon.png (512), public/apple-icon.png (180), public/favicon.ico (16/32/48), .captures/favicon-preview.png
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const src = path.join(root, "scripts/source-assets/arvenza-wave.png");

// Wave mark bounds inside the 6144x4096 brand sheet
const crop = { left: 1820, top: 800, width: 2500, height: 1150 };

/** Thin line art vanishes below ~48px, so small sizes get a solid gradient silhouette of the same wave. */
const WAVE_SVG = (w, h) => `<svg width="${w}" height="${h}" viewBox="0 -8 410 190" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
<stop offset="0" stop-color="#7c3aed"/><stop offset="0.5" stop-color="#5b4ff0"/><stop offset="1" stop-color="#2f80ed"/>
</linearGradient></defs>
<path fill="url(#g)" d="M205,74 C155,18 118,-2 90,8 C45,26 14,112 4,176 C70,164 150,128 205,74 Z"/>
<path fill="url(#g)" d="M205,74 C258,30 318,-6 364,4 C402,14 408,62 402,90 C394,134 360,152 318,150 C268,146 238,104 205,74 Z"/>
</svg>`;

async function solidMark(width, height) {
  return sharp(Buffer.from(WAVE_SVG(width, height))).png().toBuffer();
}

async function markOnTile(size) {
  const small = size <= 48;
  const pad = Math.round(size * (small ? 0.06 : 0.1));
  const inner = size - pad * 2;

  const mark = small
    ? await solidMark(inner, inner)
    : await sharp(src)
        .extract(crop)
        .resize({ width: inner, height: inner, fit: "contain", background: "#ffffff" })
        .linear(1.35, -90)
        .modulate({ saturation: 1.35 })
        .png()
        .toBuffer();

  const radius = Math.round(size * 0.22);
  const tile = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><rect width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="#ffffff"/></svg>`
  );
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><rect width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="#000"/></svg>`
  );

  return sharp(tile)
    .composite([
      { input: mark, left: pad, top: pad },
      { input: mask, blend: "dest-in" },
    ])
    .png()
    .toBuffer();
}

function buildIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const entries = [];
  let offset = 6 + pngs.length * 16;
  for (const { size, buf } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += buf.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const icon512 = await markOnTile(512);
const apple = await markOnTile(180);
const icoSizes = await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await markOnTile(size) })));

fs.writeFileSync(path.join(root, "public/icon.png"), icon512);
fs.writeFileSync(path.join(root, "public/apple-icon.png"), apple);
fs.writeFileSync(path.join(root, "public/favicon.ico"), buildIco(icoSizes));

// Preview strip: each ico size upscaled (nearest) so it can be eyeballed
const preview = await sharp({
  create: { width: 560, height: 200, channels: 4, background: "#1f2937" },
})
  .composite([
    { input: await sharp(icoSizes[0].buf).resize(64, 64, { kernel: "nearest" }).toBuffer(), left: 20, top: 68 },
    { input: await sharp(icoSizes[1].buf).resize(128, 128, { kernel: "nearest" }).toBuffer(), left: 110, top: 36 },
    { input: await sharp(icon512).resize(160, 160).toBuffer(), left: 270, top: 20 },
    { input: icoSizes[1].buf, left: 470, top: 84 },
  ])
  .png()
  .toBuffer();
fs.writeFileSync(path.join(root, ".captures", "favicon-preview.png"), preview);
console.log("icons written");
