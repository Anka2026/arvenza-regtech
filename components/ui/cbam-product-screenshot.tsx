"use client";

import { useLocale } from "next-intl";
import {
  CBAM_PRODUCT_SCREENSHOT,
  CBAM_SCREENSHOT_FOCUS,
  type CbamScreenshotFocus,
} from "@/lib/assets";
import { resolveModuleScreenshotPath } from "@/lib/platform-modules";
import { BrowserMockup, type BrowserMockupProps } from "@/components/ui/browser-mockup";

type CbamProductScreenshotProps = Omit<BrowserMockupProps, "src"> & {
  focus?: CbamScreenshotFocus;
};

/** Cropped presets (kpi, chart, …) are tuned to the master CBAM screenshot layout */
const LOCALIZED_DASHBOARD_FOCUS = new Set<CbamScreenshotFocus>(["full", "hero"]);

export function CbamProductScreenshot({
  focus = "full",
  alt,
  objectFit,
  objectPosition,
  ...props
}: CbamProductScreenshotProps) {
  const locale = useLocale();
  const preset = CBAM_SCREENSHOT_FOCUS[focus];
  // Home/hero locomotive uses executive HD master; localized Genel Bakış only for in-page product crops
  const src =
    focus === "hero"
      ? CBAM_PRODUCT_SCREENSHOT
      : LOCALIZED_DASHBOARD_FOCUS.has(focus)
        ? resolveModuleScreenshotPath("cbamCalc", locale) ?? CBAM_PRODUCT_SCREENSHOT
        : CBAM_PRODUCT_SCREENSHOT;

  return (
    <BrowserMockup
      src={src}
      alt={alt}
      objectFit={objectFit ?? preset.objectFit}
      objectPosition={objectPosition ?? preset.objectPosition}
      {...props}
    />
  );
}
