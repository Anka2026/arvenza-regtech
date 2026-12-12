"use client";

import { useLocale, useTranslations } from "next-intl";
import { SafeImage } from "@/components/ui/safe-image";
import { CBAM_PRODUCT_SCREENSHOT } from "@/lib/assets";
import { resolveModuleScreenshotPath } from "@/lib/platform-modules";
import { cn } from "@/lib/utils";

/** Anka software-hero composition: CBAM Engine as locomotive + Atlas as secondary layer. */
const CBAM_HERO_EXECUTIVE = CBAM_PRODUCT_SCREENSHOT;
const ATLAS_FALLBACK = "/assets/screenshots/cbam-atlas/dashboard-tr.webp";

interface HeroProductStageProps {
  className?: string;
}

export function HeroProductStage({ className }: HeroProductStageProps) {
  const t = useTranslations("home.hero");
  const locale = useLocale();
  const atlasSrc = resolveModuleScreenshotPath("cbamAtlas", locale) ?? ATLAS_FALLBACK;

  return (
    <div
      className={cn(
        "hero-product-stage hero-product-stage-home hero-product-stage-locomotive min-w-0",
        className
      )}
    >
      <div className="hero-locomotive-theater relative overflow-hidden rounded-[1.35rem] sm:rounded-[1.65rem]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_18%_0%,rgba(8,145,178,0.38),transparent_62%),radial-gradient(760px_480px_at_92%_22%,rgba(99,102,241,0.28),transparent_60%),linear-gradient(180deg,#0b1b30_0%,#0d223b_55%,#091522_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.2] [background-image:linear-gradient(rgba(148,163,184,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.16)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_32%,transparent_78%)]"
          aria-hidden="true"
        />

        <div className="relative z-[1] px-3 pb-8 pt-3 sm:px-4 sm:pb-12 sm:pt-4">
          <div className="mb-3 flex items-center justify-between gap-3 px-0.5">
            <span className="hero-locomotive-badge">{t("productBadge")}</span>
            <span className="hidden text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-cyan-200/75 sm:inline">
              CBAM Calculation Engine
            </span>
          </div>

          <div className="relative min-w-0 pb-8 sm:pb-12">
            <div
              className="pointer-events-none absolute -inset-5 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(34,211,238,0.28),transparent)] blur-2xl"
              aria-hidden="true"
            />
            <div className="hero-locomotive-main relative overflow-hidden rounded-2xl ring-1 ring-white/15">
              <SafeImage
                src={CBAM_HERO_EXECUTIVE}
                alt={t("screenshotAlt")}
                width={1920}
                height={1080}
                priority
                sizes="(max-width: 1024px) 92vw, 56vw"
                className="block h-auto w-full"
                objectFit="contain"
                objectPosition="left top"
              />
            </div>
            <div className="hero-locomotive-secondary absolute -bottom-1 left-[-3%] hidden w-[54%] overflow-hidden rounded-xl ring-1 ring-white/20 sm:block">
              <SafeImage
                src={atlasSrc}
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
      </div>
    </div>
  );
}
