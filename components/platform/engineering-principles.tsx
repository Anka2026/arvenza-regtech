"use client";

import { useTranslations } from "next-intl";
import {
  FileSpreadsheet,
  FileText,
  History,
  Languages,
  OctagonX,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { PageContainer } from "@/components/layout/page-container";
import { FadeIn } from "@/components/ui/fade-in";

const PRINCIPLES: { key: string; icon: LucideIcon }[] = [
  { key: "item1", icon: OctagonX },
  { key: "item2", icon: History },
  { key: "item3", icon: ShieldCheck },
  { key: "item4", icon: FileSpreadsheet },
  { key: "item5", icon: FileText },
  { key: "item6", icon: Languages },
];

/** Shared engineering principles on a dark band — "data is never silently corrected". */
export function EngineeringPrinciples({ id = "principles" }: { id?: string }) {
  const t = useTranslations("softwareShared.foundations");
  const items = PRINCIPLES.filter(({ key }) => t.has(`items.${key}.title`));

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="calm-section calm-section-dark">
      <PageContainer className="min-w-0">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-end lg:gap-16">
          <FadeIn>
            <p className="calm-kicker">{t("eyebrow")}</p>
            <h2 id={`${id}-heading`} className="calm-h2">
              {t("title")}
            </h2>
          </FadeIn>
          <FadeIn delay={0.06}>
            <p className="principle-quote">{t("quote")}</p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">{t("description")}</p>
          </FadeIn>
        </div>

        <ul className="mt-12 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ key, icon: Icon }, i) => (
            <li key={key}>
              <FadeIn delay={(i % 3) * 0.06} className="h-full">
                <article className="principle-card">
                  <span className="principle-icon" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold leading-snug text-white">{t(`items.${key}.title`)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{t(`items.${key}.description`)}</p>
                </article>
              </FadeIn>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
