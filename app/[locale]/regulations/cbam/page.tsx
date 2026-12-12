export const runtime = 'edge';

import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getTranslations } from "next-intl/server";
import { RegulationsCbamPage } from "@/components/pages/regulations-cbam-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.regulationsCbam" });
  return pageMetadata({ locale, path: "/regulations/cbam", title: t("title"), description: t("description") });
}

export default async function RegulationsCbamRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <RegulationsCbamPage />;
}
