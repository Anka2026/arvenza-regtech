#!/usr/bin/env node
/**
 * Sync Arvenza product copy from the ANKA website software portfolio (single source of truth).
 * Usage: node scripts/sync-anka-software.mjs [path-to-ankasustainability-web]
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const ANKA_ROOT = path.resolve(process.argv[2] ?? path.join(ROOT, "..", "ankasustainability-web"));
const PATCH_DIR = path.join(ANKA_ROOT, "src", "messages", "patches");
const LOCALES = ["en", "tr", "nl"];

/** ANKA portfolio slug → Arvenza platform module key */
const PRODUCT_MAP = {
  "cbam-calculation-engine": "cbamCalc",
  "cbam-atlas": "cbamAtlas",
  "eudr-due-diligence-traceability": "eudr",
  "digital-product-passport-platform": "dpp",
  "packaging-compliance-tool": "ppwr",
  "agri-climate-platform": "agriClimate",
  lumen: "lumen",
  aquatrack: "waterEfficiency",
};

const SHORT_NAMES = {
  cbamAtlas: { en: "CBAM Atlas", tr: "CBAM Atlas", nl: "CBAM Atlas" },
  lumen: { en: "Lumen", tr: "Lumen", nl: "Lumen" },
  waterEfficiency: { en: "Aquatrack", tr: "Aquatrack", nl: "Aquatrack" },
};

const SOLUTION_KEY = {
  cbamAtlas: "cbamAtlas",
  eudr: "eudr",
  dpp: "dpp",
  ppwr: "ppwr",
  agriClimate: "agriClimate",
  lumen: "lumen",
  waterEfficiency: "waterEfficiency",
};

