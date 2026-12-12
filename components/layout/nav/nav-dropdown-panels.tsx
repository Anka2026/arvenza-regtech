"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { PLATFORM_MODULE_ROUTES, type PlatformModuleKey } from "@/lib/platform-modules";
import { industryNavHref, type IndustryNavKey } from "@/lib/industry-sector-anchors";
import type { Locale } from "@/i18n/routing";

type SolutionGroupKey = "cbam" | "eu" | "turkiye";

/** Public solutions only — workspace modules (supplier evidence, ESG) stay off navigation. */
const SOLUTION_GROUPS: { key: SolutionGroupKey; modules: readonly PlatformModuleKey[] }[] = [
  { key: "cbam", modules: ["cbamCalc", "cbamAtlas", "cbamComplianceConsole"] },
  { key: "eu", modules: ["eudr", "dpp", "ppwr"] },
  { key: "turkiye", modules: ["agriClimate", "lumen", "waterEfficiency"] },
];

const INDUSTRY_KEYS: IndustryNavKey[] = [
  "steelAluminium",
  "packagingFmcg",
  "automotive",
  "electronics",
  "agriculture",
  "importers",
  "furniture",
  "paperPulp",
  "chemicals",
];

const RESOURCE_KEYS = [
  { key: "regulationUpdates", href: "/regulations" as const },
  { key: "guides", href: "/resources" as const },
  { key: "cbamChecklist", href: "/resources" as const },
  { key: "cbamCnScopeChecker", href: "/resources/cbam-cn-scope-checker" as const },
  { key: "updates", href: "/resources" as const },
] as const;

const COMPANY_KEYS = [
  { key: "about", href: "/company" as const },
  { key: "trust", href: "/trust" as const },
  { key: "legal", href: "/legal/legal-notice" as const },
  { key: "contact", href: "/demo" as const },
] as const;

interface PanelProps {
  onNavigate?: () => void;
  className?: string;
}

function RowArrow() {
  return <ArrowRight className="nav-row-arrow h-3.5 w-3.5" aria-hidden="true" />;
}

function SolutionGroupList({
  groupKey,
  keys,
  onNavigate,
}: {
  groupKey: SolutionGroupKey;
  keys: readonly PlatformModuleKey[];
  onNavigate?: () => void;
}) {
  const t = useTranslations("nav.solutionsMenu");

  return (
    <div className="min-w-0">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">{t(`groups.${groupKey}`)}</p>
      <ul className="mt-2 space-y-0.5">
        {keys.map((key) => (
          <li key={key}>
            <Link href={PLATFORM_MODULE_ROUTES[key]} onClick={onNavigate} className="nav-dropdown-row group">
              <span className="nav-row-label text-sm font-medium text-[#071225] group-hover:text-[#4338ca]">
                {t(`areas.${key === "cbamCalc" ? "cbam" : key}`)}
              </span>
              <RowArrow />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Single Solutions mega menu: featured CBAM card + CBAM family, EU regulations and Türkiye groups. */
export function SolutionsDropdownPanel({ onNavigate, className }: PanelProps) {
  const t = useTranslations("nav.solutionsMenu");
  const tPlatform = useTranslations("nav.platformMenu");

  return (
    <div className={cn("nav-dropdown-panel nav-dropdown-panel-mega", className)}>
      <div className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)]">
        <div className="border-b border-[#e2e8f0] p-4 md:border-b-0 md:border-r md:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
            {tPlatform("featuredLabel")}
          </p>
          <div className="nav-featured-card mt-3">
            <p className="text-base font-semibold leading-snug text-[#071225] lg:text-[17px]">
              {tPlatform("featuredTitle")}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{tPlatform("featuredDescription")}</p>
            <Link
              href="/platform/cbam"
              onClick={onNavigate}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4338ca] transition-colors hover:text-[#312e81]"
            >
              {tPlatform("featuredCta")}
              <ArrowRight className="nav-featured-card-arrow h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="p-4 md:p-5">
          <div className="grid gap-5 sm:grid-cols-3 sm:gap-4">
            {SOLUTION_GROUPS.map(({ key, modules }) => (
              <SolutionGroupList key={key} groupKey={key} keys={modules} onNavigate={onNavigate} />
            ))}
          </div>
          <Link
            href="/solutions"
            onClick={onNavigate}
            className="mt-5 inline-flex items-center gap-1.5 border-t border-[#eef2f7] pt-4 text-sm font-semibold text-[#4338ca] hover:text-[#312e81] sm:w-full"
          >
            {t("allCta")}
            <ArrowRight className="nav-featured-card-arrow h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function IndustriesDropdownPanel({ onNavigate, className }: PanelProps) {
  const t = useTranslations("nav.industriesMenu");
  const locale = useLocale() as Locale;

  return (
    <div className={cn("nav-dropdown-panel w-[min(100vw-2rem,340px)]", className)}>
      <ul className="p-2">
        {INDUSTRY_KEYS.map((key) => (
          <li key={key}>
            <Link
              href={industryNavHref(locale, key)}
              onClick={onNavigate}
              className="nav-dropdown-row-simple"
            >
              <span className="nav-row-label">{t(`items.${key}`)}</span>
              <RowArrow />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ResourcesDropdownPanel({ onNavigate, className }: PanelProps) {
  const t = useTranslations("nav.resourcesMenu");

  return (
    <div className={cn("nav-dropdown-panel w-[min(100vw-2rem,300px)]", className)}>
      <ul className="p-2">
        {RESOURCE_KEYS.map(({ key, href }) => (
          <li key={key}>
            <Link href={href} onClick={onNavigate} className="nav-dropdown-row-simple">
              <span className="nav-row-label">{t(`items.${key}`)}</span>
              <RowArrow />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CompanyDropdownPanel({ onNavigate, className }: PanelProps) {
  const t = useTranslations("nav.companyMenu");

  return (
    <div className={cn("nav-dropdown-panel w-[min(100vw-2rem,320px)]", className)}>
      <ul className="p-2">
        {COMPANY_KEYS.map(({ key, href }) => (
          <li key={key}>
            <Link href={href} onClick={onNavigate} className="nav-dropdown-row-simple">
              <span className="nav-row-label">{t(`items.${key}`)}</span>
              <RowArrow />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { SOLUTION_GROUPS, INDUSTRY_KEYS, RESOURCE_KEYS, COMPANY_KEYS };
