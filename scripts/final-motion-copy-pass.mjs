import fs from "node:fs";

const COPY = {
  "cbamPlatform.complianceTool.badge": {
    en: "Review & audit control",
    tr: "İnceleme ve denetim kontrolü",
    nl: "Review- en auditcontrole",
  },
  "cbamPlatform.complianceTool.title": {
    en: "CBAM Compliance Console",
    tr: "CBAM Compliance Console",
    nl: "CBAM Compliance Console",
  },
  "cbamPlatform.complianceTool.description": {
    en: "The control layer for review discipline, approvals and audit support — running alongside CBAM Calculation Engine on the same evidence record.",
    tr: "İnceleme disiplini, onay akışları ve denetim desteği için kontrol katmanı — CBAM Calculation Engine ile aynı kanıt kaydı üzerinde çalışır.",
    nl: "De controlelaag voor reviewdiscipline, goedkeuringen en audit-ondersteuning — naast CBAM Calculation Engine op hetzelfde bewijsdossier.",
  },
  "cbamPlatform.complianceTool.cta": {
    en: "Explore CBAM Compliance Console",
    tr: "CBAM Compliance Console'u keşfedin",
    nl: "Ontdek CBAM Compliance Console",
  },
  "demo.expectations.items.item2.description": {
    en: "The end-to-end workflow from supplier data to evidence packs is shown in live product context.",
    tr: "Tedarikçi verisinden kanıt dosyasına uzanan uçtan uca iş akışı canlı ürün bağlamında gösterilir.",
    nl: "De end-to-end workflow van leveranciersdata tot bewijspakketten wordt in live productcontext getoond.",
  },
  "demo.coverage.subtitle": {
    en: "CBAM Calculation Engine and CBAM Compliance Console at the centre — with further regulation platforms added where relevant.",
    tr: "Merkezde CBAM Calculation Engine ve CBAM Compliance Console; diğer regülasyon platformları kapsamınıza göre eklenir.",
    nl: "CBAM Calculation Engine en CBAM Compliance Console centraal — aangevuld met regelgevingsplatforms waar relevant.",
  },
  "demo.coverage.items.engine.description": {
    en: "Supplier data, embedded emissions calculation and declaration-ready evidence workflows in one structured calculation layer.",
    tr: "Tedarikçi verisi, gömülü emisyon hesabı ve beyana hazır kanıt iş akışları tek bir yapılandırılmış hesaplama katmanında.",
    nl: "Leveranciersdata, ingebedde emissieberekening en declaratieklare bewijsworkflows in één gestructureerde berekeningslaag.",
  },
  "demo.coverage.items.compliance.title": {
    en: "CBAM Compliance Console",
    tr: "CBAM Compliance Console",
    nl: "CBAM Compliance Console",
  },
  "demo.coverage.items.compliance.description": {
    en: "Review queues, approvals, readiness monitoring and audit-ready control views — on the same evidence record as the engine.",
    tr: "İnceleme kuyrukları, onaylar, hazırlık izleme ve denetime hazır kontrol görünümleri — engine ile aynı kanıt kaydı üzerinde.",
    nl: "Reviewwachtrijen, goedkeuringen, gereedheidsmonitoring en auditklare controleweergaven — op hetzelfde bewijsdossier als de engine.",
  },
  "demo.coverage.items.platform.title": {
    en: "Regulation platforms",
    tr: "Regülasyon platformları",
    nl: "Regelgevingsplatforms",
  },
  "demo.coverage.items.platform.description": {
    en: "EUDR, Digital Product Passport, PPWR and specialist platforms — included where relevant to your scope.",
    tr: "EUDR, Digital Product Passport, PPWR ve uzman platformlar — kapsamınıza göre dahil edilir.",
    nl: "EUDR, Digital Product Passport, PPWR en specialistische platforms — opgenomen waar relevant voor uw scope.",
  },
  "companyPage.productContext.layers.readyProduct.label": {
    en: "Calculation layer",
    tr: "Hesaplama katmanı",
    nl: "Berekeningslaag",
  },
  "nav.platformMenu.featuredDescription": {
    en: "Supplier data, embedded emissions calculation and declaration-ready CBAM evidence in one flow.",
    tr: "Tedarikçi veri toplama, gömülü emisyon hesabı ve beyana hazır CBAM kanıtı tek iş akışında.",
    nl: "Leveranciersdata, berekening van ingebedde emissies en aangifteklare CBAM-bewijslast in één workflow.",
  },
  "home.hero.signals.supplierEvidence.description": {
    en: "Structured intake, quality checks and follow-up",
    tr: "Yapılandırılmış veri toplama, kalite kontrolü ve takip",
    nl: "Gestructureerde intake, kwaliteitscontrole en opvolging",
  },
};

for (const locale of ["en", "tr", "nl"]) {
  const file = `messages/${locale}.json`;
  const raw = fs.readFileSync(file, "utf8");
  const data = JSON.parse(raw);
  for (const [path, values] of Object.entries(COPY)) {
    const keys = path.split(".");
    const last = keys.pop();
    let node = data;
    for (const key of keys) {
      if (typeof node[key] !== "object" || node[key] === null) throw new Error(`${locale}: missing ${path}`);
      node = node[key];
    }
    node[last] = values[locale];
  }
  const eol = raw.includes("\r\n") ? "\r\n" : "\n";
  fs.writeFileSync(file, JSON.stringify(data, null, 2).replace(/\n/g, eol) + (raw.endsWith("\n") ? eol : ""));
  console.log("updated", file);
}
