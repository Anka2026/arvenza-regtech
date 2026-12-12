"use client";

import { useTranslations } from "next-intl";
import { ArrowRight, Check, Minus } from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { FadeIn } from "@/components/ui/fade-in";

const ITEM_KEYS = ["item1", "item2", "item3", "item4"] as const;

/** One-sentence problem statement with a before/after view instead of problem cards. */
export function ProblemSection() {
  const t = useTranslations("home.problem");

  return (
    <section id="challenge" aria-labelledby="problem-heading" className="calm-section calm-section-white">
      <PageContainer className="min-w-0">
        <FadeIn>
          <p className="calm-kicker">{t("eyebrow")}</p>
          <h2 id="problem-heading" className="calm-h2">
            {t("title")}
          </h2>
        </FadeIn>

        <div className="ba-grid mt-10 lg:mt-12">
          <FadeIn className="h-full">
            <div className="ba-panel ba-before h-full">
              <p className="ba-label">{t("before.label")}</p>
              <ul className="mt-4 space-y-2.5">
                {ITEM_KEYS.map((key) => (
                  <li key={key} className="ba-item">
                    <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#94a3b8]" aria-hidden="true" />
                    <span>{t(`before.items.${key}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <div className="ba-arrow" aria-hidden="true">
            <ArrowRight className="h-6 w-6" />
          </div>
          <FadeIn delay={0.08} className="h-full">
            <div className="ba-panel ba-after h-full">
              <p className="ba-label">{t("after.label")}</p>
              <ul className="mt-4 space-y-2.5">
                {ITEM_KEYS.map((key) => (
                  <li key={key} className="ba-item">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4338ca]" strokeWidth={2.4} aria-hidden="true" />
                    <span>{t(`after.items.${key}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </PageContainer>
    </section>
  );
}
