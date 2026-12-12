"use client";

import { useLocale, useTranslations } from "next-intl";
import { FullBleedSection, PageContainer } from "@/components/layout/page-container";
import { OrbitWaveMotif, SectionWaveEdge } from "@/components/home/orbit-wave-motif";
import { SectionHeading } from "@/components/home/section-heading";
import { FadeIn } from "@/components/ui/fade-in";
import { SafeImage } from "@/components/ui/safe-image";
import { PageCtaBand } from "@/components/pages/shared/page-cta-band";
import { RegulationStrip } from "@/components/platform/regulation-strip";
import { SolutionShowcaseCard } from "@/components/solutions/solution-showcase-card";
import {
  PLATFORM_FLAGSHIP_MODULES,
  PLATFORM_WORKSPACE_MODULES,
  resolveModuleScreenshotPath,
  type PlatformModuleKey,
} from "@/lib/platform-modules";
import { solutionKeysForModules } from "@/lib/solution-modules";

const HERO_CHIP_KEYS = ["item1", "item2", "item3"] as const;
const PLATFORM_KEYS = solutionKeysForModules(PLATFORM_FLAGSHIP_MODULES);
const WORKSPACE_KEYS = solutionKeysForModules(PLATFORM_WORKSPACE_MODULES);
const HERO_COLLAGE: PlatformModuleKey[] = ["cbamCalc", "eudr", "dpp"];
const REGULATION_COUNT = 6;

function HeroCollage({ alt }: { alt: string }) {
  const locale = useLocale();
  const [main, ...rest] = HERO_COLLAGE.map((key) => resolveModuleScreenshotPath(key, locale));

  return (
    <div className="solutions-hero-collage" role="img" aria-label={alt}>
      <span className="solutions-hero-collage-glow" aria-hidden="true" />
      {main ? (
        <span className="solutions-hero-shot solutions-hero-shot-main">
          <SafeImage src={main} alt="" fill objectFit="object-top" priority />
        </span>
      ) : null}
      {rest.map((src, index) =>
        src ? (
          <span key={src} className={`solutions-hero-shot solutions-hero-shot-${index + 1}`}>
            <SafeImage src={src} alt="" fill objectFit="object-top" priority />
          </span>
        ) : null
      )}
    </div>
  );
}

function SegmentHead({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="solution-segment-head">
      <span className="solution-segment-badge solution-segment-badge-ready">{eyebrow}</span>
      <h2 className="mt-3 text-[clamp(1.375rem,2vw+0.5rem,2rem)] font-bold tracking-[-0.025em] text-[#071225]">
        {title}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#64748b] lg:text-[15px]">{description}</p>
    </div>
  );
}

export function SolutionsPage() {
  const t = useTranslations("solutionsPage");
  const tShared = useTranslations("softwareShared");

  const stats = [
    { value: PLATFORM_KEYS.length + 1, label: t("stats.platforms") },
    { value: REGULATION_COUNT, label: t("stats.regulations") },
    { value: WORKSPACE_KEYS.length, label: t("stats.workspaces") },
  ];

  return (
    <>
      <FullBleedSection ariaLabelledby="solutions-heading" className="section-solutions-hero page-hero-top">
        <div className="pointer-events-none absolute inset-0 bg-grid-dots opacity-[0.32]" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-16 top-20 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.22),transparent_70%)] blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.18),transparent_70%)] blur-3xl"
          aria-hidden="true"
        />
        <OrbitWaveMotif variant="hero" showOrbit showWaves />

        <PageContainer className="section-content min-w-0 page-hero-bottom">
          <div className="grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
            <div className="min-w-0">
              <FadeIn immediate>
                <SectionHeading
                  id="solutions-heading"
                  eyebrow={t("eyebrow")}
                  title={t("title")}
                  description={t("description")}
                  wide
                />
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={t("heroChipsAriaLabel")}>
                  {HERO_CHIP_KEYS.map((key) => (
                    <li key={key}>
                      <span className="chip-dark solution-hero-chip">
                        <span className="chip-dot" aria-hidden="true" />
                        {t(`heroChips.${key}`)}
                      </span>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            </div>
            <FadeIn immediate direction="none" className="min-w-0 w-full">
              <HeroCollage alt={t("heroVisualAlt")} />
            </FadeIn>
          </div>
        </PageContainer>
      </FullBleedSection>

      <FullBleedSection className="section-dark-band solutions-stats-band">
        <div className="pointer-events-none absolute inset-0 dark-section-glow" aria-hidden="true" />
        <PageContainer className="section-content min-w-0 py-8 lg:py-10">
          <div className="grid min-w-0 gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-12">
            <dl className="solutions-stats" aria-label={t("stats.ariaLabel")}>
              {stats.map((stat) => (
                <div key={stat.label} className="solutions-stat">
                  <dd className="solutions-stat-value">{stat.value}</dd>
                  <dt className="solutions-stat-label">{stat.label}</dt>
                </div>
              ))}
            </dl>
            <RegulationStrip dark />
          </div>
        </PageContainer>
      </FullBleedSection>

      <FullBleedSection className="section-light solutions-platforms-section">
        <OrbitWaveMotif variant="section" orbitAlign="right" />
        <PageContainer className="section-content min-w-0 page-section-y">
          <FadeIn>
            <SegmentHead
              eyebrow={tShared("platforms.eyebrow")}
              title={tShared("platforms.title")}
              description={tShared("platforms.description")}
            />
          </FadeIn>
          <FadeIn delay={0.04}>
            <div className="mt-8">
              <SolutionShowcaseCard solutionKey="cbamWorkflows" featured />
            </div>
          </FadeIn>
          <div className="solution-showcase-grid mt-6">
            {PLATFORM_KEYS.map((key, i) => (
              <FadeIn key={key} delay={0.04 + (i % 3) * 0.05} className="h-full">
                <SolutionShowcaseCard solutionKey={key} />
              </FadeIn>
            ))}
          </div>
        </PageContainer>
        <SectionWaveEdge />
      </FullBleedSection>

      <FullBleedSection className="section-muted solutions-workspaces-section page-end-cap">
        <OrbitWaveMotif variant="muted" orbitAlign="left" />
        <PageContainer className="section-content min-w-0 page-section-y">
          <FadeIn>
            <SegmentHead
              eyebrow={tShared("workspaces.eyebrow")}
              title={tShared("workspaces.title")}
              description={tShared("workspaces.description")}
            />
          </FadeIn>
          <div className="solution-showcase-grid mt-8">
            {WORKSPACE_KEYS.map((key, i) => (
              <FadeIn key={key} delay={0.04 + i * 0.05} className="h-full">
                <SolutionShowcaseCard solutionKey={key} />
              </FadeIn>
            ))}
          </div>

          <div className="mt-12 lg:mt-14">
            <PageCtaBand
              title={t("cta.title")}
              primaryLabel={t("cta.primary")}
              primaryHref="/demo"
              secondaryLabel={t("cta.secondary")}
              secondaryHref="/platform/cbam"
            />
          </div>
        </PageContainer>
        <SectionWaveEdge />
      </FullBleedSection>
    </>
  );
}
