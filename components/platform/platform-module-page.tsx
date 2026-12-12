"use client";

import { useTranslations } from "next-intl";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  FileCheck2,
  Layers,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { FullBleedSection, PageContainer } from "@/components/layout/page-container";
import { OrbitWaveMotif, SectionWaveEdge } from "@/components/home/orbit-wave-motif";
import { SectionHeading } from "@/components/home/section-heading";
import { FadeIn } from "@/components/ui/fade-in";
import { ProductScreenshot } from "@/components/ui/product-screenshot";
import { PageCtaBand } from "@/components/pages/shared/page-cta-band";
import { buttonVariants } from "@/components/ui/button";
import { balancedGrid } from "@/components/ui/balanced-grid";
import type { PlatformModuleDefinition } from "@/lib/platform-modules";
import { cn } from "@/lib/utils";

type ModuleItem = { key: string; title: string; description: string | null };

/** Cards with an icon when items carry a description; a clean two-column list when they are title-only. */
function ModuleItemList({ items, icon: Icon }: { items: ModuleItem[]; icon: LucideIcon }) {
  const hasDescriptions = items.some((item) => item.description);

  if (!hasDescriptions) {
    return (
      <ul className="grid list-none gap-x-8 gap-y-0 sm:grid-cols-2">
        {items.map((item, i) => (
          <li key={item.key}>
            <FadeIn delay={(i % 2) * 0.06}>
              <div className="flex items-start gap-3 border-b border-[#e2e8f0] py-3.5">
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#7c3aed]/10 ring-1 ring-[#7c3aed]/18"
                  aria-hidden="true"
                >
                  <Check className="h-3 w-3 text-[#7c3aed]" />
                </span>
                <span className="text-sm font-medium leading-snug text-[#071225] lg:text-[15px]">{item.title}</span>
              </div>
            </FadeIn>
          </li>
        ))}
      </ul>
    );
  }

  const grid = balancedGrid(items.length);
  return (
    <div className={grid.grid}>
      {items.map((item, i) => (
        <FadeIn key={item.key} delay={(i % 3) * 0.07} className={cn("h-full", grid.item(i))}>
          <article className="card-glass flex h-full gap-3 p-4 lg:p-5">
            <span className="icon-accent-wrap shrink-0 scale-90" aria-hidden="true">
              <Icon className="h-[17px] w-[17px] text-[#7c3aed]" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold leading-snug text-[#071225] lg:text-[15px]">{item.title}</h3>
              {item.description && (
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748b] lg:text-sm">{item.description}</p>
              )}
            </div>
          </article>
        </FadeIn>
      ))}
    </div>
  );
}

const CAPABILITY_KEYS = ["item1", "item2", "item3", "item4", "item5", "item6", "item7", "item8"] as const;
const STAT_KEYS = ["item1", "item2", "item3"] as const;
const SOLVES_KEYS = ["item1", "item2", "item3"] as const;
const WORKFLOW_KEYS = ["step1", "step2", "step3", "step4", "step5"] as const;
const AUDIENCE_KEYS = ["item1", "item2", "item3", "item4", "item5"] as const;
const OUTPUT_KEYS = ["item1", "item2", "item3", "item4", "item5", "item6"] as const;
const CHIP_KEYS = ["item1", "item2", "item3"] as const;

interface PlatformModulePageProps {
  module: PlatformModuleDefinition;
}

