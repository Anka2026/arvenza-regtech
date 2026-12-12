"use client";

import type { CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowRight,
  BarChart3,
  Calculator,
  Droplets,
  Fingerprint,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  Package,
  Sprout,
  TreePine,
  Users,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { SafeImage } from "@/components/ui/safe-image";
import { CbamSignatureVisual } from "@/components/ui/cbam-signature-visual";
import { buttonVariants } from "@/components/ui/button";
import type { SolutionWorkflowKey } from "@/components/solutions/solution-workflow-rail";
import { PLATFORM_MODULES, resolveModuleScreenshotPath } from "@/lib/platform-modules";
import { SOLUTION_ACCENTS, SOLUTION_TO_PLATFORM_KEY } from "@/lib/solution-modules";
import { cn } from "@/lib/utils";

const FEATURE_KEYS = ["item1", "item2", "item3"] as const;

const SOLUTION_ICONS: Record<SolutionWorkflowKey, typeof Calculator> = {
  cbamWorkflows: Calculator,
  cbamAtlas: Globe2,
  cbamConsole: LayoutDashboard,
  ppwr: Package,
  agriClimate: Sprout,
  eudr: TreePine,
  dpp: Fingerprint,
  lumen: GraduationCap,
  supplierEvidence: Users,
  esgReporting: BarChart3,
  waterEfficiency: Droplets,
};

interface SolutionShowcaseCardProps {
  solutionKey: SolutionWorkflowKey;
  featured?: boolean;
}

export function SolutionShowcaseCard({ solutionKey, featured = false }: SolutionShowcaseCardProps) {
  const t = useTranslations("solutionsPage");
  const tModules = useTranslations("platformModules");
  const tShared = useTranslations("platformModules.shared");
  const locale = useLocale();

  const moduleKey = SOLUTION_TO_PLATFORM_KEY[solutionKey];
  const platformModule = PLATFORM_MODULES.find((m) => m.key === moduleKey)!;
  const accent = SOLUTION_ACCENTS[solutionKey];
  const Icon = SOLUTION_ICONS[solutionKey];
  const screenshot = resolveModuleScreenshotPath(moduleKey, locale);
  const tag = tModules.has(`${platformModule.i18nKey}.category`)
    ? tModules(`${platformModule.i18nKey}.category`)
    : tModules.has(`${platformModule.i18nKey}.regulation`)
      ? tModules(`${platformModule.i18nKey}.regulation`)
      : null;
  const screenshotAlt = tModules.has(`${platformModule.i18nKey}.screenshotAlt`)
    ? tModules(`${platformModule.i18nKey}.screenshotAlt`)
    : t(`solutions.${solutionKey}.title`);

  const style = {
    "--solution-accent": accent.solid,
    "--solution-from": accent.from,
    "--solution-to": accent.to,
  } as CSSProperties;

  return (
    <article className={cn("solution-showcase-card group", featured && "solution-showcase-card-featured")} style={style}>
      <Link
        href={platformModule.route}
        className={cn("solution-showcase-visual", moduleKey === "cbamCalc" && "solution-showcase-visual-signature")}
        tabIndex={-1}
        aria-hidden="true"
      >
        <span className="solution-showcase-glow" />
        {moduleKey === "cbamCalc" ? (
          <CbamSignatureVisual alt={screenshotAlt} priority={featured} className="w-full" />
        ) : screenshot ? (
          <span className="solution-showcase-frame">
            <SafeImage src={screenshot} alt={screenshotAlt} fill objectFit="object-top" priority={featured} />
          </span>
        ) : null}
      </Link>

      <div className="solution-showcase-body">
        <span className="solution-showcase-icon" aria-hidden="true">
          <Icon className={featured ? "h-6 w-6" : "h-5 w-5"} />
        </span>
        {tag ? <p className="solution-showcase-tag">{tag}</p> : null}
        <h3 className="solution-showcase-title">
          <Link href={platformModule.route} className="focus-visible:outline-none">
            {t(`solutions.${solutionKey}.title`)}
          </Link>
        </h3>
        <p className={cn("solution-showcase-text", !featured && "line-clamp-3")}>
          {t(`solutions.${solutionKey}.problem`)}
        </p>

        <ul className="solution-showcase-chips">
          {FEATURE_KEYS.filter((key) => t.has(`solutions.${solutionKey}.features.${key}`)).map((key) => (
            <li key={key}>{t(`solutions.${solutionKey}.features.${key}`)}</li>
          ))}
        </ul>

        {featured && t.has(`solutions.${solutionKey}.output`) ? (
          <div className="solution-showcase-output">
            <p className="solution-cluster-label">{t("fields.output")}</p>
            <p className="mt-1 text-sm font-medium leading-snug text-[#071225]">
              {t(`solutions.${solutionKey}.output`)}
            </p>
          </div>
        ) : null}

        <div className="solution-showcase-cta">
          <Link
            href={platformModule.route}
            className={cn(
              buttonVariants({ variant: "default", size: featured ? "lg" : "sm" }),
              "w-full justify-center sm:w-auto"
            )}
          >
            {tShared("exploreProduct")}
            <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <Link
            href="/demo"
            className={cn(
              buttonVariants({ variant: "accent-outline", size: featured ? "lg" : "sm" }),
              "w-full justify-center sm:w-auto"
            )}
          >
            {tShared("requestDemo")}
          </Link>
        </div>
      </div>
    </article>
  );
}
