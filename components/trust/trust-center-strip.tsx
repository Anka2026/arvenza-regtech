"use client";

import { useTranslations } from "next-intl";
import { ArrowRight, Building2, Globe2, Server, ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/routing";
import { PageContainer } from "@/components/layout/page-container";
import { FadeIn } from "@/components/ui/fade-in";
import { cn } from "@/lib/utils";

const ITEMS = [
  { key: "edge", icon: Globe2 },
  { key: "hosting", icon: Server },
  { key: "privacy", icon: ShieldCheck },
  { key: "entity", icon: Building2 },
] as const;

/** Slim proof strip linking to the Trust Center — infrastructure, data protection and legal entity facts only. */
export function TrustCenterStrip({ className }: { className?: string }) {
  const t = useTranslations("trustCenter.strip");

  return (
    <section aria-label={t("ariaLabel")} className={cn("relative py-5 lg:py-6", className)}>
      <PageContainer className="section-content">
        <FadeIn>
          <div className="trust-strip">
            <ul className="trust-strip-list">
              {ITEMS.map(({ key, icon: Icon }) => (
                <li key={key} className="trust-strip-item">
                  <Icon className="h-4 w-4 shrink-0 text-[#4f46e5]" aria-hidden="true" />
                  {t(`items.${key}`)}
                </li>
              ))}
            </ul>
            <Link href="/trust" className="trust-strip-link group">
              {t("cta")}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </FadeIn>
      </PageContainer>
    </section>
  );
}
