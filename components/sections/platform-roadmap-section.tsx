"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { FullBleedSection, PageContainer } from "@/components/layout/page-container";
import { OrbitWaveMotif, SectionWaveEdge } from "@/components/home/orbit-wave-motif";
import { sectionHeadSpacing } from "@/components/home/home-section-shell";
import { SectionHeading } from "@/components/home/section-heading";
import { FadeIn } from "@/components/ui/fade-in";
import { RegulationStrip } from "@/components/platform/regulation-strip";
import {
  PLATFORM_FLAGSHIP_MODULES,
  PLATFORM_READY_MODULE,
  PLATFORM_WORKSPACE_MODULES,
  type PlatformModuleDefinition,
  type PlatformModuleKey,
  type PlatformModuleStatus,
} from "@/lib/platform-modules";
import { moduleStatusNavKey, normalizeModuleStatus } from "@/lib/module-status-display";
import {
  Package,
  TreePine,
  Fingerprint,
  Users,
  BarChart3,
  ArrowRight,
  LayoutDashboard,
  Sprout,
  Calculator,
  Droplets,
  Globe2,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const MODULE_ICONS: Record<PlatformModuleKey, typeof TreePine> = {
  cbamCalc: Calculator,
  cbamAtlas: Globe2,
  cbamComplianceConsole: LayoutDashboard,
  ppwr: Package,
  agriClimate: Sprout,
  eudr: TreePine,
  dpp: Fingerprint,
  lumen: GraduationCap,
  supplierEvidence: Users,
  esgReporting: BarChart3,
  waterEfficiency: Droplets,
};

const STATUS_BADGE_CLASS: Record<PlatformModuleStatus, string> = {
  ready: "badge-ready",
  earlyAccess: "badge-pilot",
  availableOnRequest: "badge-pilot",
  roadmap: "badge-coming-soon",
};

function PortfolioGrid({ modules }: { modules: readonly PlatformModuleDefinition[] }) {
  const t = useTranslations("home.platformRoadmap");
  const tStatus = useTranslations("nav.status");

  return (
    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {modules.map((m) => {
        const Icon = MODULE_ICONS[m.key];
        const status = normalizeModuleStatus(m.status);
        return (
          <FadeIn key={m.key} staticReveal>
            <Link href={m.route} className="group block h-full">
              <article
                className={cn(
                  "card-dark h-full opacity-95 transition-colors hover:border-[#7C3AED]/45",
                  status === "roadmap" && "opacity-80"
                )}
              >
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED]/12 ring-1 ring-[#7C3AED]/20">
                    <Icon className="h-[18px] w-[18px] text-[#A78BFA]" aria-hidden="true" />
                  </div>
                  <span className={STATUS_BADGE_CLASS[status]}>{tStatus(moduleStatusNavKey(status))}</span>
                </div>
                <h3 className="text-[15px] font-semibold leading-snug text-[#F8FAFC] group-hover:text-white">
                  {t(`items.${m.key}.title`)}
                </h3>
                <p className="mt-1 line-clamp-3 text-[13px] leading-snug text-[#94A3B8]">
                  {t(`items.${m.key}.description`)}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#C4B5FD] group-hover:text-white">
                  {t("moduleExploreCta")}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </article>
            </Link>
          </FadeIn>
        );
      })}
    </div>
  );
}

export function PlatformRoadmapSection() {
  const t = useTranslations("home.platformRoadmap");

  return (
    <FullBleedSection id="roadmap" ariaLabelledby="roadmap-heading" className="section-dark-band home-section-compact">
      <OrbitWaveMotif variant="dark" orbitAlign="right" />
      <div className="pointer-events-none absolute inset-0 dark-section-glow" aria-hidden="true" />
      <PageContainer className="section-content">
        <FadeIn staticReveal>
          <SectionHeading
            id="roadmap-heading"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
            dark
            className={sectionHeadSpacing}
          />
        </FadeIn>

        <FadeIn staticReveal>
          <RegulationStrip dark className="mb-5 lg:mb-6" />
        </FadeIn>

        <FadeIn staticReveal>
          <article className="card-dark mb-6 border-[#7C3AED]/35 lg:mb-8">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED]/12 ring-1 ring-[#7C3AED]/20">
                <Calculator className="h-[18px] w-[18px] text-[#A78BFA]" aria-hidden="true" />
              </div>
              <span className="badge-core-product">{t("coreProductLabel")}</span>
              <span className="badge-ready">{t("coreProductStatus")}</span>
            </div>
            <h3 className="text-lg font-semibold text-[#F8FAFC] lg:text-xl">{t("coreProductTitle")}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#94A3B8] lg:text-[15px]">
              {t("coreProductDescription")}
            </p>
            <Link
              href={PLATFORM_READY_MODULE.route}
              className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C4B5FD] transition-colors hover:text-white"
            >
              {t("coreProductCta")}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </article>
        </FadeIn>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#94A3B8]">
          {t("platformsLabel")}
        </p>
        <PortfolioGrid modules={PLATFORM_FLAGSHIP_MODULES} />

        <p className="mb-3 mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#94A3B8] lg:mt-8">
          {t("workspacesLabel")}
        </p>
        <PortfolioGrid modules={PLATFORM_WORKSPACE_MODULES} />
      </PageContainer>
      <SectionWaveEdge className="opacity-25" />
    </FullBleedSection>
  );
}
