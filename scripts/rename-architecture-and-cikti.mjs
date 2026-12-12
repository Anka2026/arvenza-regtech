/**
 * Rename module "architecture" framing → portfolio position,
 * fix why eyebrow duplication, purge "çıktı" / soft-replace visible "output" labels.
 */
import { readFileSync, writeFileSync } from "node:fs";

const SHARED = {
  en: {
    whyEyebrow: "Context",
    outputsEyebrow: "Deliverables",
    architectureEyebrow: "Portfolio position",
    architectureLayerLabel: "Operating layer",
    architectureDataLabel: "Structured data",
    architectureEvidenceLabel: "Evidence managed",
    architectureOutputLabel: "Deliverable prepared",
    architectureLayers: {
      supplierEvidence: "Supplier evidence",
      productData: "Product data",
      calculationMethodology: "Calculation and methodology",
      documentationReporting: "Documentation and reporting",
    },
    architectureTitle: "How this product sits in the portfolio",
  },
  tr: {
    whyEyebrow: "Bağlam",
    outputsEyebrow: "Teslimatlar",
    architectureEyebrow: "Portföy konumu",
    architectureLayerLabel: "Operasyon katmanı",
    architectureDataLabel: "Yapılandırılan veri",
    architectureEvidenceLabel: "Yönetilen kanıt",
    architectureOutputLabel: "Hazırlanan teslimat",
    architectureLayers: {
      supplierEvidence: "Tedarikçi kanıtı",
      productData: "Ürün verisi",
      calculationMethodology: "Hesaplama ve metodoloji",
      documentationReporting: "Dokümantasyon ve raporlama",
    },
    architectureTitle: "Bu ürün portföyde nasıl konumlanır",
  },
  nl: {
    whyEyebrow: "Context",
    outputsEyebrow: "Deliverables",
    architectureEyebrow: "Portfoliopositie",
    architectureLayerLabel: "Operatielaag",
    architectureDataLabel: "Gestructureerde data",
    architectureEvidenceLabel: "Beheerd bewijs",
    architectureOutputLabel: "Voorbereide deliverable",
    architectureLayers: {
      supplierEvidence: "Leveranciersbewijs",
      productData: "Productdata",
      calculationMethodology: "Berekening en methodologie",
      documentationReporting: "Documentatie en rapportage",
    },
    architectureTitle: "Hoe dit product in het portfolio past",
  },
};

/** Distinctive why titles (eyebrow is now Context/Bağlam) */
const WHY_TITLES = {
  en: {
    ppwr: "Packaging compliance evidence, built around the configuration",
    agriClimate: "Land-sector inventory from field to portfolio",
    eudr: "Traceable due diligence from plot to shipment",
    dpp: "Regulation-ready product passports with controlled publication",
    waterEfficiency: "Water-efficiency compliance in one controlled workspace",
    cbamAtlas: "Default-value CBAM exposure in seconds",
    lumen: "Campus carbon, water, SDG evidence and quality reporting together",
    cbamComplianceConsole: "From calculation results to operational CBAM readiness",
    supplierEvidence: "Turn supplier data into traceable evidence workflows",
    esgReporting: "Turn ESG documentation into reporting-ready evidence files",
  },
  tr: {
    ppwr: "Ambalaj konfigürasyonu etrafında kurulan uyum kanıtı",
    agriClimate: "Tarladan portföye arazi sektörü envanteri",
    eudr: "Parselden sevkiyata izlenebilir özen yükümlülüğü",
    dpp: "Kontrollü yayımla mevzuata uygun ürün pasaportları",
    waterEfficiency: "Su verimliliği uyumu tek kontrollü çalışma alanında",
    cbamAtlas: "Varsayılan değerlerle saniyeler içinde CBAM maruziyeti",
    lumen: "Kampüs karbonu, su, SDG kanıtı ve kalite raporlaması bir arada",
    cbamComplianceConsole: "Hesaplama sonuçlarından operasyonel CBAM hazırlığına",
    supplierEvidence: "Tedarikçi verisini izlenebilir kanıt akışına dönüştürün",
    esgReporting: "ESG dokümantasyonunu raporlamaya hazır kanıt dosyasına dönüştürün",
  },
  nl: {
    ppwr: "Compliancebewijs rond de verpakkingsconfiguratie",
    agriClimate: "Landsectorinventaris van perceel tot portfolio",
    eudr: "Traceerbare zorgvuldigheid van perceel tot verzending",
    dpp: "Regelgevingsklare productpaspoorten met gecontroleerde publicatie",
    waterEfficiency: "Waterefficiëntie-compliance in één gecontroleerde werkruimte",
    cbamAtlas: "CBAM-blootstelling met defaultwaarden in seconden",
    lumen: "Campus koolstof, water, SDG-bewijs en kwaliteitsrapportage samen",
    cbamComplianceConsole: "Van berekeningsresultaten naar operationele CBAM-gereedheid",
    supplierEvidence: "Leveranciersdata omzetten in traceerbare bewijsworkflows",
    esgReporting: "ESG-documentatie omzetten in rapportageklare bewijsbestanden",
  },
};

