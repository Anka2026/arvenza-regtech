"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@/i18n/routing";
import { PageContainer } from "@/components/layout/page-container";
import { buttonVariants } from "@/components/ui/button";
import { CbamSignatureVisual } from "@/components/ui/cbam-signature-visual";
import { FadeIn } from "@/components/ui/fade-in";
import { SafeImage } from "@/components/ui/safe-image";
import { PremiumHero, plainTitle } from "@/components/ui/premium-hero";
import { PageCtaBand } from "@/components/pages/shared/page-cta-band";
import { EngineeringPrinciples } from "@/components/platform/engineering-principles";
import { EuRegulationCards, TurkiyeProgrammes } from "@/components/solutions/regulation-families";
import { RegulationMappingTable } from "@/components/solutions/regulation-mapping-table";
import { TrustCenterStrip } from "@/components/trust/trust-center-strip";
import {
  PLATFORM_MODULE_ROUTES,
  resolveModuleScreenshotPath,
  type PlatformModuleKey,
} from "@/lib/platform-modules";
import { SCREENSHOTS, screenshotSrcSet } from "@/lib/assets";
import { cn } from "@/lib/utils";

const FACT_KEYS = ["item1", "item2", "item3"] as const;
const JUMP_LINKS = [
  { anchor: "cbam", key: "cbam" },
  { anchor: "eu-regulations", key: "euRegulations" },
  { anchor: "turkiye", key: "turkiye" },
  { anchor: "principles", key: "principles" },
  { anchor: "mapping", key: "mapping" },
] as const;
const CBAM_FAMILY = ["cbamCalc", "cbamAtlas"] as const satisfies readonly PlatformModuleKey[];
const FAMILY_POINT_KEYS = ["item1", "item2", "item3"] as const;
const LAYER_KEYS = ["supplierEvidence", "productData", "calculationMethodology", "documentationReporting"] as const;

function SectionHead({ id, kicker, title, lead }: { id: string; kicker: string; title: string; lead?: string }) {
  return (
    <FadeIn>
      <p className="calm-kicker">{kicker}</p>
      <h2 id={id} className="calm-h2">
        {title}
      </h2>
      {lead ? <p className="calm-lead">{lead}</p> : null}
    </FadeIn>
  );
}

