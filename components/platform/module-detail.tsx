"use client";

import { useLocale, useTranslations } from "next-intl";
import { FadeIn } from "@/components/ui/fade-in";
import { ScreenCrop, type ScreenCropRegion } from "@/components/ui/screen-crop";
import { resolveModuleScreenshotPath, type PlatformModuleKey } from "@/lib/platform-modules";

type CropSet = { primary: ScreenCropRegion; side: ScreenCropRegion; table: ScreenCropRegion };

/** Regions of the shared dashboard template (sidebar · KPI band · chart + side card · table + donut). */
const TEMPLATE_CROPS: CropSet = {
  primary: { x: 0.18, y: 0.3, w: 0.53, h: 0.34 },
  side: { x: 0.71, y: 0.3, w: 0.275, h: 0.34 },
  table: { x: 0.18, y: 0.645, w: 0.53, h: 0.35 },
};

/** CBAM Atlas dashboard (1578×853): monitoring trend · program checklist · top suppliers by CBAM impact. */
const ATLAS_CROPS: CropSet = {
  primary: { x: 0.135, y: 0.3, w: 0.515, h: 0.36 },
  side: { x: 0.65, y: 0.3, w: 0.345, h: 0.36 },
  table: { x: 0.135, y: 0.68, w: 0.43, h: 0.32 },
};

const DETAIL_KEYS = ["item1", "item2", "item3"] as const;

function Caption({ i18nKey, itemKey }: { i18nKey: string; itemKey: string }) {
  const t = useTranslations(`platformModules.${i18nKey}.capabilities.items.${itemKey}`);
  return (
    <figcaption>
      <p className="text-base font-semibold leading-snug text-[#071225]">{t("title")}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-[#64748b]">{t("description")}</p>
    </figcaption>
  );
}

/** Three large crops of the product screen, captioned with the first three capabilities. */
export function ModuleDetailPanels({ moduleKey, i18nKey }: { moduleKey: PlatformModuleKey; i18nKey: string }) {
  const locale = useLocale();
  const t = useTranslations(`platformModules.${i18nKey}`);
  const src = resolveModuleScreenshotPath(moduleKey, locale);
  if (!src) return null;

  const crops = moduleKey === "cbamAtlas" ? ATLAS_CROPS : TEMPLATE_CROPS;
  const alt = t.has("screenshotAlt") ? t("screenshotAlt") : "";
  const [first, second, third] = DETAIL_KEYS;

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-7">
      <FadeIn className="lg:col-span-8">
        <figure className="detail-panel">
          <ScreenCrop src={src} crop={crops.primary} alt={alt} />
          <Caption i18nKey={i18nKey} itemKey={first} />
        </figure>
      </FadeIn>
      <FadeIn delay={0.06} className="lg:col-span-4">
        <figure className="detail-panel">
          <ScreenCrop src={src} crop={crops.side} alt="" />
          <Caption i18nKey={i18nKey} itemKey={second} />
        </figure>
      </FadeIn>
      <FadeIn className="lg:col-span-12">
        <figure className="detail-panel grid items-center gap-0 lg:grid-cols-12 lg:gap-7">
          <div className="lg:col-span-8">
            <ScreenCrop src={src} crop={crops.table} alt="" />
          </div>
          <div className="lg:col-span-4 [&>figcaption]:mt-4 lg:[&>figcaption]:mt-0">
            <Caption i18nKey={i18nKey} itemKey={third} />
          </div>
        </figure>
      </FadeIn>
    </div>
  );
}

const ROW_KEYS = ["item1", "item2", "item3", "item4", "item5"] as const;

/** "How it meets each article" — article / platform behaviour / deliverable, built from the module's own facts. */
export function ModuleComplianceTable({ i18nKey }: { i18nKey: string }) {
  const t = useTranslations(`platformModules.${i18nKey}.compliance`);
  const tShared = useTranslations("platformModules.shared.compliance");
  const rows = ROW_KEYS.filter((key) => t.has(`rows.${key}.article`));
  if (rows.length === 0) return null;

  const articleLabel = t.has("articleLabel") ? t("articleLabel") : tShared("article");
  const behaviourLabel = tShared("behaviour");
  const deliverableLabel = tShared("deliverable");

  return (
    <FadeIn>
      <div className="compliance-table-shell">
        <table className="compliance-table">
          <caption className="sr-only">{t("title")}</caption>
          <thead>
            <tr>
              <th scope="col">{articleLabel}</th>
              <th scope="col">{behaviourLabel}</th>
              <th scope="col">{deliverableLabel}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((key) => (
              <tr key={key}>
                <td data-label={articleLabel}>{t(`rows.${key}.article`)}</td>
                <td data-label={behaviourLabel}>{t(`rows.${key}.behaviour`)}</td>
                <td data-label={deliverableLabel}>{t(`rows.${key}.deliverable`)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FadeIn>
  );
}
