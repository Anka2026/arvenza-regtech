"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import {
  PLATFORM_FLAGSHIP_MODULES,
  PLATFORM_READY_MODULE,
  type PlatformModuleDefinition,
  type PlatformModuleRoute,
} from "@/lib/platform-modules";
import { industryNavHref, type IndustryNavKey } from "@/lib/industry-sector-anchors";
import type { Locale } from "@/i18n/routing";

const ARCHITECTURE_LINK_KEYS = ["platformArchitecture", "evidenceModel", "calculationWorkflow"] as const;

/** Solutions nav: CBAM featured separately + public flagships only (no supplier/ESG). */
const SOLUTION_KEYS: { key: string; href: PlatformModuleRoute }[] = [
  { key: "cbam", href: PLATFORM_READY_MODULE.route },
  ...PLATFORM_FLAGSHIP_MODULES.map((m) => ({ key: m.key, href: m.route })),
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

function ModuleNavList({
  modules,
  onNavigate,
}: {
  modules: readonly PlatformModuleDefinition[];
  onNavigate?: () => void;
}) {
  const t = useTranslations("nav.platformMenu");

  return (
    <ul className="mt-2 space-y-1">
      {modules.map((m) => (
        <li key={m.key}>
          <Link href={m.route} onClick={onNavigate} className="nav-dropdown-row group">
            <span className="nav-row-label text-sm font-medium text-[#071225] group-hover:text-[#7c3aed]">
              {t(`modules.${m.key}.title`)}
            </span>
            <RowArrow />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PlatformDropdownPanel({ onNavigate, className }: PanelProps) {
  const t = useTranslations("nav.platformMenu");

  return (
    <div className={cn("nav-dropdown-panel nav-dropdown-panel-wide", className)}>
      <div className="grid md:grid-cols-[1.12fr_1fr]">
        <div className="border-b border-[#dde5f2]/80 p-4 md:border-b-0 md:border-r md:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
            {t("featuredLabel")}
          </p>
          <div className="nav-featured-card mt-3">
            <h3 className="text-base font-semibold leading-snug text-[#071225] lg:text-[17px]">
              {t("featuredTitle")}
            </h3>
            <p className="mt-2 text-balance text-sm leading-relaxed text-[#64748b]">
              {t("featuredDescription")}
            </p>
            <Link
              href="/platform/cbam"
              onClick={onNavigate}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7c3aed] transition-colors hover:text-[#6d28d9]"
            >
              {t("featuredCta")}
              <ArrowRight className="nav-featured-card-arrow h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="p-4 md:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
            {t("architectureLabel")}
          </p>
          <ul className="mt-2 space-y-1">
            {ARCHITECTURE_LINK_KEYS.map((key) => (
              <li key={key}>
                <Link href="/platform" onClick={onNavigate} className="nav-dropdown-row-simple">
                  <span className="nav-row-label">{t(`architectureLinks.${key}`)}</span>
                  <RowArrow />
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
            {t("platformsLabel")}
          </p>
          <ModuleNavList modules={PLATFORM_FLAGSHIP_MODULES} onNavigate={onNavigate} />

          <Link
            href="/solutions"
            onClick={onNavigate}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7c3aed] hover:text-[#6d28d9]"
          >
            {t("viewSolutionsCta")}
            <ArrowRight className="nav-featured-card-arrow h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SolutionsDropdownPanel({ onNavigate, className }: PanelProps) {
  const t = useTranslations("nav.solutionsMenu");

  return (
    <div className={cn("nav-dropdown-panel w-[min(100vw-2rem,360px)]", className)}>
      <div className="p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
          {t("featuredLabel")}
        </p>
        <Link
          href="/platform/cbam"
          onClick={onNavigate}
          className="nav-featured-card-compact mt-2 flex items-center justify-between gap-3"
        >
          <span className="text-sm font-semibold text-[#071225]">{t("featuredTitle")}</span>
          <ArrowRight className="nav-featured-card-arrow h-4 w-4 shrink-0 text-[#7c3aed]" aria-hidden="true" />
        </Link>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
          {t("areasLabel")}
        </p>
        <ul className="mt-2 space-y-1">
          {SOLUTION_KEYS.map(({ key, href }) => (
            <li key={key}>
              <Link href={href} onClick={onNavigate} className="nav-dropdown-row group">
                <span className="nav-row-label text-sm font-medium text-[#071225] group-hover:text-[#7c3aed]">
                  {t(`areas.${key}`)}
                </span>
                <RowArrow />
              </Link>
            </li>
          ))}
        </ul>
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
        <li>
          <span className="nav-dropdown-row-simple nav-dropdown-row-muted cursor-default">
            {t("items.moreComingSoon")}
          </span>
        </li>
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

export { SOLUTION_KEYS, INDUSTRY_KEYS, RESOURCE_KEYS, COMPANY_KEYS };
