import type { PlatformModuleRoute } from "@/lib/platform-modules";

export type RegulationKey = "cbam" | "eudr" | "ppwr" | "dpp" | "turkiye";

export const RADAR_FILTERS = ["all", "cbam", "eudr", "ppwr", "dpp", "turkiye"] as const;
export type RadarFilter = (typeof RADAR_FILTERS)[number];

/** Date on which every fact below was checked against the official source. */
export const RADAR_VERIFIED_ON = "2026-12-12";

/** Axis shown on the radar: 2026 and 2027 at full scale, everything from 2028 compressed into one band. */
export const RADAR_AXIS = { start: "2026-01-01", band: "2028-01-01", end: "2029-01-01" } as const;

export const RADAR_SOURCES = {
  cbamAmendment: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32025R2083",
  cbamDg: "https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en",
  cbamDownstreamDeal:
    "https://www.consilium.europa.eu/en/press/press-releases/2026/12/01/carbon-border-adjustment-mechanism-council-and-parliament-strike-deal-on-stronger-rules/",
  eudrAmendment: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32025R2650",
  eudrCommission: "https://environment.ec.europa.eu/topics/forests/eu-deforestation-regulation-eudr_en",
  eudrReview: "https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_941/IP_26_941_EN.pdf",
  eudrScope: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026R2102",
  ppwrCommission: "https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en",
  ppwrGuidance: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=intcom%3AC%282026%293702",
  dppRegistry:
    "https://single-market-economy.ec.europa.eu/news/digital-product-passport-registry-now-live-2026-07-20_en",
  batteries: "https://eur-lex.europa.eu/eli/reg/2023/1542",
  trEtsRegulation: "https://www.resmigazete.gov.tr/eskiler/2026/08/20260827-7.htm",
  trEtsPlanExtension:
    "https://www.iklim.gov.tr/tr-ets-pilot-uygulama-donemi-izleme-metodolojisi-planlarinin-sunulma-suresinin-uzatilmasi-hakkinda-duyuru-1046",
  trEtsPilot:
    "https://www.iklim.gov.tr/tr-ets-pilot-uygulama-donemine-yonelik-karbon-piyasasi-kurulu-toplanti-kararlarina-kpk-2026-1-iliskin-duyuru-duyuru-45",
  trClimateLaw: "https://www.resmigazete.gov.tr/eskiler/2025/07/20250709-1.htm",
} as const;

/**
 * - fixed: date set in the legal text
 * - earliest: "date X or N months after an implementing/delegated act, whichever is later"
 * - provisional: political agreement, not yet formally adopted
 */
export type MilestoneCertainty = "fixed" | "earliest" | "provisional";

export interface RadarMilestone {
  /** i18n key under resourcesPage.radar.milestones.* */
  id: string;
  /** ISO date (UTC) */
  date: string;
  regulation: RegulationKey;
  certainty: MilestoneCertainty;
  sourceUrl: string;
}

