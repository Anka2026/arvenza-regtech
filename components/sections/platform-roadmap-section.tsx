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
} from "@/lib/platform-modules";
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

/** Home portfolio: flagships + console; supplier/ESG stay off the home surface. */
const HOME_PORTFOLIO_MODULES: PlatformModuleDefinition[] = [
  ...PLATFORM_FLAGSHIP_MODULES,
  ...PLATFORM_WORKSPACE_MODULES.filter((m) => m.key === "cbamComplianceConsole"),
];

function PortfolioGrid({ modules }: { modules: readonly PlatformModuleDefinition[] }) {
  const t = useTranslations("home.platformRoadmap");

  return (
    <div className="home-portfolio-grid">
      {modules.map((m) => {
        const Icon = MODULE_ICONS[m.key];
        const twoLineTitle = m.key === "cbamComplianceConsole";
        return (
          <FadeIn key={m.key} staticReveal className="h-full">
            <Link href={m.route} className="group block h-full">
              <article className="card-dark home-portfolio-card h-full">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div className="home-portfolio-icon">
                    <Icon className="h-[18px] w-[18px] text-[#A78BFA]" aria-hidden="true" />
                  </div>
                </div>
                <h3
                  className={cn(
                    "text-[15px] font-semibold leading-snug text-[#F8FAFC] transition-colors group-hover:text-white",
                    twoLineTitle && "home-portfolio-title-2line",
                  )}
                >
                  {t(`items.${m.key}.title`)}
                </h3>
                <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#94A3B8]">
                  {t(`items.${m.key}.description`)}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#C4B5FD] transition-colors group-hover:text-white">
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
            wide
            className={sectionHeadSpacing}
          />
        </FadeIn>

        <FadeIn staticReveal>
          <RegulationStrip dark className="mb-5 lg:mb-6" />
        </FadeIn>

        <FadeIn staticReveal>
          <article className="card-dark home-core-product-card mb-6 border-[#7C3AED]/35 lg:mb-8">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <div className="home-portfolio-icon">
                <Calculator className="h-[18px] w-[18px] text-[#A78BFA]" aria-hidden="true" />
              </div>
              <span className="badge-core-product">{t("coreProductLabel")}</span>
            </div>
            <h3 className="text-lg font-semibold text-[#F8FAFC] lg:text-xl">{t("coreProductTitle")}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] lg:text-[15px]">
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
        <PortfolioGrid modules={HOME_PORTFOLIO_MODULES} />
      </PageContainer>
      <SectionWaveEdge className="opacity-25" />
    </FullBleedSection>
  );
}
