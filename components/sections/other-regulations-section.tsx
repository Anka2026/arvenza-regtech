"use client";

import { useTranslations } from "next-intl";
import { PageContainer } from "@/components/layout/page-container";
import { FadeIn } from "@/components/ui/fade-in";
import { EuRegulationCards, TurkiyeProgrammes } from "@/components/solutions/regulation-families";

/** Home: the same evidence model applied to EUDR, DPP and PPWR, then the Türkiye programmes. */
export function OtherRegulationsSection() {
  const t = useTranslations("home.regulations");

  return (
    <section id="regulations" aria-labelledby="regulations-heading" className="calm-section calm-section-white">
      <PageContainer className="min-w-0">
        <FadeIn>
          <p className="calm-kicker">{t("eyebrow")}</p>
          <h2 id="regulations-heading" className="calm-h2">
            {t("title")}
          </h2>
          <p className="calm-lead">{t("description")}</p>
        </FadeIn>
        <div className="mt-10 lg:mt-12">
          <EuRegulationCards layout="grid" />
        </div>
        <div className="mt-14 border-t border-[#e2e8f0] pt-12 lg:mt-16">
          <TurkiyeProgrammes />
        </div>
      </PageContainer>
    </section>
  );
}