const CIKTI_REPLACEMENTS = [
  ["beyana hazır çıktılar", "beyana hazır kanıt paketleri"],
  ["Beyana hazır çıktılar", "Beyana hazır kanıt paketleri"],
  ["beyana hazır çıktı", "beyana hazır kanıt dosyası"],
  ["Beyana hazır çıktı", "Beyana hazır kanıt dosyası"],
  ["Beyan çıktısı", "Beyan paketi"],
  ["beyan çıktısı", "beyan paketi"],
  ["hesaplama çıktıları", "hesaplama sonuçları"],
  ["Hesaplama çıktıları", "Hesaplama sonuçları"],
  ["hesaplama çıktılarından", "hesaplama sonuçlarından"],
  ["Hesaplama çıktılarından", "Hesaplama sonuçlarından"],
  ["hesaplama çıktısı", "hesaplama sonucu"],
  ["iş akışı çıktıları", "iş akışı teslimatları"],
  ["iş akışı çıktısı", "iş akışı teslimatı"],
  ["İş akışı çıktısı", "İş akışı teslimatı"],
  ["İncelemeye hazır çıktılar", "İncelemeye hazır paketler"],
  ["incelemeye hazır çıktılar", "incelemeye hazır paketler"],
  ["incelemeye hazır iş akışı çıktıları", "incelemeye hazır iş akışı paketleri"],
  ["Ekiplerin elde ettiği çıktılar", "Ekiplerin elde ettiği teslimatlar"],
  ["yapılandırılmış operasyonel çıktılar", "yapılandırılmış operasyonel teslimatlar"],
  ["yapılandırılmış çıktılar", "yapılandırılmış teslimatlar"],
  ["Desteklenen çıktı", "Hazırlanan teslimat"],
  ["desteklenen çıktı", "hazırlanan teslimat"],
  ["Çıktılar", "Teslimatlar"],
  ["çıktılara", "teslimatlara"],
  ["çıktıları", "sonuçları"],
  ["çıktılar", "teslimatlar"],
  ["çıktısı", "sonucu"],
  ["çıktısını", "sonucunu"],
  ["çıktı", "teslimat"],
  ["Excel, Word ve PDF çıktılar", "Excel, Word ve PDF teslimatlar"],
];

const EN_OUTPUT_LABEL_REPLACEMENTS = [
  ["Workflow output", "Deliverable"],
  ["workflow outputs", "deliverables"],
  ["Workflow outputs", "Deliverables"],
  ["Core capabilities", "Capabilities"],
  ["declaration-ready outputs", "declaration-ready evidence packs"],
  ["Declaration-ready outputs", "Declaration-ready evidence packs"],
  ["declaration-ready output", "declaration-ready evidence pack"],
  ["review-ready workflow outputs", "review-ready workflow packages"],
  ["calculation outputs", "calculation results"],
  ["Calculation outputs", "Calculation results"],
  ["From calculation outputs", "From calculation results"],
  ["How this product sits in the Arvenza architecture", "How this product sits in the portfolio"],
  ["Where this product sits in the Arvenza architecture", "How this product sits in the portfolio"],
  ["Arvenza architecture", "Arvenza portfolio"],
];

