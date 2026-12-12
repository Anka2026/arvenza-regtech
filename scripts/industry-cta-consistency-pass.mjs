import fs from "node:fs";

const CTA = { en: "Request a demo", tr: "Demo talep edin", nl: "Demo aanvragen" };
const SECONDARY_FIX = {
  en: [[/^View (.+) module$/, "Explore $1 module"]],
  tr: [[/^CBAM Calculation Engine'i İncele$/, "CBAM Calculation Engine'i inceleyin"]],
  nl: [],
};

for (const locale of ["en", "tr", "nl"]) {
  const file = `messages/${locale}.json`;
  const raw = fs.readFileSync(file, "utf8");
  const data = JSON.parse(raw);
  for (const item of Object.values(data.industriesPage.items)) {
    if (typeof item !== "object" || !item) continue;
    if (typeof item.cta === "string") item.cta = CTA[locale];
    if (typeof item.secondaryCta === "string") {
      for (const [re, rep] of SECONDARY_FIX[locale]) item.secondaryCta = item.secondaryCta.replace(re, rep);
    }
  }
  const eol = raw.includes("\r\n") ? "\r\n" : "\n";
  fs.writeFileSync(file, JSON.stringify(data, null, 2).replace(/\n/g, eol) + (raw.endsWith("\n") ? eol : ""));
  console.log("updated", file);
}
