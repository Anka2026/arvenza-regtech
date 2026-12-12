export const runtime = "edge";

import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { PLATFORM_FLAGSHIP_MODULES } from "@/lib/platform-modules";
import { SITE_URL } from "@/lib/seo";

const STATIC_PATHS = [
  "",
  "/platform",
  "/platform/cbam",
  "/solutions",
  "/industries",
  "/regulations",
  "/regulations/cbam",
  "/resources",
  "/resources/cbam-cn-scope-checker",
  "/company",
  "/trust",
  "/demo",
  "/legal/privacy-policy",
  "/legal/terms",
  "/legal/cookie-policy",
  "/legal/legal-notice",
  "/legal/accessibility",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const modulePaths = PLATFORM_FLAGSHIP_MODULES.filter((m) => m.slug !== "cbam").map((m) => m.route);
  const paths = Array.from(new Set<string>([...STATIC_PATHS, ...modulePaths]));
  const lastModified = new Date();

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/legal") ? 0.3 : 0.7,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${SITE_URL}/${l}${path}`])),
      },
    }))
  );
}
