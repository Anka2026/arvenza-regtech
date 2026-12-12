"use client";

import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { Link } from "@/i18n/routing";
import { buttonVariants } from "@/components/ui/button";
import { CbamSignatureVisual } from "@/components/ui/cbam-signature-visual";
import { FadeIn } from "@/components/ui/fade-in";
import { AccentTitle, TheaterHero } from "@/components/ui/theater-hero";
import { cn } from "@/lib/utils";

const FACT_KEYS = ["item1", "item2", "item3"] as const;

export function HeroSection() {
  const t = useTranslations("home.hero");

  return (
    <TheaterHero labelledBy="hero-heading">
      <div className="grid w-full min-w-0 grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        <div className="min-w-0">
          <FadeIn immediate>
            <p className="theater-eyebrow">{t("eyebrow")}</p>
            <h1 id="hero-heading" className="theater-title">
              <AccentTitle text={t("title")} accentClassName="theater-title-accent" />
            </h1>
          </FadeIn>
          <FadeIn immediate delay={0.08}>
            <p className="theater-lead">{t("lead")}</p>
          </FadeIn>
          <FadeIn immediate delay={0.14}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link href="/demo" className={cn(buttonVariants({ variant: "default", size: "lg" }), "w-full sm:w-auto")}>
                {t("ctaPrimary")}
              </Link>
              <Link
                href="/platform/cbam"
                className={cn(buttonVariants({ variant: "inverse", size: "lg" }), "w-full sm:w-auto")}
              >
                {t("ctaSecondary")}
              </Link>
            </div>
          </FadeIn>
          <FadeIn immediate delay={0.2}>
            <ul className="theater-facts" aria-label={t("factsAriaLabel")}>
              {FACT_KEYS.map((key) => (
                <li key={key}>
                  <Check strokeWidth={2.4} aria-hidden="true" />
                  <span>{t(`facts.${key}`)}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <FadeIn immediate delay={0.12} direction="none" className="min-w-0 w-full">
          <CbamSignatureVisual alt={t("screenshotAlt")} priority tone="dark" />
        </FadeIn>
      </div>
    </TheaterHero>
  );
}
