"use client";

import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { FullBleedSection, PageContainer } from "@/components/layout/page-container";
import { SectionWaveEdge } from "@/components/home/orbit-wave-motif";
import { FadeIn } from "@/components/ui/fade-in";

const STAT_KEYS = ["item1", "item2", "item3"] as const;
const HIGHLIGHT_KEYS = ["item1", "item2", "item3", "item4", "item5", "item6"] as const;

export function CbamKeyFacts() {
  const t = useTranslations("platformModules.cbamCalc");
  if (!t.has("regulation")) return null;

  const statKeys = STAT_KEYS.filter((key) => t.has(`stats.${key}.value`));
  const highlightKeys = HIGHLIGHT_KEYS.filter((key) => t.has(`highlights.${key}`));

  return (
    <FullBleedSection ariaLabelledby="cbam-key-facts-heading" className="section-muted home-section-compact">
      <PageContainer className="section-content min-w-0">
        <FadeIn>
          <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
            <div className="min-w-0">
              <p id="cbam-key-facts-heading" className="eyebrow-pill">
                {t("regulation")}
              </p>
              <dl
                className="platform-module-stats mt-4 grid grid-cols-3 gap-2"
                aria-label={t.has("stats.ariaLabel") ? t("stats.ariaLabel") : undefined}
              >
                {statKeys.map((key) => (
                  <div key={key} className="platform-module-stat">
                    <dd className="platform-module-stat-value">{t(`stats.${key}.value`)}</dd>
                    <dt className="platform-module-stat-label">{t(`stats.${key}.label`)}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <ul className="grid min-w-0 list-none gap-2 sm:grid-cols-2">
              {highlightKeys.map((key) => (
                <li key={key} className="flex items-start gap-2.5 text-sm leading-snug text-[#475569]">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#7c3aed]/10 ring-1 ring-[#7c3aed]/18"
                    aria-hidden="true"
                  >
                    <Check className="h-3 w-3 text-[#7c3aed]" />
                  </span>
                  <span>{t(`highlights.${key}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </PageContainer>
      <SectionWaveEdge />
    </FullBleedSection>
  );
}
