"use client";

import { cn } from "@/lib/utils";
import { SafeImage } from "@/components/ui/safe-image";
import { CBAM_PRODUCT_SCREENSHOT, screenshotDimensions, screenshotSrcSet } from "@/lib/assets";

export interface BrowserMockupProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  aspectClass?: string;
  elevated?: boolean;
  size?: "default" | "large" | "hero" | "heroCompact" | "xl" | "showcase" | "feature" | "product";
  objectFit?: "contain" | "cover" | "object-top";
  objectPosition?: string;
  /** Premium empty-state preview when screenshot asset is not yet available */
  placeholder?: React.ReactNode;
}

const sizeClasses: Record<NonNullable<BrowserMockupProps["size"]>, string> = {
  default: "aspect-[16/10]",
  large: "aspect-[16/10]",
  hero: "aspect-[16/10]",
  heroCompact: "aspect-[16/10]",
  xl: "aspect-[16/10]",
  showcase: "aspect-[16/10]",
  feature: "aspect-[16/10]",
  product: "aspect-[4/3]",
};

const SIZES = "(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 820px";

/**
 * One frame standard for product screens: rounded, hairline ring, soft shadow, no fake browser bar.
 * Hero presentation renders the screenshot at its native aspect so nothing is letterboxed.
 */
export function BrowserMockup({
  src,
  alt,
  className,
  priority = false,
  aspectClass,
  size = "default",
  objectFit = "object-top",
  objectPosition,
  placeholder,
}: BrowserMockupProps) {
  const natural = size === "hero" && !aspectClass && !placeholder;
  const srcSet = screenshotSrcSet(src);

  if (natural) {
    const { width, height } = screenshotDimensions(src);
    return (
      <div className={cn("screen-frame w-full max-w-full", className)}>
        <SafeImage
          src={src}
          srcSet={srcSet}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={SIZES}
          objectFit="contain"
          className="block h-auto w-full"
        />
      </div>
    );
  }

  return (
    <div className={cn("screen-frame w-full max-w-full", className)}>
      <div className={cn("relative w-full overflow-hidden bg-[#f8fafc]", aspectClass ?? sizeClasses[size])}>
        {placeholder ?? (
          <SafeImage
            src={src}
            srcSet={srcSet}
            alt={alt}
            fill
            priority={priority}
            objectFit={objectFit}
            objectPosition={objectPosition}
            sizes={SIZES}
          />
        )}
      </div>
    </div>
  );
}

interface PlatformPreviewProps {
  className?: string;
  alt?: string;
}

export function PlatformScreenshotPreview({
  className,
  alt = "CBAM Calculation Engine dashboard",
}: PlatformPreviewProps) {
  return (
    <div className={cn("relative", className)}>
      <BrowserMockup src={CBAM_PRODUCT_SCREENSHOT} alt={alt} priority size="hero" />
    </div>
  );
}
