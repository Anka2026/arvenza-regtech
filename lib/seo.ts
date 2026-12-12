import type { Metadata } from "next";
import { locales } from "@/i18n/routing";

/** Canonical host — every canonical, hreflang and og:url uses www. */
export const SITE_URL = "https://www.arvenza.net";
export const SITE_NAME = "Arvenza RegTech";

export const OG_IMAGE = {
  url: "/og/arvenza-og.png",
  width: 1200,
  height: 630,
  alt: "Arvenza RegTech",
} as const;

const OG_LOCALE: Record<string, string> = { en: "en_GB", tr: "tr_TR", nl: "nl_NL" };

/** Locale-independent path, e.g. "" for home or "/platform/cbam". */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const url = `${SITE_URL}/${locale}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
        "x-default": `/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale] ?? locale,
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