const COPY = {
  en: {
    statsAria: "Key figures",
    capabilitiesTitle: "Core capabilities",
    workflowTitle: "How it works",
    workflowDescription: "From first data entry to a traceable, review-ready result.",
    audienceTitle: "Who it is for",
    ctaTitle: (name) => `See ${name} in a demo`,
    previewPlaceholder: "Product preview — shows the current capability scope.",
    platformsLabel: "Specialist platforms",
    workspacesLabel: "Complementary workspaces",
    regulationsLabel: "Regulatory framework",
    platformsEyebrow: "Platforms",
    platformsTitle: "A dedicated platform for every regulation",
    platformsDescription:
      "Each Arvenza product is engineered around the operating reality of one regulation or standard — who supplies which data, which evidence is required, which article underpins each rule, and whose approval closes the record.",
    workspacesEyebrow: "Complementary modules",
    workspacesTitle: "Workspaces that extend your compliance programme",
    workspacesDescription:
      "Modules that apply the same data discipline as the core platforms — for import portfolio visibility, supplier evidence and ESG reporting.",
    featuredSectionLabel: "Featured",
    featuredSectionTitle: "Featured platforms",
    featuredSectionDescription:
      "CBAM Calculation Engine anchors the portfolio. The EUDR due diligence and Digital Product Passport platforms operate on the same evidence model and audit trail.",
    hubCtaTitle: "Explore CBAM Calculation Engine and the full Arvenza portfolio",
    homeModulesLabel: "Arvenza portfolio",
    homeEyebrow: "Arvenza platforms",
    interestWater: "Aquatrack (water efficiency)",
  },
  tr: {
    statsAria: "Temel göstergeler",
    capabilitiesTitle: "Temel yetenekler",
    workflowTitle: "Nasıl çalışır",
    workflowDescription: "İlk veri girişinden izlenebilir, incelemeye hazır sonuca kadar.",
    audienceTitle: "Kimler için",
    ctaTitle: (name) => `${name} için demo talep edin`,
    previewPlaceholder: "Ürün önizlemesi — mevcut yetenek kapsamını gösterir.",
    platformsLabel: "Uzman platformlar",
    workspacesLabel: "Tamamlayıcı çalışma alanları",
    regulationsLabel: "Düzenleyici çerçeve",
    platformsEyebrow: "Platformlar",
    platformsTitle: "Her düzenleme için uzman bir platform",
    platformsDescription:
      "Her Arvenza ürünü, bir düzenlemenin ya da standardın operasyonel gerçekliğine göre tasarlandı: hangi verinin kimden ve hangi kanıtla alınacağı, her kuralın hangi maddeye dayandığı ve hangi kaydın kimin onayıyla kapanacağı açıkça tanımlanır.",
    workspacesEyebrow: "Tamamlayıcı modüller",
    workspacesTitle: "Uyum programınızı genişleten çalışma alanları",
    workspacesDescription:
      "Ana platformlarla aynı veri disiplinini paylaşan modüller — ithalat portföyü görünürlüğü, tedarikçi kanıtı ve ESG raporlaması için.",
    featuredSectionLabel: "Öne çıkan",
    featuredSectionTitle: "Öne çıkan platformlar",
    featuredSectionDescription:
      "Portföyün merkezinde CBAM Calculation Engine yer alır. EUDR özen yükümlülüğü ve Dijital Ürün Pasaportu platformları aynı kanıt modeli ve denetim izi üzerinde çalışır.",
    hubCtaTitle: "CBAM Calculation Engine’i ve tüm Arvenza portföyünü keşfedin",
    homeModulesLabel: "Arvenza portföyü",
    homeEyebrow: "Arvenza platformları",
    interestWater: "Aquatrack (su verimliliği)",
  },
  nl: {
    statsAria: "Kerncijfers",
    capabilitiesTitle: "Kernfunctionaliteiten",
    workflowTitle: "Zo werkt het",
    workflowDescription: "Van de eerste data-invoer tot een herleidbaar, reviewklaar resultaat.",
    audienceTitle: "Voor wie",
    ctaTitle: (name) => `Bekijk ${name} in een demo`,
    previewPlaceholder: "Productvoorbeeld — toont de huidige functionele scope.",
    platformsLabel: "Specialistische platforms",
    workspacesLabel: "Aanvullende werkruimtes",
    regulationsLabel: "Regelgevingskader",
    platformsEyebrow: "Platforms",
    platformsTitle: "Een dedicated platform voor elke verordening",
    platformsDescription:
      "Elk Arvenza-product is ontworpen rond de operationele realiteit van één verordening of norm: welke data van wie en met welk bewijs wordt verzameld, op welk artikel elke regel rust, en wiens goedkeuring een dossier definitief maakt.",
    workspacesEyebrow: "Aanvullende modules",
    workspacesTitle: "Werkruimtes die uw complianceprogramma verbreden",
    workspacesDescription:
      "Modules met dezelfde datadiscipline als de kernplatforms — voor inzicht in importportefeuilles, leveranciersbewijs en ESG-rapportage.",
    featuredSectionLabel: "Uitgelicht",
    featuredSectionTitle: "Uitgelichte platforms",
    featuredSectionDescription:
      "CBAM Calculation Engine verankert het portfolio. De platforms voor EUDR-zorgvuldigheid en het Digitaal Productpaspoort draaien op hetzelfde bewijsmodel en dezelfde audittrail.",
    hubCtaTitle: "Ontdek CBAM Calculation Engine en het volledige Arvenza-portfolio",
    homeModulesLabel: "Arvenza-portfolio",
    homeEyebrow: "Arvenza-platforms",
    interestWater: "Aquatrack (water-efficiëntie)",
  },
};

function toItems(list, mapItem = (v) => v) {
  return Object.fromEntries(list.map((v, i) => [`item${i + 1}`, mapItem(v)]));
}

function toSteps(list) {
  return Object.fromEntries(
    list.map((v, i) => [`step${i + 1}`, { title: v.title, description: v.description }])
  );
}

