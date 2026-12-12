/**
 * Nav cleanup + sector expansion + strip public "core/merkez ürün" copy (tr/en/nl).
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const locales = ["tr", "en", "nl"];

const featuredDesc = {
  tr: "Tedarikçi veri toplama, gömülü emisyon hesabı\nve beyana hazır CBAM kanıtı tek iş akışında.",
  en: "Supplier data, embedded emissions calculation\nand declaration-ready CBAM evidence in one flow.",
  nl: "Leveranciersdata, berekening van ingebedde emissies\nen aangifteklare CBAM-bewijslast in één workflow.",
};

const industryNav = {
  tr: {
    furniture: "Mobilya",
    paperPulp: "Kağıt & Selüloz",
    chemicals: "Kimya",
  },
  en: {
    furniture: "Furniture",
    paperPulp: "Paper & Pulp",
    chemicals: "Chemicals",
  },
  nl: {
    furniture: "Meubels",
    paperPulp: "Papier & Pulp",
    chemicals: "Chemie",
  },
};

const industryItems = {
  tr: {
    furniture: {
      title: "Mobilya",
      regulatoryPressure: "ESPR ürün pasaportu ve ahşap tedarik zinciri izlenebilirliği",
      sectorSignal: "Malzeme bileşimi, geri dönüştürülmüş içerik ve orman kökenli girdi kanıtı",
      operationalChallenge:
        "Mobilya ürün ailelerinde pasaport alanları ile EUDR ahşap izlenebilirliğini aynı dosyada tutmak",
      workflowSteps: {
        step1: "Ürün ve malzeme kapsamını haritala",
        step2: "Ahşap ve bileşen tedarikçi kanıtını topla",
        step3: "Pasaport ve due diligence paketini hazırla",
      },
      cta: "Demo Talep Et",
      secondaryCta: "DPP modülünü inceleyin",
    },
    paperPulp: {
      title: "Kağıt ve Selüloz",
      regulatoryPressure: "PPWR ambalaj verisi ile orman ürünleri due diligence baskısı",
      sectorSignal: "Elyaf kökeni, geri dönüştürülmüş içerik ve ambalaj ürün ağacı dokümantasyonu",
      operationalChallenge:
        "Selüloz ve kağıt akışlarında PPWR ambalaj kanıtını EUDR izlenebilirliğiyle hizalamak",
      workflowSteps: {
        step1: "Elyaf ve ambalaj kapsamını yapılandır",
        step2: "Tedarikçi köken ve içerik kanıtını topla",
        step3: "PPWR ve due diligence paketini hazırla",
      },
      cta: "Demo Talep Et",
      secondaryCta: "PPWR modülünü inceleyin",
    },
    chemicals: {
      title: "Kimya",
      regulatoryPressure: "CBAM kapsamındaki gübre, hidrojen ve kimyasal ara ürün raporlaması",
      sectorSignal: "Tesis düzeyi emisyon girdileri, öncül kimyasallar ve çok tesisli kanıt koordinasyonu",
      operationalChallenge:
        "Çok tesisli kimya portföyünde gömülü emisyon hesabı ile beyan hazırlığını senkron tutmak",
      workflowSteps: {
        step1: "CN kodları ve tesisleri kapsamla",
        step2: "Öncül ve proses emisyon verisini topla",
        step3: "Beyana hazır kanıt dosyasını kilitle",
      },
      cta: "Demo Talep Et",
      secondaryCta: "CBAM Calculation Engine'i İncele",
    },
  },
  en: {
    furniture: {
      title: "Furniture",
      regulatoryPressure: "ESPR product passport and timber-supply traceability pressure",
      sectorSignal: "Material composition, recycled content and forest-origin evidence",
      operationalChallenge:
        "Keeping passport fields and EUDR timber diligence aligned across furniture product families",
      workflowSteps: {
        step1: "Map product and material scope",
        step2: "Collect timber and component evidence",
        step3: "Prepare passport and diligence packs",
      },
      cta: "Book a Demo",
      secondaryCta: "View DPP module",
    },
    paperPulp: {
      title: "Paper & Pulp",
      regulatoryPressure: "PPWR packaging data with forest-product diligence pressure",
      sectorSignal: "Fibre origin, recycled content and packaging BOM documentation",
      operationalChallenge:
        "Aligning PPWR packaging evidence with EUDR traceability across pulp and paper flows",
      workflowSteps: {
        step1: "Structure fibre and packaging scope",
        step2: "Collect origin and content evidence",
        step3: "Prepare PPWR and diligence packs",
      },
      cta: "Book a Demo",
      secondaryCta: "View PPWR module",
    },
    chemicals: {
      title: "Chemicals",
      regulatoryPressure: "CBAM reporting for fertilisers, hydrogen and chemical intermediates",
      sectorSignal: "Installation-level emissions, precursor chemicals and multi-site evidence",
      operationalChallenge:
        "Keeping embedded-emissions calculation and declaration readiness in sync across chemical sites",
      workflowSteps: {
        step1: "Scope CN codes and installations",
        step2: "Collect precursor and process emissions",
        step3: "Lock declaration-ready evidence packs",
      },
      cta: "Book a Demo",
      secondaryCta: "Explore CBAM Calculation Engine",
    },
  },
  nl: {
    furniture: {
      title: "Meubels",
      regulatoryPressure: "ESPR-productpaspoort en traceerbaarheid in houtleveringsketens",
      sectorSignal: "Materiële samenstelling, gerecyclede inhoud en bewijs van bosherkomst",
      operationalChallenge:
        "Paspoortvelden en EUDR-houtzorgvuldigheid afstemmen over meubelproductfamilies",
      workflowSteps: {
        step1: "Product- en materiaalscope in kaart brengen",
        step2: "Hout- en componentenbewijs verzamelen",
        step3: "Paspoort- en due-diligencepakketten voorbereiden",
      },
      cta: "Demo plannen",
      secondaryCta: "DPP-module bekijken",
    },
    paperPulp: {
      title: "Papier & Pulp",
      regulatoryPressure: "PPWR-verpakkingsdata met due diligence voor bosproducten",
      sectorSignal: "Vezelherkomst, gerecyclede inhoud en verpakkings-BOM-documentatie",
      operationalChallenge:
        "PPWR-verpakkingsbewijs afstemmen op EUDR-traceerbaarheid in pulp- en papierstromen",
      workflowSteps: {
        step1: "Vezel- en verpakkingsscope structureren",
        step2: "Herkomst- en inhoudsbewijs verzamelen",
        step3: "PPWR- en due-diligencepakketten voorbereiden",
      },
      cta: "Demo plannen",
      secondaryCta: "PPWR-module bekijken",
    },
    chemicals: {
      title: "Chemie",
      regulatoryPressure: "CBAM-rapportage voor meststoffen, waterstof en chemische intermediairen",
      sectorSignal: "Installatieniveau-emissies, precursorchemicaliën en multi-site bewijs",
      operationalChallenge:
        "Berekening van ingebedde emissies en aangiftegereedheid synchroon houden over chemiesites",
      workflowSteps: {
        step1: "CN-codes en installaties scopen",
        step2: "Precursor- en procesemissies verzamelen",
        step3: "Aangifteklare bewijsdossiers vastzetten",
      },
      cta: "Demo plannen",
      secondaryCta: "CBAM Calculation Engine bekijken",
    },
  },
};

const sectorsTitle = {
  tr: "Dokuz sektör,\ntek kanıt operasyon modeli",
  en: "Nine sectors,\none evidence operating model",
  nl: "Negen sectoren,\néén bewijsoperatiemodel",
};

const industriesTitle = {
  tr: "AB sürdürülebilirlik mevzuatıyla\nkarşı karşıya olan sektörler",
  en: "Sector workflows for\nEU sustainability regulation",
  nl: "Sectorworkflows voor\nEU-duurzaamheidsregelgeving",
};

const homeHeroTitle = {
  tr: "Tedarikçi verisinden\nbeyana hazır CBAM hesaplamalarına",
  en: "From supplier data to\ndeclaration-ready CBAM calculations",
  nl: "Van leveranciersdata naar\naangifteklare CBAM-berekeningen",
};

function patchLocale(locale) {
  const file = path.join(root, "messages", `${locale}.json`);
  const data = JSON.parse(fs.readFileSync(file, "utf8"));

  // Strip public maturity labels (keep key for safety, empty/neutral)
  if (data.nav?.status) {
    data.nav.status.coreProduct = "";
  }
  if (data.nav?.platformMenu) {
    data.nav.platformMenu.featuredBadge = "";
    data.nav.platformMenu.featuredDescription = featuredDesc[locale];
    data.nav.platformMenu.workspacesLabel = "";
    Object.assign(data.nav.platformMenu.items ?? {}, {});
    Object.assign(data.nav.industriesMenu.items, industryNav[locale]);
  }
  if (data.nav?.solutionsMenu) {
    data.nav.solutionsMenu.featuredBadge = "";
  }
  if (data.home?.hero) {
    data.home.hero.productBadge = "";
    data.home.hero.title = homeHeroTitle[locale];
  }
  if (data.home?.platformRoadmap) {
    data.home.platformRoadmap.coreProductLabel = "";
    data.home.platformRoadmap.maturityLegendAriaLabel = "";
  }
  if (data.demoPage?.preview) {
    data.demoPage.preview.coreProductBadge = "";
  }
  if (data.platformPage?.readyModule) {
    data.platformPage.readyModule.badge = "";
  }
  if (data.companyPage?.cards?.readyProduct) {
    data.companyPage.cards.readyProduct.label =
      locale === "tr" ? "Öne çıkan ürün" : locale === "nl" ? "Uitgelicht product" : "Featured product";
  }

  if (data.industriesPage) {
    data.industriesPage.title = industriesTitle[locale];
    data.industriesPage.sectors.title = sectorsTitle[locale];
    data.industriesPage.sectors.description =
      locale === "tr"
        ? "Farklı sektörler için aynı kanıt mantığıyla yapılandırılmış regülasyon iş akışları"
        : locale === "nl"
          ? "Gestructureerde regelgevingsworkflows voor verschillende sectoren met dezelfde bewijslogica"
          : "Structured regulation workflows for different sectors using the same evidence logic";
    Object.assign(data.industriesPage.items, industryItems[locale]);
  }

  // Neutralize leftover public "Merkez/Core Product" display strings if any remain in known spots
  const scrub = (obj) => {
    if (!obj || typeof obj !== "object") return;
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === "string") {
        if (
          v === "Merkez Ürün" ||
          v === "Çekirdek Ürün" ||
          v === "Core Product" ||
          v === "Kernproduct" ||
          v === "Merkez ürün"
        ) {
          obj[k] = "";
        }
      } else if (typeof v === "object") {
        scrub(v);
      }
    }
  };
  scrub(data);

  // Re-apply intentional replacements after scrub
  data.nav.platformMenu.featuredDescription = featuredDesc[locale];
  data.nav.industriesMenu.items = {
    ...data.nav.industriesMenu.items,
    ...industryNav[locale],
  };
  data.industriesPage.title = industriesTitle[locale];
  data.industriesPage.sectors.title = sectorsTitle[locale];
  Object.assign(data.industriesPage.items, industryItems[locale]);
  data.home.hero.title = homeHeroTitle[locale];
  if (data.companyPage?.cards?.readyProduct) {
    data.companyPage.cards.readyProduct.label =
      locale === "tr" ? "Öne çıkan ürün" : locale === "nl" ? "Uitgelicht product" : "Featured product";
  }

  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  console.log(`patched ${locale}`);
}

for (const locale of locales) patchLocale(locale);
