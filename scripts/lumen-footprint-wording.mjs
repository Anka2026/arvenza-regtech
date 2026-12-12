import fs from "node:fs";

const REPLACEMENTS = {
  tr: [
    ["Üniversitenizin karbon, su, SDG ve kalite raporlaması tek platformda", "Üniversitenizin karbon ayak izi, su ayak izi, SDG ve kalite raporlaması tek platformda"],
    ["Kampüs karbonu, su, SDG kanıtı ve kalite raporlaması bir arada", "Kampüs karbon ayak izi, su ayak izi, SDG kanıtı ve kalite raporlaması bir arada"],
    ["Üniversiteler için karbon, su, SDG kanıtı ve KİDR hazırlığı.", "Üniversiteler için karbon ayak izi, su ayak izi, SDG kanıtı ve KİDR hazırlığı."],
    ["\"Karbon ve Su Hesabı\"", "\"Karbon ve Su Ayak İzi Hesabı\""],
    ["Karbon, su, SDG faaliyetleri ve kalite raporu", "Karbon ayak izi, su ayak izi, SDG faaliyetleri ve kalite raporu"],
    ["Karbon, su ve gösterge raporları", "Karbon ayak izi, su ayak izi ve gösterge raporları"],
  ],
  en: [
    ["Your university's carbon, water, SDG and quality reporting on one platform", "Your university's carbon footprint, water footprint, SDG and quality reporting on one platform"],
    ["Campus carbon, water, SDG evidence and quality reporting together", "Campus carbon footprint, water footprint, SDG evidence and quality reporting together"],
    ["Carbon, water, SDG evidence and self-assessment reporting for universities.", "Carbon footprint, water footprint, SDG evidence and self-assessment reporting for universities."],
    ["\"Carbon and Water Accounting\"", "\"Carbon and Water Footprint Accounting\""],
    ["Carbon, water, SDG activities and the quality report", "Carbon footprint, water footprint, SDG activities and the quality report"],
    ["Carbon, water and indicator reports", "Carbon footprint, water footprint and indicator reports"],
  ],
  nl: [
    ["Koolstof-, water-, SDG- en kwaliteitsrapportage van uw universiteit op één platform", "Koolstofvoetafdruk, watervoetafdruk, SDG- en kwaliteitsrapportage van uw universiteit op één platform"],
    ["Campus koolstof, water, SDG-bewijs en kwaliteitsrapportage samen", "Koolstofvoetafdruk, watervoetafdruk, SDG-bewijs en kwaliteitsrapportage van de campus samen"],
    ["Koolstof, water, SDG-bewijs en zelfevaluatierapportage voor universiteiten.", "Koolstofvoetafdruk, watervoetafdruk, SDG-bewijs en zelfevaluatierapportage voor universiteiten."],
    ["\"Koolstof- en waterberekening\"", "\"Berekening koolstof- en watervoetafdruk\""],
    ["Koolstof, water, SDG-activiteiten en het kwaliteitsrapport", "Koolstofvoetafdruk, watervoetafdruk, SDG-activiteiten en het kwaliteitsrapport"],
    ["Rapporten over koolstof, water en indicatoren", "Rapporten over koolstofvoetafdruk, watervoetafdruk en indicatoren"],
  ],
};

for (const [locale, pairs] of Object.entries(REPLACEMENTS)) {
  const file = `messages/${locale}.json`;
  let text = fs.readFileSync(file, "utf8");
  for (const [from, to] of pairs) {
    if (!text.includes(from)) console.warn(locale, "not found:", from);
    text = text.replaceAll(from, to);
  }
  JSON.parse(text);
  fs.writeFileSync(file, text);
  console.log(locale, "ok");
}