export function PlatformModulePage({ module }: PlatformModulePageProps) {
  const t = useTranslations(`platformModules.${module.i18nKey}`);
  const tShared = useTranslations("platformModules.shared");

  const whyTitle = t.has("why.title")
    ? t("why.title")
    : t.has("positioning.title")
      ? t("positioning.title")
      : "";
  const whyDescription = t.has("why.description")
    ? t("why.description")
    : t.has("positioning.description")
      ? t("positioning.description")
      : "";
  const audienceTitle = t.has("audience.title")
    ? t("audience.title")
    : t.has("useCases.title")
      ? t("useCases.title")
      : "";
  const layerKeys = {
    supplierEvidence: tShared("architectureLayers.supplierEvidence"),
    productData: tShared("architectureLayers.productData"),
    calculationMethodology: tShared("architectureLayers.calculationMethodology"),
    documentationReporting: tShared("architectureLayers.documentationReporting"),
  };
  const architectureLayerKey = t.has("architecture.layerKey")
    ? (t("architecture.layerKey") as keyof typeof layerKeys)
    : "documentationReporting";
  const showArchitectureSection = module.showArchitectureSection !== false;
  const statKeys = STAT_KEYS.filter((key) => t.has(`stats.${key}.value`) && t.has(`stats.${key}.label`));
  const solvesKeys = SOLVES_KEYS.filter((key) => t.has(`solves.items.${key}`));
  const capabilityKeys = CAPABILITY_KEYS.filter((key) => t.has(`capabilities.items.${key}.title`));
  const capabilityGrid = balancedGrid(capabilityKeys.length);

  const audienceItems: ModuleItem[] = AUDIENCE_KEYS.flatMap((key) => {
    const base = t.has(`audience.items.${key}.title`) ? "audience" : t.has(`useCases.items.${key}.title`) ? "useCases" : null;
    if (!base) return [];
    return [
      {
        key,
        title: t(`${base}.items.${key}.title`),
        description: t.has(`${base}.items.${key}.description`) ? t(`${base}.items.${key}.description`) : null,
      },
    ];
  });

  const outputItems: ModuleItem[] = OUTPUT_KEYS.filter((key) => t.has(`outputs.items.${key}.title`)).map((key) => ({
    key,
    title: t(`outputs.items.${key}.title`),
    description: t.has(`outputs.items.${key}.description`) ? t(`outputs.items.${key}.description`) : null,
  }));

  return (
    <div className="platform-module-page">
      <FullBleedSection
        ariaLabelledby="module-hero-heading"
        className="section-hero-light section-hero-home page-hero-top"
      >
        <div className="pointer-events-none absolute inset-0 bg-grid-dots opacity-[0.38]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-20 top-16 h-72 w-72 rounded-full hero-glow-purple blur-3xl" aria-hidden="true" />
        <OrbitWaveMotif variant="hero" showOrbit showWaves />

        <PageContainer className="section-content min-w-0 page-hero-bottom">
          <FadeIn immediate>
            <Link
              href="/platform"
              className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#64748b] transition-colors hover:text-[#7c3aed]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {tShared("backToPlatform")}
            </Link>
          </FadeIn>

          <div className="grid min-w-0 grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,44%)_minmax(0,56%)] lg:gap-10">
            <div className="min-w-0">
              <FadeIn immediate delay={0.06}>
                <p className="eyebrow-pill">{t("eyebrow")}</p>
                <h1 id="module-hero-heading" className="heading-hero-gradient mt-4 text-balance lg:mt-5">
                  {t("title")}
                </h1>
                <p className="body-lead-hero mt-4 lg:mt-5">{t("description")}</p>
              </FadeIn>

              <FadeIn immediate delay={0.12}>
                <div className="hero-cta-panel mt-6">
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                    <Link
                      href="/demo"
                      className={cn(buttonVariants({ variant: "default", size: "lg" }), "w-full sm:w-auto")}
                    >
                      {tShared("requestDemo")}
                    </Link>
                    <Link
                      href="#module-workflow-heading"
                      className={cn(
                        buttonVariants({ variant: "accent-outline", size: "lg" }),
                        "w-full sm:w-auto"
                      )}
                    >
                      {tShared("viewWorkflow")}
                    </Link>
                  </div>
                </div>
              </FadeIn>

              <FadeIn immediate delay={0.18}>
                {statKeys.length > 0 ? (
                  <dl
                    className="platform-module-stats mt-5 grid grid-cols-3 gap-2"
                    aria-label={t.has("stats.ariaLabel") ? t("stats.ariaLabel") : undefined}
                  >
                    {statKeys.map((key) => (
                      <div key={key} className="platform-module-stat">
                        <dd className="platform-module-stat-value">{t(`stats.${key}.value`)}</dd>
                        <dt className="platform-module-stat-label">{t(`stats.${key}.label`)}</dt>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <ul
                    className="mt-5 flex flex-wrap gap-1.5"
                    aria-label={t.has("chipsAriaLabel") ? t("chipsAriaLabel") : undefined}
                  >
                    {CHIP_KEYS.filter((key) => t.has(`chips.${key}`)).map((key) => (
                      <li key={key}>
                        <span className="chip-dark">
                          <span className="chip-dot" aria-hidden="true" />
                          {t(`chips.${key}`)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </FadeIn>
            </div>

            <FadeIn immediate delay={0.12} direction="none" className="min-w-0 w-full">
              <div className="platform-module-hero-visual hero-product-stage relative">
                <div
                  className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-[radial-gradient(circle,rgba(124,58,237,0.14),transparent_68%)] blur-2xl"
                  aria-hidden="true"
                />
                <ProductScreenshot
                  moduleKey={module.key}
                  presentation="hero"
                  alt={t("screenshotAlt")}
                  size="hero"
                  priority
                  className="relative w-full max-w-full"
                />
                {module.key === "waterEfficiency" && t.has("interfaceLanguageNote") && (
                  <p className="product-interface-language-note mt-3">{t("interfaceLanguageNote")}</p>
                )}
              </div>
            </FadeIn>
          </div>
        </PageContainer>
        <SectionWaveEdge className="opacity-50" />
      </FullBleedSection>

      <FullBleedSection ariaLabelledby="module-why-heading" className="section-light home-section-compact">
        <PageContainer className="section-content">
          <FadeIn>
            <SectionHeading
              id="module-why-heading"
              eyebrow={tShared("whyEyebrow")}
              title={whyTitle}
              description={whyDescription}
              wide
              className="mb-0"
            />
          </FadeIn>
          {solvesKeys.length > 0 && (
            <ul className="mt-6 grid list-none gap-3 lg:grid-cols-3">
              {solvesKeys.map((key, i) => (
                <li key={key}>
                  <FadeIn delay={i * 0.07} className="h-full">
                    <div className="platform-module-solves-card card-glass flex h-full gap-3 p-4 lg:p-5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7c3aed]" aria-hidden="true" />
                      <p className="text-sm leading-relaxed text-[#475569]">{t(`solves.items.${key}`)}</p>
                    </div>
                  </FadeIn>
                </li>
              ))}
            </ul>
          )}
        </PageContainer>
        <SectionWaveEdge />
      </FullBleedSection>

      <FullBleedSection ariaLabelledby="module-capabilities-heading" className="section-muted home-section-compact">
        <PageContainer className="section-content">
          <FadeIn>
            <SectionHeading
              id="module-capabilities-heading"
              eyebrow={tShared("capabilitiesEyebrow")}
              title={t("capabilities.title")}
              description={t("capabilities.description")}
              wide
              className="mb-5 lg:mb-6"
            />
          </FadeIn>
          <div className={capabilityGrid.grid}>
            {capabilityKeys.map((key, i) => {
              return (
                <FadeIn key={key} delay={(i % 4) * 0.07} className={cn("h-full", capabilityGrid.item(i))}>
                  <article className="platform-capability-card card-glass flex h-full gap-3 p-4 lg:p-5">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#7c3aed]/10 ring-1 ring-[#7c3aed]/18"
                      aria-hidden="true"
                    >
                      <Check className="h-3 w-3 text-[#7c3aed]" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold leading-snug text-[#071225] lg:text-[15px]">
                        {t(`capabilities.items.${key}.title`)}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#64748b] lg:text-sm">
                        {t(`capabilities.items.${key}.description`)}
                      </p>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </PageContainer>
        <SectionWaveEdge />
      </FullBleedSection>

      <FullBleedSection
        id="module-workflow-heading"
        ariaLabelledby="module-workflow-title"
        className="section-light home-section-compact"
      >
        <PageContainer className="section-content">
          <FadeIn>
            <SectionHeading
              id="module-workflow-title"
              eyebrow={tShared("workflowEyebrow")}
              title={t("workflow.title")}
              description={t("workflow.description")}
              wide
              className="mb-5 lg:mb-6"
            />
          </FadeIn>
          <ol className="platform-workflow-steps list-none">
            {WORKFLOW_KEYS.map((key, index) => {
              if (!t.has(`workflow.steps.${key}.title`)) return null;
              return (
                <li key={key}>
                  <FadeIn delay={index * 0.07} className="h-full">
                    <article className="platform-workflow-step journey-step-compact">
                      <div className="flex items-start gap-3">
                        <span className="step-badge">{String(index + 1).padStart(2, "0")}</span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold leading-snug text-[#071225] lg:text-[15px]">
                            {t(`workflow.steps.${key}.title`)}
                          </h3>
                          {t.has(`workflow.steps.${key}.description`) && (
                            <p className="mt-1.5 text-xs leading-relaxed text-[#64748b] lg:text-sm">
                              {t(`workflow.steps.${key}.description`)}
                            </p>
                          )}
                        </div>
                      </div>
                    </article>
                  </FadeIn>
                </li>
              );
            })}
          </ol>
        </PageContainer>
        <SectionWaveEdge />
      </FullBleedSection>

      <FullBleedSection ariaLabelledby="module-audience-heading" className="section-muted home-section-compact">
        <PageContainer className="section-content">
          <FadeIn>
            <SectionHeading
              id="module-audience-heading"
              eyebrow={tShared("audienceEyebrow")}
              title={audienceTitle}
              wide
              className="mb-5 lg:mb-6"
            />
          </FadeIn>
          <ModuleItemList items={audienceItems} icon={Users} />
        </PageContainer>
        <SectionWaveEdge />
      </FullBleedSection>

      {t.has("outputs.title") && (
        <FullBleedSection ariaLabelledby="module-outputs-heading" className="section-light home-section-compact">
          <PageContainer className="section-content">
            <FadeIn>
              <SectionHeading
                id="module-outputs-heading"
                eyebrow={tShared("outputsEyebrow")}
                title={t("outputs.title")}
                description={t.has("outputs.description") ? t("outputs.description") : undefined}
                wide
                className="mb-5 lg:mb-6"
              />
            </FadeIn>
            <ModuleItemList items={outputItems} icon={FileCheck2} />
          </PageContainer>
          <SectionWaveEdge />
        </FullBleedSection>
      )}

      {showArchitectureSection && t.has("architecture.title") && (
        <FullBleedSection ariaLabelledby="module-architecture-heading" className="section-muted home-section-compact">
          <PageContainer className="section-content">
            <FadeIn>
              <div className="platform-architecture-module-panel">
                <div className="platform-architecture-module-head">
                  <div className="icon-accent-wrap shrink-0">
                    <Layers className="h-[19px] w-[19px] text-[#7c3aed]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7c3aed]">
                      {tShared("architectureEyebrow")}
                    </p>
                    <h2
                      id="module-architecture-heading"
                      className="mt-2 text-[clamp(1.125rem,1.5vw+0.5rem,1.5rem)] font-bold tracking-[-0.02em] text-[#071225]"
                    >
                      {t("architecture.title")}
                    </h2>
                    {t.has("architecture.description") && (
                      <p className="mt-3 text-sm leading-relaxed text-[#64748b] lg:text-[15px]">
                        {t("architecture.description")}
                      </p>
                    )}
                  </div>
                </div>
                <dl className="platform-architecture-fact-grid mt-6">
                  <div className="platform-architecture-fact card-glass p-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748b]">
                      {tShared("architectureLayerLabel")}
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-[#071225]">
                      {layerKeys[architectureLayerKey] ?? layerKeys.documentationReporting}
                    </dd>
                  </div>
                  {t.has("architecture.dataStructured") && (
                    <div className="platform-architecture-fact card-glass p-4">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748b]">
                        {tShared("architectureDataLabel")}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {t("architecture.dataStructured")}
                      </dd>
                    </div>
                  )}
                  {t.has("architecture.evidenceManaged") && (
                    <div className="platform-architecture-fact card-glass p-4">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748b]">
                        {tShared("architectureEvidenceLabel")}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {t("architecture.evidenceManaged")}
                      </dd>
                    </div>
                  )}
                  {t.has("architecture.outputSupported") && (
                    <div className="platform-architecture-fact card-glass p-4">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748b]">
                        {tShared("architectureOutputLabel")}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {t("architecture.outputSupported")}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </FadeIn>
          </PageContainer>
          <SectionWaveEdge />
        </FullBleedSection>
      )}

      <FullBleedSection ariaLabelledby="module-cta-heading" className="section-light home-section-compact page-end-cap">
        <PageContainer className="section-content min-w-0">
          <div className="mt-2">
            <PageCtaBand
              title={t("cta.title")}
              primaryLabel={tShared("requestDemo")}
              primaryHref="/demo"
              secondaryLabel={tShared("exploreProduct")}
              secondaryHref="/platform"
            />
          </div>
        </PageContainer>
        <SectionWaveEdge />
      </FullBleedSection>
    </div>
  );
}
