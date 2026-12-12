"use client";

import { useTranslations } from "next-intl";
import { CbamSignatureVisual } from "@/components/ui/cbam-signature-visual";
import { cn } from "@/lib/utils";

interface HeroProductStageProps {
  className?: string;
}

export function HeroProductStage({ className }: HeroProductStageProps) {
  const t = useTranslations("home.hero");

  return (
    <CbamSignatureVisual
      alt={t("screenshotAlt")}
      priority
      className={cn("hero-product-stage-home", className)}
    />
  );
}
