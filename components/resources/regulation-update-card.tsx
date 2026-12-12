"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/routing";
import type { PlatformModuleRoute } from "@/lib/platform-modules";
import { RADAR_VERIFIED_ON, formatRadarDate, type RegulationUpdate } from "@/lib/regulatory-radar";

const PRODUCT_LABEL_KEY: Partial<Record<PlatformModuleRoute, string>> = {
  "/platform/cbam": "cbam",
  "/platform/cbam-atlas": "cbamAtlas",
  "/platform/eudr": "eudr",
  "/platform/ppwr": "ppwr",
  "/platform/digital-product-passport": "dpp",
  "/platform/water-efficiency": "waterEfficiency",
};

const SECTION_KEYS = ["whatChanged", "meaning", "nextStep"] as const;

export function RegulationUpdateCard({ update }: { update: RegulationUpdate }) {
  const t = useTranslations("resourcesPage");
  const locale = useLocale();
  const base = `updates.items.${update.key}` as const;
  const titleId = `update-${update.key}-title`;

  return (
    <article className="update-card card-premium" data-regulation={update.key} aria-labelledby={titleId}>
      <header className="update-card-head">
        <span className="radar-reg-tag">
          <span className="radar-reg-dot" aria-hidden="true" />
          {t(`regulations.${update.key}`)}
        </span>
        <h3 id={titleId} className="update-card-title">
          {t(`${base}.title`)}
        </h3>
        <p className="update-card-status">
          <span className="update-card-status-dot" aria-hidden="true" />
          {t(`${base}.status`)}
        </p>
      </header>

      <dl className="update-card-body">
        {SECTION_KEYS.map((key) => (
          <div key={key} className="update-card-row">
            <dt>{t(`updates.labels.${key}`)}</dt>
            <dd>{t(`${base}.${key}`)}</dd>
          </div>
        ))}
        <div className="update-card-row update-card-row-legal">
          <dt>{t("updates.labels.legalReference")}</dt>
          <dd>{t(`${base}.legalReference`)}</dd>
        </div>
      </dl>

      <footer className="update-card-foot">
        <div className="update-card-links">
          <a href={update.sourceUrl} target="_blank" rel="noopener noreferrer" className="update-card-source">
            {t("updates.officialSource")}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only">({t("updates.newTab")})</span>
          </a>
          {update.products.map((href) => {
            const labelKey = PRODUCT_LABEL_KEY[href];
            if (!labelKey) return null;
            return (
              <Link key={href} href={href} className="update-card-product">
                <span className="sr-only">{t("updates.productsLabel")}: </span>
                {t(`updates.products.${labelKey}`)}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
        <p className="update-card-verified">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {t("updates.verified", { date: formatRadarDate(RADAR_VERIFIED_ON, locale, "numeric") })}
        </p>
      </footer>
    </article>
  );
}