function CbamFamily() {
  const t = useTranslations("solutionsHub.cbam");
  const tNames = useTranslations("nav.platformMenu.modules");
  const tAreas = useTranslations("nav.solutionsMenu.areas");
  const tModules = useTranslations("platformModules");
  const tHero = useTranslations("home.hero");
  const locale = useLocale();

  return (
    <ul className="mt-10 grid list-none gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-7">
      {CBAM_FAMILY.map((key, i) => {
        const src = resolveModuleScreenshotPath(key, locale);
        const name = key === "cbamCalc" ? tAreas("cbam") : tNames(`${key}.title`);
        const alt = key === "cbamCalc" ? tHero("screenshotAlt") : tModules(`${key}.screenshotAlt`);
        return (
          <li key={key}>
            <FadeIn delay={i * 0.07} className="h-full">
              <Link href={PLATFORM_MODULE_ROUTES[key]} className="family-card group">
                <div className="family-shot family-shot-wide">
                  {src ? (
                    <SafeImage
                      src={src}
                      srcSet={screenshotSrcSet(src)}
                      sizes="(min-width: 1024px) 48vw, 92vw"
                      alt={alt}
                      fill
                      objectFit="object-top"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-8">
                  <p className="family-verb">{t(`items.${key}.verb`)}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#071225]">{name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">{t(`items.${key}.description`)}</p>
                  <ul className="family-points mt-5 flex-1 list-none">
                    {FAMILY_POINT_KEYS.map((point) => (
                      <li key={point}>
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4338ca]" strokeWidth={2.4} aria-hidden="true" />
                        <span>{t(`items.${key}.points.${point}`)}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4338ca]">
                    {t("cta")}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </FadeIn>
          </li>
        );
      })}
    </ul>
  );
}

function StructureRail() {
  const t = useTranslations("platformHub.architecture");
  return (
    <ol className="arch-rail mt-8 list-none">
      {LAYER_KEYS.map((key, i) => (
        <li key={key} className="arch-step">
          <p className="arch-index">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-2 text-[15px] font-semibold leading-snug text-[#071225]">{t(`layers.${key}.title`)}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#64748b]">{t(`layers.${key}.shortDescription`)}</p>
        </li>
      ))}
    </ol>
  );
}

/** Solutions — the single public portfolio page (formerly Platform hub + Solutions). */
export function SolutionsPage() {
  const t = useTranslations("solutionsHub");
  const tChips = useTranslations("platformHub.heroChips");
  const tArch = useTranslations("platformHub.architecture");

  return (
    <>
      <PremiumHero labelledBy="solutions-heading">
        <div className="grid w-full min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10 xl:gap-12">
          <div className="hero-copy-col min-w-0">
            <FadeIn immediate>
              <p className="eyebrow-pill">{t("hero.eyebrow")}</p>
            </FadeIn>
            <FadeIn immediate delay={0.06}>
              <h1 id="solutions-heading" className="heading-hero-gradient mt-4 text-balance lg:mt-5">
                {plainTitle(t("hero.title"))}
              </h1>
            </FadeIn>
            <FadeIn immediate delay={0.12}>
              <p className="body-lead-hero mt-4 lg:mt-5">{t("hero.lead")}</p>
            </FadeIn>
            <FadeIn immediate delay={0.18}>
              <div className="hero-cta-panel mt-6">
                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <Link href="/demo" className={cn(buttonVariants({ variant: "default", size: "lg" }), "w-full sm:w-auto")}>
                    {t("hero.ctaPrimary")}
                  </Link>
                  <a
                    href="#mapping"
                    className={cn(buttonVariants({ variant: "accent-outline", size: "lg" }), "w-full sm:w-auto")}
                  >
                    {t("hero.ctaSecondary")}
                  </a>
                </div>
              </div>
            </FadeIn>
            <FadeIn immediate delay={0.24}>
              <ul className="hero-facts" aria-label={t("hero.factsAriaLabel")}>
                {FACT_KEYS.map((key) => (
                  <li key={key}>
                    <Check strokeWidth={2.4} aria-hidden="true" />
                    <span>{tChips(key)}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
          <FadeIn immediate delay={0.14} direction="none" className="min-w-0 w-full lg:justify-self-end">
            <CbamSignatureVisual alt={t("hero.visualAlt")} priority className="hero-product-stage-home" />
          </FadeIn>
        </div>
      </PremiumHero>

      <nav className="jump-nav" aria-label={t("jump.ariaLabel")}>
        <PageContainer className="min-w-0">
          <ul className="jump-nav-list">
            {JUMP_LINKS.map(({ anchor, key }) => (
              <li key={anchor}>
                <a href={`#${anchor}`} className="jump-nav-link">
                  {t(`jump.${key}`)}
                </a>
              </li>
            ))}
          </ul>
        </PageContainer>
      </nav>

      <section id="cbam" aria-labelledby="cbam-heading" className="calm-section section-light scroll-mt-32">
        <PageContainer className="min-w-0">
          <SectionHead id="cbam-heading" kicker={t("cbam.eyebrow")} title={t("cbam.title")} lead={t("cbam.description")} />
          <CbamFamily />
        </PageContainer>
      </section>

      <section id="eu-regulations" aria-labelledby="eu-heading" className="calm-section section-muted scroll-mt-32">
        <PageContainer className="min-w-0">
          <SectionHead
            id="eu-heading"
            kicker={t("regulations.eyebrow")}
            title={t("regulations.title")}
            lead={t("regulations.description")}
          />
          <div className="mt-10 lg:mt-12">
            <EuRegulationCards layout="rows" />
          </div>
        </PageContainer>
      </section>

      <section id="turkiye" aria-labelledby="turkiye-heading" className="calm-section section-light scroll-mt-32">
        <PageContainer className="min-w-0">
          <TurkiyeProgrammes headingLevel="h2" id="turkiye-heading" />
        </PageContainer>
      </section>

      <div id="principles" className="scroll-mt-32">
        <EngineeringPrinciples id="solutions-principles" />
      </div>

      <section aria-labelledby="structure-heading" className="calm-section section-light">
        <PageContainer className="min-w-0">
          <SectionHead id="structure-heading" kicker={tArch("diagramKicker")} title={tArch("title")} lead={tArch("supportingBody")} />
          <FadeIn delay={0.06}>
            <StructureRail />
          </FadeIn>
        </PageContainer>
      </section>

      <section id="mapping" aria-labelledby="mapping-heading" className="calm-section section-muted scroll-mt-32">
        <PageContainer className="min-w-0">
          <SectionHead
            id="mapping-heading"
            kicker={t("mapping.eyebrow")}
            title={t("mapping.title")}
            lead={t("mapping.description")}
          />
          <div className="mt-10 lg:mt-12">
            <RegulationMappingTable />
          </div>
        </PageContainer>
      </section>

      <TrustCenterStrip />

      <section aria-label={t("cta.title")} className="calm-section section-light page-end-cap">
        <PageContainer className="min-w-0">
          <PageCtaBand
            title={t("cta.title")}
            description={t("cta.description")}
            primaryLabel={t("cta.primary")}
            primaryHref="/demo"
            secondaryLabel={t("cta.secondary")}
            secondaryHref="/resources/cbam-cn-scope-checker"
          />
        </PageContainer>
      </section>
    </>
  );
}
