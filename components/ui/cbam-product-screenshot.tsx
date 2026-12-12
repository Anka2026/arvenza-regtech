"use client";

import type { CbamScreenshotFocus } from "@/lib/assets";
import type { BrowserMockupProps } from "@/components/ui/browser-mockup";
import { CbamSignatureVisual } from "@/components/ui/cbam-signature-visual";

type CbamProductScreenshotProps = Omit<BrowserMockupProps, "src"> & {
  focus?: CbamScreenshotFocus;
};

/** CBAM Calculation Engine always renders the one signature composition, regardless of legacy crop props. */
export function CbamProductScreenshot({ alt, priority, className }: CbamProductScreenshotProps) {
  return (
    <CbamSignatureVisual
      alt={alt}
      priority={priority}
      className={className?.replace(/\bshadow-\S+/g, "").trim()}
    />
  );
}
