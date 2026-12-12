/** Centralized public asset paths — matches files in public/assets */

/** Square brand mark, 160px — rendered at 40–72px */
const LOGO_MARK = "/assets/brand/arvenza-logo-mark-160.webp";

export const BRAND = {
  logoMain: LOGO_MARK,
  logoSymbol: LOGO_MARK,
  logoHeader: LOGO_MARK,
} as const;

/** Master visual for CBAM Calculation Engine — real product UI */
export const CBAM_PRODUCT_SCREENSHOT =
  "/assets/screenshots/cbam/cbam-calculation-engine-main.webp";

/** Native size of screenshot masters that are not the standard 2400×1500 */
const SCREENSHOT_DIMENSIONS: Record<string, { width: number; height: number }> = {
  [CBAM_PRODUCT_SCREENSHOT]: { width: 1672, height: 941 },
  "/assets/screenshots/cbam-console/dashboard.webp": { width: 1578, height: 853 },
  "/assets/screenshots/cbam-console/dashboard-en.webp": { width: 1578, height: 853 },
  "/assets/screenshots/cbam-console/dashboard-tr.webp": { width: 1578, height: 853 },
  "/assets/screenshots/cbam-console/dashboard-nl.webp": { width: 1578, height: 853 },
  "/assets/screenshots/supplier-evidence/dashboard-tr.webp": { width: 1586, height: 992 },
  "/assets/screenshots/supplier-evidence/dashboard-en.webp": { width: 1920, height: 1200 },
  "/assets/screenshots/esg-workspace/dashboard-tr.webp": { width: 1920, height: 1200 },
  "/assets/screenshots/esg-workspace/dashboard-en.webp": { width: 1920, height: 1200 },
};

export function screenshotDimensions(src: string): { width: number; height: number } {
  return SCREENSHOT_DIMENSIONS[src] ?? { width: 2400, height: 1500 };
}

/**
 * Screenshot webp masters ship with a `-1200.webp` sibling
 * (scripts/optimize-public-images.mjs); returns a srcSet for both.
 */
export function screenshotSrcSet(src: string): string | undefined {
  if (!src.startsWith("/assets/screenshots/") || !src.endsWith(".webp") || src.endsWith("-1200.webp")) {
    return undefined;
  }
  const { width } = screenshotDimensions(src);
  return `${src.replace(/\.webp$/, "-1200.webp")} 1200w, ${src} ${width}w`;
}

export type CbamScreenshotFocus =
  | "full"
  | "hero"
  | "heroNav"
  | "sidebar"
  | "kpi"
  | "chart"
  | "calculation"
  | "insightRail"
  | "monitoring";

export const CBAM_SCREENSHOT_FOCUS: Record<
  CbamScreenshotFocus,
  { objectPosition: string; objectFit: "contain" | "cover" }
> = {
  full: { objectPosition: "left top", objectFit: "contain" },
  hero: { objectPosition: "left top", objectFit: "contain" },
  heroNav: { objectPosition: "left top", objectFit: "contain" },
  sidebar: { objectPosition: "left center", objectFit: "contain" },
  kpi: { objectPosition: "36% 14%", objectFit: "cover" },
  chart: { objectPosition: "50% 58%", objectFit: "cover" },
  calculation: { objectPosition: "left top", objectFit: "contain" },
  insightRail: { objectPosition: "93% 46%", objectFit: "cover" },
  monitoring: { objectPosition: "38% 20%", objectFit: "cover" },
};

export const SCREENSHOTS = {
  cbamEngine: CBAM_PRODUCT_SCREENSHOT,
  cbamConsole: "/assets/screenshots/cbam-console/dashboard.webp",
  cbamProduct: CBAM_PRODUCT_SCREENSHOT,
  eudr: "/assets/screenshots/eudr/dashboard-en.webp",
  ppwr: "/assets/screenshots/ppwr/dashboard-en.webp",
  dpp: "/assets/screenshots/dpp/dashboard-en.webp",
  supplierEvidence: "/assets/screenshots/supplier-evidence/dashboard-tr.webp",
  esgWorkspace: "/assets/screenshots/esg-workspace/dashboard-tr.webp",
  agriClimate: "/assets/screenshots/agri-climate/dashboard-en.webp",
} as const;

export const PLATFORM_HERO_SCREENSHOT = CBAM_PRODUCT_SCREENSHOT;

export type ModuleKey =
  | "cbamCalc"
  | "cbamConsole"
  | "eudr"
  | "ppwr"
  | "dpp"
  | "supplier"
  | "esg"
  | "agri";

export type ModuleScreenshotKey = ModuleKey;

export const MODULE_SCREENSHOTS: Record<ModuleKey, string> = {
  cbamCalc: CBAM_PRODUCT_SCREENSHOT,
  cbamConsole: SCREENSHOTS.cbamConsole,
  eudr: SCREENSHOTS.eudr,
  ppwr: SCREENSHOTS.ppwr,
  dpp: SCREENSHOTS.dpp,
  supplier: SCREENSHOTS.supplierEvidence,
  esg: SCREENSHOTS.esgWorkspace,
  agri: SCREENSHOTS.agriClimate,
};

export const MODULE_KEYS: ModuleKey[] = [
  "cbamCalc",
  "cbamConsole",
  "eudr",
  "ppwr",
  "dpp",
  "supplier",
  "esg",
  "agri",
];

/** CBAM customer journey — core product workflow */
export const CBAM_JOURNEY_STEP_KEYS = [
  "assess",
  "collect",
  "calculate",
  "evidence",
  "report",
  "monitor",
] as const;

export type CbamJourneyStepKey = (typeof CBAM_JOURNEY_STEP_KEYS)[number];

/** Platform roadmap modules — CBAM Calculation Engine is separate (ready core product) */
export const ROADMAP_MODULE_CONFIG = [
  { key: "cbamComplianceConsole", status: "pilot" as const },
  { key: "ppwr", status: "pilot" as const },
  { key: "agriClimate", status: "pilot" as const },
  { key: "eudr", status: "comingSoon" as const },
  { key: "dpp", status: "comingSoon" as const },
  { key: "supplier", status: "comingSoon" as const },
  { key: "esgReporting", status: "comingSoon" as const },
] as const;

export type RoadmapModuleKey = (typeof ROADMAP_MODULE_CONFIG)[number]["key"];

export const ROADMAP_MODULE_KEYS = ROADMAP_MODULE_CONFIG.map((m) => m.key);

export type LogoVariant = "main" | "dark" | "white" | "symbol";

export function getLogoSrc(variant: LogoVariant = "main"): string {
  return variant === "symbol" ? BRAND.logoSymbol : BRAND.logoMain;
}
