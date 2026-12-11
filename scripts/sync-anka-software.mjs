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

/** Must mirror MODULE_DEFINITIONS statuses in lib/platform-modules.ts */
const MODULE_STATUS = {
  cbamCalc: "ready",
  cbamAtlas: "availableOnRequest",
  eudr: "ready",
  dpp: "ready",
  ppwr: "earlyAccess",
  agriClimate: "earlyAccess",
  lumen: "availableOnRequest",
  waterEfficiency: "availableOnRequest",
};

/** Workspaces keep their Arvenza copy; only CTA wording follows the registry status */
const WORKSPACE_SOLUTION_STATUS = {
  cbamConsole: "availableOnRequest",
  supplierEvidence: "availableOnRequest",
  esgReporting: "roadmap",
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
    poweredBy: (name) => `Powered by ${name}`,
    exploreCta: "Explore product",
    requestAccessCta: "Request access",
    requestEarlyAccessCta: "Request early access",
    viewProductCta: "View product",
    previewPlaceholder: "Module screenshot available on request — the preview shows the current capability scope.",
    platformsLabel: "Regulation platforms",
    workspacesLabel: "Supporting workspaces",
    readySectionTitle: "Ready products",
    readySectionDescription:
      "CBAM Calculation Engine is the core product. EUDR due diligence and Digital Product Passport platforms are also in operational use on the same evidence and audit-trail foundation.",
    solutionsReadyTitle: "Ready solution workflows",
    solutionsReadyDescription:
      "CBAM compliance is the core use case, alongside ready EUDR due diligence and Digital Product Passport workflows.",
    solutionsRoadmapDescription:
      "Planned use cases that extend the same supplier evidence and documentation logic into ESG reporting readiness.",
    solutionsOnRequestDescription:
      "Specialist platforms and workspaces available on request — access is coordinated with our team.",
    hubCtaTitle: "Explore CBAM Calculation Engine and the full Arvenza portfolio",
    homeModulesLabel: "Arvenza portfolio",
    homeEyebrow: "Arvenza software",
    interestWater: "Aquatrack (water efficiency)",
  },
  tr: {
    statsAria: "Temel göstergeler",
    capabilitiesTitle: "Temel yetenekler",
    workflowTitle: "Nasıl çalışır",
    workflowDescription: "İlk veri girişinden izlenebilir, incelemeye hazır sonuca kadar.",
    audienceTitle: "Kimler için",
    ctaTitle: (name) => `${name} için demo talep edin`,
    poweredBy: (name) => `${name} ile çalışır`,
    exploreCta: "Ürünü inceleyin",
    requestAccessCta: "Erişim talep edin",
    requestEarlyAccessCta: "Erken erişim talep edin",
    viewProductCta: "Ürünü görüntüleyin",
    previewPlaceholder: "Modül ekran görüntüsü talep üzerine paylaşılır — önizleme mevcut yetenek kapsamını gösterir.",
    platformsLabel: "Mevzuat platformları",
    workspacesLabel: "Tamamlayıcı çalışma alanları",
    readySectionTitle: "Hazır ürünler",
    readySectionDescription:
      "CBAM Calculation Engine çekirdek üründür. EUDR özen yükümlülüğü ve Dijital Ürün Pasaportu platformları da aynı kanıt ve denetim izi altyapısı üzerinde operasyonel olarak kullanılmaktadır.",
    solutionsReadyTitle: "Hazır çözüm akışları",
    solutionsReadyDescription:
      "CBAM uyumu çekirdek kullanım senaryosudur; hazır EUDR özen yükümlülüğü ve Dijital Ürün Pasaportu akışlarıyla birlikte sunulur.",
    solutionsRoadmapDescription:
      "Aynı tedarikçi kanıtı ve dokümantasyon mantığını ESG raporlama hazırlığına taşıyan planlı kullanım senaryoları.",
    solutionsOnRequestDescription:
      "Talep üzerine sunulan uzman platformlar ve çalışma alanları — erişim ekibimizle birlikte planlanır.",
    hubCtaTitle: "CBAM Calculation Engine'i ve tüm Arvenza portföyünü keşfedin",
    homeModulesLabel: "Arvenza portföyü",
    homeEyebrow: "Arvenza yazılımları",
    interestWater: "Aquatrack (su verimliliği)",
  },
  nl: {
    statsAria: "Kerncijfers",
    capabilitiesTitle: "Kernfunctionaliteiten",
    workflowTitle: "Zo werkt het",
    workflowDescription: "Van de eerste data-invoer tot een herleidbaar, reviewklaar resultaat.",
    audienceTitle: "Voor wie",
    ctaTitle: (name) => `Bekijk ${name} in een demo`,
    poweredBy: (name) => `Aangedreven door ${name}`,
    exploreCta: "Bekijk het product",
    requestAccessCta: "Toegang aanvragen",
    requestEarlyAccessCta: "Vroege toegang aanvragen",
    viewProductCta: "Product bekijken",
    previewPlaceholder: "Modulescreenshot beschikbaar op aanvraag — het voorbeeld toont de huidige functionele scope.",
    platformsLabel: "Regelgevingsplatforms",
    workspacesLabel: "Aanvullende werkruimtes",
    readySectionTitle: "Beschikbare producten",
    readySectionDescription:
      "CBAM Calculation Engine is het kernproduct. Ook de platforms voor EUDR-zorgvuldigheid en het Digitaal Productpaspoort zijn operationeel in gebruik, op hetzelfde fundament van bewijs en audittrail.",
    solutionsReadyTitle: "Beschikbare oplossingsworkflows",
    solutionsReadyDescription:
      "CBAM-compliance is de kerntoepassing, naast beschikbare workflows voor EUDR-zorgvuldigheid en het Digitaal Productpaspoort.",
    solutionsRoadmapDescription:
      "Geplande toepassingen die dezelfde logica voor leveranciersbewijs en documentatie uitbreiden naar ESG-rapportagegereedheid.",
    solutionsOnRequestDescription:
      "Specialistische platforms en werkruimtes op aanvraag — toegang wordt afgestemd met ons team.",
    hubCtaTitle: "Ontdek CBAM Calculation Engine en het volledige Arvenza-portfolio",
    homeModulesLabel: "Arvenza-portfolio",
    homeEyebrow: "Arvenza-software",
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
  const maturityItems = ensure(messages, "solutionsPage", "maturity", "items");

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

    const status = MODULE_STATUS[key];
    const solutionKey = SOLUTION_KEY[key];
    const cta =
      status === "ready"
        ? c.exploreCta
        : status === "earlyAccess"
          ? c.requestEarlyAccessCta
          : c.requestAccessCta;
    solutions[solutionKey] = {
      title: port.title,
      ...(status === "ready" ? { poweredBy: c.poweredBy(port.title) } : {}),
      problem: port.summary,
      approach: flag.description,
      capability: port.title,
      workflowSteps: Object.fromEntries(
        port.howItWorks.slice(0, 4).map((s, i) => [`step${i + 1}`, s.title])
      ),
      features: toItems(port.capabilities.slice(0, 3).map((v) => v.title)),
      output: port.outputs[0],
      targetTeam: port.whoItsFor[0],
      cta,
      secondaryCta: c.viewProductCta,
    };
    maturityItems[solutionKey] = shortName ?? navModules[key]?.title ?? port.title;
  }

  for (const [solutionKey, status] of Object.entries(WORKSPACE_SOLUTION_STATUS)) {
    const solution = solutions[solutionKey];
    if (!solution) continue;
    if (status === "availableOnRequest") {
      solution.cta = c.requestAccessCta;
      solution.secondaryCta = c.viewProductCta;
    }
  }

  if (roadmapItems.supplier && !roadmapItems.supplierEvidence) {
    roadmapItems.supplierEvidence = roadmapItems.supplier;
  }
  delete roadmapItems.supplier;

  const regs = anka.showcase.regulations;
  const foundations = anka.showcase.foundations;
  messages.softwareShared = {
    regulations: {
      label: regs.label,
      items: toItems(regs.items, (r) => ({ code: r.code, name: r.name })),
    },
    foundations: {
      eyebrow: foundations.eyebrow,
      title: foundations.title,
      description: foundations.description,
      items: toItems(foundations.items, (f) => ({ title: f.title, description: f.description })),
    },
    platforms: {
      eyebrow: anka.showcase.flagship.eyebrow,
      title: anka.showcase.flagship.title,
      description: anka.expansion.flagship.description ?? anka.showcase.flagship.description,
      label: c.platformsLabel,
    },
    workspaces: {
      eyebrow: anka.showcase.moreModules.eyebrow,
      title: anka.showcase.moreModules.title,
      description: anka.expansion.moreModules.description ?? anka.showcase.moreModules.description,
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
  ensure(hub, "sections", "ready");
  hub.sections.ready.title = c.readySectionTitle;
  hub.sections.ready.description = c.readySectionDescription;
  hub.expansion = {
    ...(hub.expansion ?? {}),
    title: anka.showcase.flagship.title,
    description: anka.expansion.flagship.description ?? anka.showcase.flagship.description,
    platformsLabel: c.platformsLabel,
    workspacesLabel: c.workspacesLabel,
  };
  ensure(hub, "cta");
  hub.cta.title = c.hubCtaTitle;

  const sections = ensure(messages, "solutionsPage", "sections");
  ensure(sections, "ready");
  sections.ready.title = c.solutionsReadyTitle;
  sections.ready.description = c.solutionsReadyDescription;
  ensure(sections, "roadmap");
  sections.roadmap.description = c.solutionsRoadmapDescription;
  ensure(sections, "onRequest");
  sections.onRequest.description = c.solutionsOnRequestDescription;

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