const NL_OUTPUT_LABEL_REPLACEMENTS = [
  ["Workflowoutput", "Deliverable"],
  ["workflow-outputs", "deliverables"],
  ["Wat het oplost", "Waarom dit platform"],
  ["Hoe dit product in de Arvenza-architectuur past", "Hoe dit product in het portfolio past"],
  ["Waar dit product in de Arvenza-architectuur past", "Hoe dit product in het portfolio past"],
  ["Arvenza-architectuur", "Arvenza-portfolio"],
  ["Arvenza architectuur", "Arvenza-portfolio"],
];

const ARCH_TITLE_PATTERNS = [
  "Bu ürün Arvenza mimarisinde nereye oturur",
  "Bu modül Arvenza mimarisinde nereye oturur",
  "How this product sits in the Arvenza architecture",
  "Where this product sits in the Arvenza architecture",
  "How this module sits in the Arvenza architecture",
  "Hoe dit product in de Arvenza-architectuur past",
  "Waar dit product in de Arvenza-architectuur past",
  "Hoe deze module in de Arvenza-architectuur past",
];

for (const locale of ["en", "tr", "nl"]) {
  const path = `messages/${locale}.json`;
  let raw = readFileSync(path, "utf8");
  const data = JSON.parse(raw);
  const sharedPatch = SHARED[locale];
  const shared = data.platformModules.shared;

  shared.whyEyebrow = sharedPatch.whyEyebrow;
  shared.outputsEyebrow = sharedPatch.outputsEyebrow;
  shared.architectureEyebrow = sharedPatch.architectureEyebrow;
  shared.architectureLayerLabel = sharedPatch.architectureLayerLabel;
  shared.architectureDataLabel = sharedPatch.architectureDataLabel;
  shared.architectureEvidenceLabel = sharedPatch.architectureEvidenceLabel;
  shared.architectureOutputLabel = sharedPatch.architectureOutputLabel;
  shared.architectureLayers = { ...shared.architectureLayers, ...sharedPatch.architectureLayers };

  for (const [key, title] of Object.entries(WHY_TITLES[locale])) {
    if (data.platformModules[key]?.why) data.platformModules[key].why.title = title;
    if (data.platformModules[key]?.positioning?.title && key === "cbamComplianceConsole") {
      data.platformModules[key].positioning.title = title;
    }
  }

  // Update all architecture titles on modules + cbamPlatform
  function walkArch(obj) {
    if (!obj || typeof obj !== "object") return;
    if (obj.architecture && typeof obj.architecture.title === "string") {
      if (
        /mimarisinde|architecture|architectuur/i.test(obj.architecture.title) ||
        ARCH_TITLE_PATTERNS.includes(obj.architecture.title)
      ) {
        obj.architecture.title = sharedPatch.architectureTitle;
      }
    }
    for (const v of Object.values(obj)) walkArch(v);
  }
  walkArch(data);

  // solutions fields.output
  if (data.solutionsPage?.fields?.output) {
    data.solutionsPage.fields.output =
      locale === "en" ? "Deliverable" : locale === "tr" ? "Teslimat" : "Deliverable";
  }

  raw = JSON.stringify(data);
  const pairs =
    locale === "tr"
      ? CIKTI_REPLACEMENTS
      : locale === "en"
        ? EN_OUTPUT_LABEL_REPLACEMENTS
        : NL_OUTPUT_LABEL_REPLACEMENTS;

  for (const [from, to] of pairs) {
    raw = raw.split(from).join(to);
  }

  // Extra TR safety: leftover çıktı stems
  if (locale === "tr") {
    raw = raw
      .split("Çıktı")
      .join("Teslimat")
      .split("çıktı")
      .join("teslimat");
  }

  const final = JSON.parse(raw);
  writeFileSync(path, `${JSON.stringify(final, null, 2)}\n`, "utf8");

  const check = readFileSync(path, "utf8");
  const bad =
    locale === "tr"
      ? ["çıktı", "Çıktı", "Mimari", "mimarisinde"]
      : locale === "en"
        ? ["sits in the Arvenza architecture", '"Outputs"']
        : ["Arvenza-architectuur"];
  for (const b of bad) {
    if (check.includes(b)) console.log(`⚠ ${locale} still has: ${b}`);
  }
  console.log(
    `✓ ${locale}: eyebrow=${final.platformModules.shared.architectureEyebrow}, why=${final.platformModules.shared.whyEyebrow}, eudr.why=${final.platformModules.eudr.why.title}`,
  );
}
