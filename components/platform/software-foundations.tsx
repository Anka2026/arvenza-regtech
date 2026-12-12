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
import { SectionHeading } from "@/components/home/section-heading";
import { FadeIn } from "@/components/ui/fade-in";
import { cn } from "@/lib/utils";

const FOUNDATION_ITEMS: { key: string; icon: LucideIcon }[] = [
  { key: "item1", icon: OctagonX },
  { key: "item2", icon: History },
  { key: "item3", icon: ShieldCheck },
  { key: "item4", icon: FileSpreadsheet },
  { key: "item5", icon: FileText },
  { key: "item6", icon: Languages },
];

interface SoftwareFoundationsProps {
  id?: string;
  className?: string;
}

export function SoftwareFoundations({ id = "software-foundations", className }: SoftwareFoundationsProps) {
  const t = useTranslations("softwareShared.foundations");
  const items = FOUNDATION_ITEMS.filter(({ key }) => t.has(`items.${key}.title`));

  return (
    <div id={id} className={cn("scroll-mt-28", className)}>
      <FadeIn>
        <SectionHeading
          id={`${id}-heading`}
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
          className="mb-5 lg:mb-6"
        />
      </FadeIn>
      <ul className="grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ key, icon: Icon }, i) => (
          <li key={key}>
            <FadeIn delay={i * 0.07} className="h-full">
              <article className="card-glass flex h-full gap-3 p-4 lg:p-5">
                <span className="icon-accent-wrap shrink-0" aria-hidden="true">
                  <Icon className="h-[18px] w-[18px] text-[#7c3aed]" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold leading-snug text-[#071225] lg:text-[15px]">
                    {t(`items.${key}.title`)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748b] lg:text-sm">
                    {t(`items.${key}.description`)}
                  </p>
                </div>
              </article>
            </FadeIn>
          </li>
        ))}
      </ul>
    </div>
  );
}
