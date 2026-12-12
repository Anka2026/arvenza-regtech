import fs from "node:fs";
import path from "node:path";

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : full.endsWith(".tsx") ? [full] : [];
  });
}

const staggers = [
  [/delay=\{i \* 0\.04\}/g, "delay={i * 0.07}"],
  [/delay=\{index \* 0\.04\}/g, "delay={index * 0.07}"],
  [/delay=\{i \* 0\.03\}/g, "delay={i * 0.06}"],
  [/delay=\{i \* 0\.02\}/g, "delay={i * 0.05}"],
  [/delay=\{index \* 0\.05\}/g, "delay={index * 0.07}"],
  [/delay=\{0\.03 \+ i \* 0\.02\}/g, "delay={(i % 3) * 0.08}"],
  [/delay=\{0\.02 \+ i \* 0\.02\}/g, "delay={(i % 3) * 0.08}"],
  [/delay=\{0\.06 \+ i \* 0\.03\}/g, "delay={(i % 3) * 0.08}"],
  [/delay=\{0\.04 \+ \(i % 3\) \* 0\.05\}/g, "delay={(i % 3) * 0.08}"],
  [/<FadeIn immediate delay=\{0\}>/g, "<FadeIn immediate>"],
];

for (const file of walk("components")) {
  const src = fs.readFileSync(file, "utf8");
  let out = src;
  for (const [re, rep] of staggers) out = out.replace(re, rep);
  if (out !== src) {
    fs.writeFileSync(file, out);
    console.log("stagger", file);
  }
}
