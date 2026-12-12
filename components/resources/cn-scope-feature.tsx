"use client";

import { useTranslations } from "next-intl";
import { ArrowRight, Check, Info, Search } from "lucide-react";
import { Link } from "@/i18n/routing";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const POINT_KEYS = ["item1", "item2", "item3"] as const;

export function CnScopeFeature() {
  const t = useTranslations("resourcesPage.tool");

  return (
    <div className="tool-feature">
      <div className="tool-feature-glow" aria-hidden="true" />
      <div className="tool-feature-grid">
        <div className="min-w-0">
          <p className="eyebrow mb-2.5">{t("eyebrow")}</p>
          <h2 id="tool-heading" className="tool-feature-title">
            {t("title")}
          </h2>
          <p className="tool-feature-desc">{t("description")}</p>
          <ul className="tool-feature-points">
            {POINT_KEYS.map((key) => (
              <li key={key}>
                <Check className="h-4 w-4 shrink-0 text-[#7c3aed]" aria-hidden="true" />
                {t(`points.${key}`)}
              </li>
            ))}
          </ul>
          <Link
            href="/resources/cbam-cn-scope-checker"
            className={cn(buttonVariants({ variant: "default", size: "lg" }), "mt-6 inline-flex w-full gap-2 sm:w-auto")}
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            {t("cta")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="tool-feature-preview" aria-hidden="true">
          <p className="tool-preview-label">{t("previewLabel")}</p>
          <div className="tool-preview-input">
            <Search className="h-4 w-4 text-[#7c3aed]" />
            <span>{t("previewQuery")}</span>
          </div>
          <div className="tool-preview-result">
            <span className="tool-preview-result-dot" />
            {t("previewResult")}
          </div>
          <div className="tool-preview-rows">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
      <p className="tool-feature-note">
        <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
        {t("note")}
      </p>
    </div>
  );
}
