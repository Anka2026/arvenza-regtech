"use client";

import { useLocale } from "next-intl";
import { SafeImage } from "@/components/ui/safe-image";
import { CBAM_PRODUCT_SCREENSHOT, screenshotSrcSet } from "@/lib/assets";
import { resolveModuleScreenshotPath } from "@/lib/platform-modules";
import { cn } from "@/lib/utils";

const DPP_FALLBACK = "/assets/screenshots/dpp/dashboard-en.webp";

interface CbamSignatureVisualProps {
  alt: string;
  className?: string;
  priority?: boolean;
}

/**
 * The single CBAM Calculation Engine visual used across the site:
 * executive dashboard with the DPP layer in front (Anka software-hero composition).
 */
export function CbamSignatureVisual({ alt, className, priority = false }: CbamSignatureVisualProps) {
  const locale = useLocale();
  const dppSrc = resolveModuleScreenshotPath("dpp", locale) ?? DPP_FALLBACK;

  return (
    <div
      data-parallax
      className={cn("hero-product-stage hero-product-stage-locomotive cbam-signature min-w-0", className)}
    >
      <div className="relative min-w-0 pb-10 sm:pb-14">
        <div
          className="hero-stage-glow pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(34,211,238,0.22),transparent)] blur-2xl"
          aria-hidden="true"
        />
        <div
          className="hero-stage-orb pointer-events-none absolute -right-8 top-8 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.28),transparent_70%)] blur-2xl"
          aria-hidden="true"
        />
        <div
          className="hero-stage-orb pointer-events-none absolute -left-10 bottom-4 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.2),transparent_70%)] blur-2xl [animation-delay:-7s]"
          aria-hidden="true"
        />

        <div className="hero-locomotive-main relative overflow-hidden rounded-2xl ring-1 ring-slate-900/10">
          <SafeImage
            src={CBAM_PRODUCT_SCREENSHOT}
            srcSet={screenshotSrcSet(CBAM_PRODUCT_SCREENSHOT)}
            alt={alt}
            width={1672}
            height={941}
            priority={priority}
            sizes="(max-width: 1024px) 92vw, 56vw"
            className="block h-auto w-full"
            objectFit="contain"
            objectPosition="left top"
          />
        </div>

        <div className="hero-locomotive-secondary absolute -bottom-2 left-[-4%] hidden w-[52%] overflow-hidden rounded-xl ring-1 ring-white/50 sm:block">
          <SafeImage
            src={dppSrc}
            srcSet={screenshotSrcSet(dppSrc)}
            alt=""
            width={1200}
            height={750}
            sizes="30vw"
            className="block h-auto w-full"
            objectFit="contain"
            objectPosition="left top"
          />
        </div>
      </div>
    </div>
  );
}