export const RADAR_MILESTONES: readonly RadarMilestone[] = [
  { id: "cbamDefinitive", date: "2026-01-01", regulation: "cbam", certainty: "fixed", sourceUrl: RADAR_SOURCES.cbamDg },
  { id: "cbamAuthorisation", date: "2026-03-31", regulation: "cbam", certainty: "fixed", sourceUrl: RADAR_SOURCES.cbamAmendment },
  { id: "eudrReview", date: "2026-05-04", regulation: "eudr", certainty: "fixed", sourceUrl: RADAR_SOURCES.eudrReview },
  { id: "dppRegistry", date: "2026-07-20", regulation: "dpp", certainty: "fixed", sourceUrl: RADAR_SOURCES.dppRegistry },
  { id: "ppwrApplication", date: "2026-08-12", regulation: "ppwr", certainty: "fixed", sourceUrl: RADAR_SOURCES.ppwrCommission },
  { id: "trEtsRegulation", date: "2026-08-27", regulation: "turkiye", certainty: "fixed", sourceUrl: RADAR_SOURCES.trEtsRegulation },
  { id: "cbamDownstreamDeal", date: "2026-12-01", regulation: "cbam", certainty: "fixed", sourceUrl: RADAR_SOURCES.cbamDownstreamDeal },
  { id: "eudrApplication", date: "2026-12-30", regulation: "eudr", certainty: "fixed", sourceUrl: RADAR_SOURCES.eudrCommission },
  { id: "trEtsPlans", date: "2027-01-27", regulation: "turkiye", certainty: "fixed", sourceUrl: RADAR_SOURCES.trEtsPlanExtension },
  { id: "cbamCertificates", date: "2027-02-01", regulation: "cbam", certainty: "fixed", sourceUrl: RADAR_SOURCES.cbamAmendment },
  { id: "batteryPassport", date: "2027-02-18", regulation: "dpp", certainty: "fixed", sourceUrl: RADAR_SOURCES.batteries },
  { id: "trEtsReport", date: "2027-04-30", regulation: "turkiye", certainty: "fixed", sourceUrl: RADAR_SOURCES.trEtsRegulation },
  { id: "eudrMicroSmall", date: "2027-06-30", regulation: "eudr", certainty: "fixed", sourceUrl: RADAR_SOURCES.eudrCommission },
  { id: "cbamDeclaration", date: "2027-09-30", regulation: "cbam", certainty: "fixed", sourceUrl: RADAR_SOURCES.cbamAmendment },
  { id: "eudrNewProducts", date: "2027-12-30", regulation: "eudr", certainty: "fixed", sourceUrl: RADAR_SOURCES.eudrScope },
  { id: "cbamDownstreamScope", date: "2028-01-01", regulation: "cbam", certainty: "provisional", sourceUrl: RADAR_SOURCES.cbamDownstreamDeal },
  { id: "ppwrLabelling", date: "2028-08-12", regulation: "ppwr", certainty: "earliest", sourceUrl: RADAR_SOURCES.ppwrGuidance },
  { id: "trEtsSurrender", date: "2028-11-30", regulation: "turkiye", certainty: "fixed", sourceUrl: RADAR_SOURCES.trEtsPilot },
  { id: "ppwrRecycledContent", date: "2030-01-01", regulation: "ppwr", certainty: "earliest", sourceUrl: RADAR_SOURCES.ppwrGuidance },
];

export interface RegulationUpdate {
  /** i18n key under resourcesPage.updates.items.* */
  key: RegulationKey;
  sourceUrl: string;
  products: readonly PlatformModuleRoute[];
}

export const REGULATION_UPDATES: readonly RegulationUpdate[] = [
  { key: "cbam", sourceUrl: RADAR_SOURCES.cbamAmendment, products: ["/platform/cbam", "/platform/cbam-atlas"] },
  { key: "eudr", sourceUrl: RADAR_SOURCES.eudrAmendment, products: ["/platform/eudr"] },
  { key: "ppwr", sourceUrl: RADAR_SOURCES.ppwrGuidance, products: ["/platform/ppwr"] },
  { key: "dpp", sourceUrl: RADAR_SOURCES.dppRegistry, products: ["/platform/digital-product-passport"] },
  { key: "turkiye", sourceUrl: RADAR_SOURCES.trEtsRegulation, products: ["/platform/water-efficiency"] },
];

const DAY_MS = 86_400_000;

export function isoToUtc(iso: string): number {
  return Date.parse(`${iso}T00:00:00Z`);
}

/** Start of the given day in UTC, so radar states do not depend on the visitor's timezone. */
export function utcDayStart(date: Date): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
}

/** Position on the radar axis as 0–100 %, 2026–2027 linear (0–80 %), 2028+ compressed into 80–100 %. */
export function radarAxisPosition(time: number): number {
  const start = isoToUtc(RADAR_AXIS.start);
  const band = isoToUtc(RADAR_AXIS.band);
  const end = isoToUtc(RADAR_AXIS.end);
  if (time <= start) return 0;
  if (time < band) return ((time - start) / (band - start)) * 80;
  if (time < end) return 80 + ((time - band) / (end - band)) * 14;
  return 97;
}

export function daysBetween(from: number, to: number): number {
  return Math.round((to - from) / DAY_MS);
}

const INTL_LOCALE: Record<string, string> = { tr: "tr-TR", en: "en-GB", nl: "nl-NL" };

export function formatRadarDate(
  iso: string,
  locale: string,
  style: "long" | "short" | "numeric" = "long"
): string {
  const options: Intl.DateTimeFormatOptions =
    style === "numeric"
      ? { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" }
      : { day: "numeric", month: style, year: "numeric", timeZone: "UTC" };
  return new Intl.DateTimeFormat(INTL_LOCALE[locale] ?? locale, options).format(isoToUtc(iso));
}
