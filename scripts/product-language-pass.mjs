#!/usr/bin/env node
/**
 * Product language and architecture pass — i18n patches for EN/TR/NL.
 * Run: node scripts/product-language-pass.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const LOCALES = ["en", "tr", "nl"];

function load(locale) {
  const file = path.join(ROOT, "messages", `${locale}.json`);
  return { file, data: JSON.parse(fs.readFileSync(file, "utf8")) };
}

function save({ file, data }) {
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

const EXPANSION = {
  en: {
    title: "Architecture expansion on the same evidence model",
    description:
      "Future capabilities extend the platform architecture through early-access and roadmap modules — detailed workflows live under Solutions.",
    earlyAccessLabel: "Early access capabilities",
    roadmapLabel: "Roadmap capabilities",
    viewSolutionsCta: "View all solutions",
  },
  tr: {
    title: "Aynı kanıt modeli üzerinde mimari genişleme",
    description:
      "Gelecek yetenekler platform mimarisini erken erişim ve yol haritası modülleriyle genişletir — ayrıntılı iş akışları Çözümler altında yer alır.",
    earlyAccessLabel: "Erken erişim yetenekleri",
    roadmapLabel: "Yol haritası yetenekleri",
    viewSolutionsCta: "Tüm çözümleri inceleyin",
  },
  nl: {
    title: "Architectuuruitbreiding op hetzelfde bewijsmodel",
    description:
      "Toekomstige capabilities breiden de platformarchitectuur uit via modules in vroege toegang en roadmap — gedetailleerde workflows staan onder Oplossingen.",
    earlyAccessLabel: "Capabilities in vroege toegang",
    roadmapLabel: "Roadmap-capabilities",
    viewSolutionsCta: "Alle oplossingen bekijken",
  },
};

const PLATFORM_MENU = {
  en: {
    architectureLabel: "Platform architecture",
    architectureLinks: {
      platformArchitecture: "Platform architecture",
      evidenceModel: "Evidence model",
      calculationWorkflow: "Calculation workflow",
    },
    earlyAccessLabel: "Early access capabilities",
    viewSolutionsCta: "View all solutions",
    featuredLabel: "Featured product",
  },
  tr: {
    architectureLabel: "Platform mimarisi",
    architectureLinks: {
      platformArchitecture: "Platform mimarisi",
      evidenceModel: "Kanıt modeli",
      calculationWorkflow: "Hesaplama iş akışı",
    },
    earlyAccessLabel: "Erken erişim yetenekleri",
    viewSolutionsCta: "Tüm çözümleri inceleyin",
    featuredLabel: "Öne çıkan ürün",
  },
  nl: {
    architectureLabel: "Platformarchitectuur",
    architectureLinks: {
      platformArchitecture: "Platformarchitectuur",
      evidenceModel: "Bewijsmodel",
      calculationWorkflow: "Berekeningsworkflow",
    },
    earlyAccessLabel: "Capabilities in vroege toegang",
    viewSolutionsCta: "Alle oplossingen bekijken",
    featuredLabel: "Uitgelicht product",
  },
};

for (const locale of LOCALES) {
  const bundle = load(locale);
  const d = bundle.data;

  d.platformHub.expansion = EXPANSION[locale];
  Object.assign(d.nav.platformMenu, PLATFORM_MENU[locale]);

  d.nav.resourcesMenu.items.updates =
    locale === "en" ? "Updates" : locale === "tr" ? "Güncellemeler" : "Updates";
  delete d.nav.resourcesMenu.items.insights;

  d.platformHub.heroChips =
    locale === "en"
      ? { item1: "Ready CBAM Calculation Engine", item2: "Shared evidence architecture", item3: "Transparent capability map" }
      : locale === "tr"
        ? {
            item1: "Kullanıma hazır CBAM Calculation Engine",
            item2: "Ortak kanıt mimarisi",
            item3: "Şeffaf yetenek haritası",
          }
        : {
            item1: "Gereed CBAM Calculation Engine",
            item2: "Gedeeld bewijsarchitectuur",
            item3: "Transparante capability-kaart",
          };

  d.platformHub.cta.secondary =
    locale === "en" ? "View solutions" : locale === "tr" ? "Çözümleri inceleyin" : "Oplossingen bekijken";

  d.industriesPage.sectors.description =
    locale === "en"
      ? "Structured regulation workflows for different sectors using the same evidence logic — Ready, Early Access or Roadmap"
      : locale === "tr"
        ? "Farklı sektörler için aynı kanıt mantığıyla yapılandırılmış regülasyon iş akışları — Kullanıma hazır, Erken Erişim veya Yol Haritası"
        : "Gestructureerde regelgevingsworkflows voor verschillende sectoren met dezelfde bewijslogica — Gereed, Vroege Toegang of Roadmap";

  if (d.companyPage?.heroChips) {
    if (locale === "tr") {
      d.companyPage.heroChips.item2 = "Kullanıma hazır CBAM Calculation Engine";
      d.companyPage.heroChips.item3 = "Hollanda merkezli işletici";
    }
  }

  if (locale === "en") {
    d.solutionsPage.solutions.cbamWorkflows.cta = "Explore CBAM Calculation Engine";
    d.solutionsPage.solutions.cbamConsole.cta = "Request early access";
    d.solutionsPage.solutions.ppwr.cta = "Request early access";
    d.solutionsPage.solutions.agriClimate.cta = "Request early access";
    d.solutionsPage.solutions.eudr.cta = "Follow roadmap";
    d.solutionsPage.solutions.dpp.cta = "Follow roadmap";
    d.metadata.platformModules.ppwr.title =
      "PPWR / Packaging Compliance | Packaging Data and Supplier Evidence";
    d.metadata.platformModules.cbamComplianceConsole.title =
      "CBAM Compliance Console | Evidence and Reporting Readiness";
  } else if (locale === "tr") {
    d.solutionsPage.solutions.cbamWorkflows.cta = "CBAM Calculation Engine'i İnceleyin";
    d.solutionsPage.solutions.cbamConsole.cta = "Erken Erişim Talep Edin";
    d.solutionsPage.solutions.ppwr.cta = "Erken Erişim Talep Edin";
    d.solutionsPage.solutions.agriClimate.cta = "Erken Erişim Talep Edin";
    d.solutionsPage.solutions.eudr.cta = "Yol Haritasını Takip Edin";
    d.solutionsPage.solutions.dpp.cta = "Yol Haritasını Takip Edin";
    d.metadata.platformModules.ppwr.title =
      "PPWR / Ambalaj Uyumu | Ambalaj Verisi ve Tedarikçi Kanıtı";
    d.metadata.platformModules.cbamComplianceConsole.title =
      "CBAM Compliance Console | Kanıt ve Raporlama Hazırlığı";
  } else {
    d.solutionsPage.solutions.cbamWorkflows.cta = "CBAM Calculation Engine bekijken";
    d.solutionsPage.solutions.cbamConsole.cta = "Vroege toegang aanvragen";
    d.solutionsPage.solutions.ppwr.cta = "Vroege toegang aanvragen";
    d.solutionsPage.solutions.agriClimate.cta = "Vroege toegang aanvragen";
    d.solutionsPage.solutions.eudr.cta = "Roadmap volgen";
    d.solutionsPage.solutions.dpp.cta = "Roadmap volgen";
    d.metadata.platformModules.ppwr.title =
      "PPWR / Packaging Compliance | Verpakkingsdata en leveranciersbewijs";
    d.metadata.platformModules.cbamComplianceConsole.title =
      "CBAM Compliance Console | Bewijs- en rapportagegereedheid";
  }

  save(bundle);
  console.log(`✓ Patched ${locale}.json`);
}

console.log("\nProduct language pass complete");
