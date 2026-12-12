"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@/i18n/routing";
import { FadeIn } from "@/components/ui/fade-in";
import { SafeImage } from "@/components/ui/safe-image";
import {
  PLATFORM_MODULE_ROUTES,
  resolveModuleScreenshotPath,
  type PlatformModuleKey,
} from "@/lib/platform-modules";
import { screenshotSrcSet } from "@/lib/assets";
import { cn } from "@/lib/utils";

const EU_KEYS = ["eudr", "dpp", "ppwr"] as const satisfies readonly PlatformModuleKey[];
const TR_KEYS = ["agriClimate", "lumen", "waterEfficiency"] as const satisfies readonly PlatformModuleKey[];
const POINT_KEYS = ["item1", "item2", "item3"] as const;

function ModuleShot({ moduleKey, alt, sizes }: { moduleKey: PlatformModuleKey; alt: string; sizes: string }) {
  const locale = useLocale();
  const src = resolveModuleScreenshotPath(moduleKey, locale);
  if (!src) return null;
  return (
    <SafeImage
      src={src}
      srcSet={screenshotSrcSet(src)}
      sizes={sizes}
      alt={alt}
      fill
      objectFit="object-top"
      objectPosition="left top"
    />
  );
}

/** EUDR, DPP and PPWR as large cards with their own dashboards. */
export function EuRegulationCards({ layout = "rows" }: { layout?: "rows" | "grid" }) {
  const t = useTranslations("solutionsHub.regulations");
  const tNames = useTranslations("nav.platformMenu.modules");
  const tShort = useTranslations("home.platformRoadmap.items");
  const tFeatures = useTranslations("solutionsPage.solutions");
  const tModules = useTranslations("platformModules");

  if (layout === "grid") {
    return (
      <ul className="grid list-none gap-5 md:grid-cols-3">
        {EU_KEYS.map((key, i) => (
          <li key={key}>
            <FadeIn delay={i * 0.07} className="h-full">
              <Link href={PLATFORM_MODULE_ROUTES[key]} className="family-card group">
                <div className="family-shot">
                  <ModuleShot moduleKey={key} alt={tModules(`${key}.screenshotAlt`)} sizes="(min-width: 768px) 33vw, 92vw" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="reg-code">
                    <strong>{t(`cards.${key}.code`)}</strong>
                    <span>{t(`cards.${key}.ref`)}</span>
                  </p>
                  <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-[#071225]">{tNames(`${key}.title`)}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">{tShort(`${key}.description`)}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4338ca]">
                    {t("cta")}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="grid list-none gap-6">
      {EU_KEYS.map((key, i) => (
        <li key={key}>
          <FadeIn>
            <article className={cn("reg-card", i % 2 === 1 && "reg-card-flip")}>
              <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-12">
                <p className="reg-code">
                  <strong>{t(`cards.${key}.code`)}</strong>
                  <span>{t(`cards.${key}.ref`)}</span>
                </p>
                <h3 className="mt-4 text-[clamp(1.5rem,1.2vw+1rem,2rem)] font-semibold tracking-[-0.025em] text-[#071225]">
                  {tNames(`${key}.title`)}
                </h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-[#475569]">{tShort(`${key}.description`)}</p>
                <ul className="mt-6 space-y-2.5">
                  {POINT_KEYS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-[15px] text-[#334155]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0891b2]" strokeWidth={2.4} aria-hidden="true" />
                      {tFeatures(`${key}.features.${point}`)}
                    </li>
                  ))}
                </ul>
                <Link
                  href={PLATFORM_MODULE_ROUTES[key]}
                  className="group mt-8 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#4338ca] hover:text-[#312e81]"
                >
                  {t("cta")}
                  <span className="sr-only"> — {tNames(`${key}.title`)}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
                </Link>
              </div>
              <div className="reg-card-media">
                <div className="reg-card-media-inner">
                  <ModuleShot moduleKey={key} alt={tModules(`${key}.screenshotAlt`)} sizes="(min-width: 1024px) 60vw, 100vw" />
                </div>
              </div>
            </article>
          </FadeIn>
        </li>
      ))}
    </ul>
  );
}

/** Agri-Climate, Lumen and Aquatrack — a separate row, de-emphasised outside Türkiye. */
export function TurkiyeProgrammes({ headingLevel = "h3", id }: { headingLevel?: "h2" | "h3"; id?: string }) {
  const t = useTranslations("solutionsHub.turkiye");
  const tNames = useTranslations("nav.platformMenu.modules");
  const tShort = useTranslations("home.platformRoadmap.items");
  const tModules = useTranslations("platformModules");
  const locale = useLocale();
  const showShots = locale === "tr";
  const Heading = headingLevel;
  const CardHeading = headingLevel === "h2" ? "h3" : "h4";

  return (
    <div>
      <FadeIn>
        <p className="calm-kicker">{t("eyebrow")}</p>
        <Heading id={id} className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#071225] lg:text-2xl">
          {t("title")}
        </Heading>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[#475569]">{t("description")}</p>
      </FadeIn>
      <ul className="mt-6 grid list-none gap-4 md:grid-cols-3">
        {TR_KEYS.map((key, i) => (
          <li key={key}>
            <FadeIn delay={i * 0.06} className="h-full">
              <Link href={PLATFORM_MODULE_ROUTES[key]} className="tr-card group">
                {showShots ? (
                  <div className="family-shot">
                    <ModuleShot moduleKey={key} alt={tModules(`${key}.screenshotAlt`)} sizes="(min-width: 768px) 30vw, 92vw" />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-5">
                  <CardHeading className="text-base font-semibold text-[#071225]">{tNames(`${key}.title`)}</CardHeading>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#64748b]">{tShort(`${key}.description`)}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4338ca]">
                    {t("cta")}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          </li>
        ))}
      </ul>
    </div>
  );
}
