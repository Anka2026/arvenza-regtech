"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { FullBleedSection, PageContainer } from "@/components/layout/page-container";
import { OrbitWaveMotif, SectionWaveEdge } from "@/components/home/orbit-wave-motif";
import { sectionHeadSpacing } from "@/components/home/home-section-shell";
import { SectionHeading } from "@/components/home/section-heading";
import { FadeIn } from "@/components/ui/fade-in";
import { CBAM_JOURNEY_STEP_KEYS } from "@/lib/assets";
import {
  Activity,
  ArrowRight,
  Calculator,
  ClipboardCheck,
  FileStack,
  Send,
  Users,
} from "lucide-react";

const stepIcons = [ClipboardCheck, Users, Calculator, FileStack, Send, Activity] as const;

/** Short six-step strip on home; the full step detail lives on the CBAM product page. */
export function JourneySection() {
  const t = useTranslations("home.journey");

  return (
    <FullBleedSection
      id="journey"
      ariaLabelledby="journey-heading"
      className="section-muted section-rhythm-soft home-section-compact"
    >
      <OrbitWaveMotif variant="muted" orbitAlign="center" showOrbit={false} />
      <PageContainer className="section-content">
        <FadeIn>
          <SectionHeading
            id="journey-heading"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
            wide
            className={sectionHeadSpacing}
          />
        </FadeIn>

        <ol className="journey-step-rail mt-1 grid list-none gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CBAM_JOURNEY_STEP_KEYS.map((key, index) => {
            const Icon = stepIcons[index];
            return (
              <li key={key} className="journey-step-rail-item">
                <FadeIn delay={(index % 6) * 0.06} className="h-full">
                  <article className="flex h-full flex-col rounded-xl border border-[#e2e8f0] bg-white/90 p-4 shadow-card">
                    <div className="flex items-center gap-2.5">
                      <span className="step-badge">{String(index + 1).padStart(2, "0")}</span>
                      <Icon className="h-4 w-4 text-[#7c3aed]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 text-[15px] font-semibold leading-snug text-[#071225]">
                      {t(`steps.${key}.name`)}
                    </h3>
                    <p className="mt-1 text-[13px] leading-snug text-[#64748b]">{t(`steps.${key}.subtitle`)}</p>
                  </article>
                </FadeIn>
              </li>
            );
          })}
        </ol>

        <FadeIn delay={0.1}>
          <Link
            href="/platform/cbam#workflow"
            className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4f46e5] transition-colors hover:text-[#4338ca]"
          >
            {t("detailCta")}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </Link>
        </FadeIn>
      </PageContainer>
      <SectionWaveEdge />
    </FullBleedSection>
  );
}
