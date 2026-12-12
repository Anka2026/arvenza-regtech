"use client";

import { useTranslations } from "next-intl";
import { CbamProductScreenshot } from "@/components/ui/cbam-product-screenshot";
import { cn } from "@/lib/utils";

const CAPTION_KEYS = ["supplier", "calculation", "evidence"] as const;

interface HeroProductStageProps {
  className?: string;
}

export function HeroProductStage({ className }: HeroProductStageProps) {
  const t = useTranslations("home.hero");

  return (
    <div className={cn("hero-product-stage hero-product-stage-home min-w-0 overflow-hidden", className)}>
      <div
        className="pointer-events-none absolute -inset-8 rounded-[2.25rem] bg-[radial-gradient(circle_at_40%_30%,rgba(124,58,237,0.28),transparent_58%),radial-gradient(circle_at_80%_70%,rgba(37,99,235,0.18),transparent_55%)] blur-3xl"
        aria-hidden="true"
      />
      <div className="hero-product-frame-wrap relative">
        <div className="hero-product-badge-row">
          <span className="badge-core-product">{t("productBadge")}</span>
        </div>
        <CbamProductScreenshot
          focus="full"
          alt={t("screenshotAlt")}
          size="hero"
          elevated
          priority
          className="relative w-full max-w-full shadow-dashboard-glow"
        />
        <ul className="hero-product-caption-rail" aria-hidden="true">
          {CAPTION_KEYS.map((key) => (
            <li key={key} className="hero-product-caption-item">
              <span className="hero-product-caption-label">{t(`floatCards.${key}.label`)}</span>
              <span className="hero-product-caption-hint">{t(`floatCards.${key}.hint`)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
