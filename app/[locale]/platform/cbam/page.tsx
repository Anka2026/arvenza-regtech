export const runtime = 'edge';

import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CbamPlatformPage } from "@/components/platform/cbam/cbam-platform-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.cbamPlatform" });

  return pageMetadata({ locale, path: "/platform/cbam", title: t("title"), description: t("description") });
}

export default async function CbamPlatformRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <CbamPlatformPage />;
}
