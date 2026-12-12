"use client";

import type { BrowserMockupProps } from "@/components/ui/browser-mockup";
import { CbamSignatureVisual } from "@/components/ui/cbam-signature-visual";
import type { CbamScreenshotFocus } from "@/lib/assets";
import { cn } from "@/lib/utils";

interface CbamProductShowcaseProps {
  alt: string;
  focus?: CbamScreenshotFocus;
  variant?: "hero" | "feature";
  mockupSize?: BrowserMockupProps["size"];
  priority?: boolean;
  className?: string;
}

export function CbamProductShowcase({
  alt,
  variant = "feature",
  priority = false,
  className,
}: CbamProductShowcaseProps) {
  return (
    <CbamSignatureVisual
      alt={alt}
      priority={priority}
      className={cn(
        "w-full",
        variant === "hero" && "mx-auto max-w-[600px] lg:max-w-none",
        className
      )}
    />
  );
}
