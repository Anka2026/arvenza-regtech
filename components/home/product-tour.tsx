"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { PageContainer } from "@/components/layout/page-container";
import { FadeIn } from "@/components/ui/fade-in";
import { SafeImage } from "@/components/ui/safe-image";
import { EvidencePackPanel, SupplierWorkflowPanel } from "@/components/platform/cbam/product-ui-compositions";
import { SCREENSHOTS, screenshotDimensions, screenshotSrcSet } from "@/lib/assets";
import { resolveModuleScreenshotPath } from "@/lib/platform-modules";
import { cn } from "@/lib/utils";

const STEP_KEYS = ["collect", "calculate", "evidence", "declare"] as const;
type StepKey = (typeof STEP_KEYS)[number];

function TourScreen({ src, alt }: { src: string; alt: string }) {
  const { width, height } = screenshotDimensions(src);
  return (
    <div className="screen-frame w-full">
      <SafeImage
        src={src}
        srcSet={screenshotSrcSet(src)}
        sizes="(min-width: 1024px) 50vw, 92vw"
        alt={alt}
        width={width}
        height={height}
        className="block h-auto w-full"
      />
    </div>
  );
}

function TourVisual({ step }: { step: StepKey }) {
  const t = useTranslations("home.tour");
  const locale = useLocale();

  if (step === "collect") {
    return (
      <div className="w-full max-w-[30rem]">
        <SupplierWorkflowPanel namespace="home.supplierPortal" variant="dark" />
      </div>
    );
  }
  if (step === "calculate") {
    const src = resolveModuleScreenshotPath("cbamCalc", locale) ?? SCREENSHOTS.cbamEngine;
    return <TourScreen src={src} alt={t("steps.calculate.alt")} />;
  }
  if (step === "evidence") {
    return (
      <div className="w-full max-w-[30rem]">
        <EvidencePackPanel namespace="home.evidence" variant="dark" />
      </div>
    );
  }
  const consoleSrc = resolveModuleScreenshotPath("cbamComplianceConsole", locale) ?? SCREENSHOTS.cbamConsole;
  return <TourScreen src={consoleSrc} alt={t("steps.declare.alt")} />;
}

/** Scroll-linked tour: steps on the left, the matching product screen held in a sticky stage on the right. */
export function ProductTour() {
  const t = useTranslations("home.tour");
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const nodes = stepRefs.current.filter((node): node is HTMLLIElement => node !== null);
    if (nodes.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="product-tour" aria-labelledby="tour-heading" className="calm-section calm-section-soft">
      <PageContainer className="min-w-0">
        <FadeIn>
          <p className="calm-kicker">{t("eyebrow")}</p>
          <h2 id="tour-heading" className="calm-h2">
            {t("title")}
          </h2>
          <p className="calm-lead">{t("description")}</p>
        </FadeIn>

        <div className="tour-grid mt-10 lg:mt-6">
          <ol className="list-none">
            {STEP_KEYS.map((key, index) => (
              <li
                key={key}
                ref={(node) => {
                  stepRefs.current[index] = node;
                }}
                data-index={index}
                className={cn("tour-step mb-10 lg:mb-0", index === active && "tour-step-active")}
              >
                <p className="tour-step-index">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="tour-step-title">{t(`steps.${key}.title`)}</h3>
                <p className="tour-step-body">{t(`steps.${key}.description`)}</p>
                <div className="tour-inline-visual">
                  <div className="tour-stage-canvas flex items-center justify-center p-5">
                    <TourVisual step={key} />
                  </div>
                </div>
              </li>
            ))}
            <li className="mt-2 pl-[1.625rem] lg:mt-0 lg:pb-10">
              <Link
                href="/platform/cbam"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#4338ca] hover:text-[#312e81]"
              >
                {t("cta")}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
            </li>
          </ol>

          <div className="tour-stage" aria-hidden="true">
            <div className="tour-stage-canvas">
              {STEP_KEYS.map((key, index) => (
                <div key={key} className={cn("tour-panel", index === active && "tour-panel-active")}>
                  <TourVisual step={key} />
                </div>
              ))}
              <div className="tour-progress">
                {STEP_KEYS.map((key, index) => (
                  <span key={key} data-active={index <= active} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
