"use client";

import { useLocale, useTranslations } from "next-intl";
import { CalendarCheck2, Scale } from "lucide-react";
import { FullBleedSection, PageContainer } from "@/components/layout/page-container";
import { OrbitWaveMotif, SectionWaveEdge } from "@/components/home/orbit-wave-motif";
import { HeroBackdrop } from "@/components/ui/premium-hero";
import { SectionHeading } from "@/components/home/section-heading";
import { FadeIn } from "@/components/ui/fade-in";
import { RegulatoryRadar } from "@/components/resources/regulatory-radar";
import { RadarNextDeadlines } from "@/components/resources/radar-next-deadlines";
import { RegulationUpdateCard } from "@/components/resources/regulation-update-card";
import { CnScopeFeature } from "@/components/resources/cn-scope-feature";
import { ResourceLibraryCard } from "@/components/resources/resource-library-card";
import { ResourcesContactPanel } from "@/components/resources/resources-contact-panel";
import { RADAR_VERIFIED_ON, REGULATION_UPDATES, formatRadarDate } from "@/lib/regulatory-radar";
import { RESOURCE_LIBRARY } from "@/lib/resources-config";

const HERO_NAV = [
  { key: "radar", href: "#radar" },
  { key: "updates", href: "#updates" },
  { key: "tool", href: "#cn-scope-checker" },
  { key: "library", href: "#library" },
] as const;

export function ResourcesPageContent() {
  const t = useTranslations("resourcesPage");
  const locale = useLocale();

  return (
    <div className="resources-hub">
      <FullBleedSection
        ariaLabelledby="resources-heading"
        parallaxScope
        className="section-hero-light section-resources-hero page-hero-top"
      >
        <HeroBackdrop />
        <PageContainer className="section-content min-w-0 page-hero-bottom">
          <div className="grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.78fr)] lg:gap-12">
            <FadeIn immediate className="min-w-0">
              <p className="eyebrow-pill">{t("eyebrow")}</p>
              <h1 id="resources-heading" className="heading-hero-gradient mt-4 text-balance lg:mt-5">
                {t("title")}
              </h1>
              <p className="body-lead-hero mt-4 lg:mt-5">{t("description")}</p>
              <p className="resources-updated mt-4">
                <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                {t("lastUpdated", { date: formatRadarDate(RADAR_VERIFIED_ON, locale) })}
              </p>
              <nav className="resources-hero-nav mt-6" aria-label={t("heroNavAriaLabel")}>
                {HERO_NAV.map(({ key, href }) => (
                  <a key={key} href={href} className="resources-hero-nav-link">
                    {t(`heroNav.${key}`)}
                  </a>
                ))}
              </nav>
            </FadeIn>
            <FadeIn immediate delay={0.12} direction="none" className="min-w-0">
              <RadarNextDeadlines />
            </FadeIn>
          </div>
        </PageContainer>
        <SectionWaveEdge className="opacity-45" />
      </FullBleedSection>

      <FullBleedSection id="radar" ariaLabelledby="radar-heading" className="section-light resources-section scroll-mt-24">
        <OrbitWaveMotif variant="section" orbitAlign="right" />
        <PageContainer className="section-content min-w-0 page-section-y">
          <FadeIn>
            <SectionHeading
              id="radar-heading"
              eyebrow={t("radar.eyebrow")}
              title={t("radar.title")}
              description={t("radar.description")}
            />
          </FadeIn>
          <FadeIn delay={0.06} className="mt-7 lg:mt-8">
            <RegulatoryRadar />
          </FadeIn>
        </PageContainer>
      </FullBleedSection>

      <FullBleedSection
        id="updates"
        ariaLabelledby="updates-heading"
        className="section-light resources-section resources-section-tint scroll-mt-24"
      >
        <PageContainer className="section-content min-w-0 page-section-y">
          <FadeIn>
            <SectionHeading
              id="updates-heading"
              eyebrow={t("updates.eyebrow")}
              title={t("updates.title")}
              description={t("updates.description")}
            />
          </FadeIn>
          <div className="update-grid mt-7 lg:mt-8">
            {REGULATION_UPDATES.map((update, i) => (
              <FadeIn key={update.key} delay={(i % 2) * 0.06} className="h-full">
                <RegulationUpdateCard update={update} />
              </FadeIn>
            ))}
          </div>
        </PageContainer>
      </FullBleedSection>

      <FullBleedSection
        id="cn-scope-checker"
        ariaLabelledby="tool-heading"
        className="section-light resources-section scroll-mt-24"
      >
        <PageContainer className="section-content min-w-0 page-section-y">
          <FadeIn>
            <CnScopeFeature />
          </FadeIn>
        </PageContainer>
      </FullBleedSection>

      <FullBleedSection
        id="library"
        ariaLabelledby="library-heading"
        className="section-light resources-section resources-section-tint scroll-mt-24"
      >
        <PageContainer className="section-content min-w-0 page-section-y">
          <FadeIn>
            <SectionHeading
              id="library-heading"
              eyebrow={t("library.eyebrow")}
              title={t("library.title")}
              description={t("library.description")}
            />
          </FadeIn>
          <div className="library-grid mt-7 lg:mt-8">
            {RESOURCE_LIBRARY.map((resource, i) => (
              <FadeIn key={resource.key} delay={(i % 3) * 0.06} className="h-full">
                <ResourceLibraryCard resource={resource} />
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.06} className="mt-8 lg:mt-10">
            <ResourcesContactPanel />
          </FadeIn>

          <aside className="resources-disclaimer mt-6" aria-labelledby="resources-disclaimer-title">
            <Scale className="h-4 w-4 shrink-0 text-[#64748b]" aria-hidden="true" />
            <div>
              <p id="resources-disclaimer-title" className="resources-disclaimer-title">
                {t("disclaimer.title")}
              </p>
              <p className="resources-disclaimer-body">{t("disclaimer.body")}</p>
            </div>
          </aside>
        </PageContainer>
        <SectionWaveEdge />
      </FullBleedSection>
    </div>
  );
}
