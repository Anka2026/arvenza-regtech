import fs from "node:fs";

const NOTES = {
  en: "The interface is in Turkish; the screen shown here is translated for reference. The module is built for Türkiye's water efficiency regulation workflows.",
  nl: "De interface is in het Turks; het getoonde scherm is ter illustratie vertaald. De module is gebouwd voor de werkprocessen van de Turkse regelgeving voor waterefficiëntie.",
};

for (const [locale, note] of Object.entries(NOTES)) {
  const file = `messages/${locale}.json`;
  const raw = fs.readFileSync(file, "utf8");
  const data = JSON.parse(raw);
  data.platformModules.waterEfficiency.interfaceLanguageNote = note;
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + (raw.endsWith("\n") ? "\n" : ""));
  console.log(locale, "ok");
}