async function loadPatches(locale) {
  const load = async (name, exportName) => {
    const file = path.join(PATCH_DIR, `${locale}.${name}.ts`);
    if (!fs.existsSync(file)) throw new Error(`Missing ANKA patch: ${file}`);
    const mod = await import(pathToFileURL(file).href);
    return mod[exportName];
  };
  const showcase = await load("softwareShowcase", `${locale}SoftwareShowcasePatch`);
  const expansion = await load("softwareExpansion", `${locale}SoftwareExpansionPatch`);
  const sp = showcase.softwarePage;
  const ex = expansion.softwarePage;
  return {
    showcase: sp,
    expansion: ex,
    homeSoftware: { ...showcase.home.software, ...expansion.home.software },
    flagship: { ...sp.flagship.products, ...ex.flagship.products },
    portfolio: { ...sp.portfolio.products, ...ex.portfolio.products },
  };
}

function ensure(obj, ...keys) {
  let cur = obj;
  for (const k of keys) {
    if (cur[k] == null || typeof cur[k] !== "object") cur[k] = {};
    cur = cur[k];
  }
  return cur;
}

function categoryFor(flag) {
  return flag.badge ? `${flag.regulation} · ${flag.badge}` : flag.regulation;
}

function syncLocale(locale, messages, anka) {
  const c = COPY[locale];
  const pm = ensure(messages, "platformModules");
  const navModules = ensure(messages, "nav", "platformMenu", "modules");
  const navAreas = ensure(messages, "nav", "solutionsMenu", "areas");
  const metaModules = ensure(messages, "metadata", "platformModules");
  const roadmapItems = ensure(messages, "home", "platformRoadmap", "items");
  const solutions = ensure(messages, "solutionsPage", "solutions");

  for (const [slug, key] of Object.entries(PRODUCT_MAP)) {
    const flag = anka.flagship[slug];
    const port = anka.portfolio[slug];
    if (!flag || !port) throw new Error(`[${locale}] ANKA content missing for ${slug}`);

    const stats = toItems(flag.stats, (s) => ({ value: s.value, label: s.label }));

    if (key === "cbamCalc") {
      const cbam = ensure(pm, "cbamCalc");
      cbam.regulation = flag.regulation;
      cbam.stats = { ariaLabel: c.statsAria, ...stats };
      cbam.highlights = toItems(flag.highlights);
      continue;
    }

    const existing = pm[key] ?? {};
    const preserved = {};
    for (const keep of ["architecture", "interfaceLanguageNote"]) {
      if (existing[keep] != null) preserved[keep] = existing[keep];
    }

    pm[key] = {
      eyebrow: port.title,
      category: categoryFor(flag),
      title: flag.tagline,
      description: port.summary,
      screenshotAlt: port.screenshotAlt,
      stats: { ariaLabel: c.statsAria, ...stats },
      why: { title: anka.showcase.detail.sections.whatItSolves, description: port.heroText },
      solves: { items: toItems(port.solves) },
      capabilities: {
        title: c.capabilitiesTitle,
        description: flag.description,
        items: toItems(port.capabilities, (v) => ({ title: v.title, description: v.description })),
      },
      workflow: {
        title: c.workflowTitle,
        description: c.workflowDescription,
        steps: toSteps(port.howItWorks),
      },
      audience: { title: c.audienceTitle, items: toItems(port.whoItsFor, (v) => ({ title: v })) },
      outputs: {
        title: anka.showcase.detail.sections.outputs,
        items: toItems(port.outputs, (v) => ({ title: v })),
      },
      cta: { title: c.ctaTitle(SHORT_NAMES[key]?.[locale] ?? port.title) },
      ...preserved,
    };

    metaModules[key] = { title: `${port.title} | ${flag.regulation}`, description: port.summary };

    const shortName = SHORT_NAMES[key]?.[locale];
    if (shortName) {
      navModules[key] = { title: shortName };
      navAreas[key] = shortName;
    }

    roadmapItems[key] = {
      title: shortName ?? navModules[key]?.title ?? port.title,
      description: port.summary,
    };

    solutions[SOLUTION_KEY[key]] = {
      title: port.title,
      problem: port.summary,
      approach: flag.description,
      capability: port.title,
      workflowSteps: Object.fromEntries(
        port.howItWorks.slice(0, 4).map((s, i) => [`step${i + 1}`, s.title])
      ),
      features: toItems(port.capabilities.slice(0, 3).map((v) => v.title)),
      output: port.outputs[0],
      targetTeam: port.whoItsFor[0],
    };
  }

  if (roadmapItems.supplier && !roadmapItems.supplierEvidence) {
    roadmapItems.supplierEvidence = roadmapItems.supplier;
  }
  delete roadmapItems.supplier;

  const regs = anka.showcase.regulations;
  const foundations = anka.showcase.foundations;
  messages.softwareShared = {
    regulations: {
      label: c.regulationsLabel,
      items: toItems(regs.items, (r) => ({ code: r.code, name: r.name })),
    },
    foundations: {
      eyebrow: foundations.eyebrow,
      title: foundations.title,
      description: foundations.description,
      items: toItems(foundations.items, (f) => ({ title: f.title, description: f.description })),
    },
    platforms: {
      eyebrow: c.platformsEyebrow,
      title: c.platformsTitle,
      description: c.platformsDescription,
      label: c.platformsLabel,
    },
    workspaces: {
      eyebrow: c.workspacesEyebrow,
      title: c.workspacesTitle,
      description: c.workspacesDescription,
      label: c.workspacesLabel,
    },
  };

  const platformMenu = ensure(messages, "nav", "platformMenu");
  platformMenu.platformsLabel = c.platformsLabel;
  platformMenu.workspacesLabel = c.workspacesLabel;

  const roadmap = ensure(messages, "home", "platformRoadmap");
  roadmap.eyebrow = c.homeEyebrow;
  roadmap.title = anka.homeSoftware.title;
  roadmap.description = anka.homeSoftware.description;
  roadmap.modulesLabel = c.homeModulesLabel;
  roadmap.platformsLabel = c.platformsLabel;
  roadmap.workspacesLabel = c.workspacesLabel;

  const hub = ensure(messages, "platformHub");
  hub.description = anka.expansion.hero?.description ?? anka.showcase.hero.description;
  hub.heroChips = toItems(anka.showcase.hero.trust);
  hub.sections = {
    ready: {
      label: c.featuredSectionLabel,
      title: c.featuredSectionTitle,
      description: c.featuredSectionDescription,
    },
  };
  hub.expansion = {
    ...(hub.expansion ?? {}),
    title: anka.showcase.flagship.title,
    description: anka.expansion.flagship.description ?? anka.showcase.flagship.description,
    platformsLabel: c.platformsLabel,
    workspacesLabel: c.workspacesLabel,
  };
  ensure(hub, "cta");
  hub.cta.title = c.hubCtaTitle;

  const shared = ensure(pm, "shared");
  ensure(shared, "previewPlaceholder");
  shared.previewPlaceholder.description = c.previewPlaceholder;

  const interests = messages.demo?.form?.interests;
  if (interests) {
    interests.cbamAtlas = SHORT_NAMES.cbamAtlas[locale];
    interests.lumen = SHORT_NAMES.lumen[locale];
    interests.waterEfficiency = c.interestWater;
  }
}

function fixAddresses(value) {
  if (typeof value === "string") return value.replace(/Sanayi Sk\. No: 35\/1/g, "Sarıgül Sk. No: 35/1");
  if (Array.isArray(value)) return value.map(fixAddresses);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fixAddresses(v)]));
  }
  return value;
}

for (const locale of LOCALES) {
  const file = path.join(ROOT, "messages", `${locale}.json`);
  const messages = JSON.parse(fs.readFileSync(file, "utf8"));
  const anka = await loadPatches(locale);
  syncLocale(locale, messages, anka);
  const fixed = fixAddresses(messages);
  fs.writeFileSync(file, `${JSON.stringify(fixed, null, 2)}\n`, "utf8");
  console.log(`✓ ${locale}: synced from ${path.relative(ROOT, PATCH_DIR)}`);
}
