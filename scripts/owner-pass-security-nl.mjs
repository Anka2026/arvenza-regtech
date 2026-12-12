import fs from "node:fs";

const RENAME = {
  tr: [
    ["Güven Merkezi'ni inceleyin", "Verilerinizi nasıl koruduğumuzu görün"],
    ["Güven Merkezi | Arvenza RegTech", "Güvenlik ve Veri Koruma | Arvenza RegTech"],
    ["Güven Merkezi", "Güvenlik ve Veri Koruma"],
  ],
  en: [
    ["Visit the Trust Center", "See how we protect your data"],
    ["Trust Center | Arvenza RegTech", "Security & Data Protection | Arvenza RegTech"],
    ["Trust Center", "Security & Data Protection"],
  ],
  nl: [
    ["Naar het Vertrouwenscentrum", "Bekijk hoe we uw data beschermen"],
    ["Vertrouwenscentrum | Arvenza RegTech", "Beveiliging en gegevensbescherming | Arvenza RegTech"],
    ["Vertrouwenscentrum", "Beveiliging en gegevensbescherming"],
  ],
};

const NL_MISSING = {
  "cbamPlatform.outputs.description": "Gestructureerde resultaten die teams in terugkerende CBAM-rapportagecycli gebruiken.",
  "platformModules.agriClimate.architecture.dataStructured": "Producentenregistraties, activiteitsdata op bedrijfsniveau en scopetoewijzing per grondstof",
  "platformModules.agriClimate.architecture.evidenceManaged": "Geolocatiedocumentatie, klimaatinput en chain-of-custody-registraties",
  "platformModules.agriClimate.architecture.outputSupported": "Gestructureerde bewijsdossiers voor de landbouw en verificatieklare samenvattingen",
  "platformModules.eudr.architecture.dataStructured": "Leveranciersnetwerken, grondstofscope en geolocatiereferenties",
  "platformModules.eudr.architecture.evidenceManaged": "Due-diligenceverklaringen, perceelbewijs en documentatie van risicoscreening",
  "platformModules.eudr.architecture.outputSupported": "Traceerbaarheidsregisters en reviewklare due-diligencedossiers",
  "platformModules.dpp.architecture.dataStructured": "Productidentiteit, materiaalsamenstelling en registraties van levenscyclusindicatoren",
  "platformModules.dpp.architecture.evidenceManaged": "Duurzaamheidscertificaten, leveranciersverklaringen en nalevingsdocumentatie",
  "platformModules.dpp.architecture.outputSupported": "Paspoortklare databundels en traceerbare documentatie-indexen",
};

function setPath(obj, dotted, value) {
  const parts = dotted.split(".");
  let node = obj;
  for (const part of parts.slice(0, -1)) node = node[part] ??= {};
  node[parts.at(-1)] = value;
}

for (const [locale, pairs] of Object.entries(RENAME)) {
  const file = `messages/${locale}.json`;
  const raw = fs.readFileSync(file, "utf8");
  let text = raw;
  for (const [from, to] of pairs) text = text.replaceAll(from, to);
  const data = JSON.parse(text);
  if (locale === "nl") for (const [k, v] of Object.entries(NL_MISSING)) setPath(data, k, v);
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + (raw.endsWith("\n") ? "\n" : ""));
  console.log(locale, "ok");
}
