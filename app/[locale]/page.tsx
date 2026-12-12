export const runtime = 'edge';

import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/sections/hero-section";
import { TrustCenterStrip } from "@/components/trust/trust-center-strip";
import { ProblemSection } from "@/components/sections/problem-section";
import { ProductTour } from "@/components/home/product-tour";
import { EngineeringPrinciples } from "@/components/platform/engineering-principles";
import { OtherRegulationsSection } from "@/components/sections/other-regulations-section";
import { CtaSection } from "@/components/sections/cta-section";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.home" });

  return pageMetadata({ locale, path: "", title: t("title"), description: t("description") });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <TrustCenterStrip className="border-b border-[#e2e8f0] bg-white" />
      <ProblemSection />
      <ProductTour />
      <EngineeringPrinciples />
      <OtherRegulationsSection />
      <CtaSection />
    </>
  );
}
