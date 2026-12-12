"use client";

import { Link } from "@/i18n/routing";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { cn } from "@/lib/utils";

interface PageCtaBandProps {
  title: string;
  description?: string;
  primaryLabel: string;
  primaryHref: "/demo" | "/platform/cbam" | "/solutions" | "/resources";
  secondaryLabel?: string;
  secondaryHref?: "/demo" | "/platform/cbam" | "/solutions" | "/resources" | "/resources/cbam-cn-scope-checker";
  className?: string;
}

export function PageCtaBand({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  className,
}: PageCtaBandProps) {
  return (
    <FadeIn>
      <div
        className={cn(
          "premium-cta-band relative min-w-0 overflow-hidden rounded-2xl px-5 py-8 sm:rounded-[1.75rem] sm:px-8 sm:py-10 lg:px-12 lg:py-12",
          className
        )}
      >
        <div className="relative z-10 mx-auto max-w-4xl text-center text-white">
          <h2 className="text-balance text-[clamp(1.25rem,4vw+0.35rem,2rem)] font-bold tracking-[-0.03em] text-white">
            {title}
          </h2>
          {description && (
            <p className="cta-band-lead mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-white sm:text-[15px] lg:whitespace-nowrap">
              {description}
            </p>
          )}
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={primaryHref}
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "w-full border-0 bg-white text-[#071225] shadow-card hover:bg-white/95 sm:w-auto"
              )}
            >
              {primaryLabel}
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className={cn(
                  buttonVariants({ variant: "inverse", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
