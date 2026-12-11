"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const REGULATION_KEYS = ["item1", "item2", "item3", "item4", "item5", "item6"] as const;

interface RegulationStripProps {
  dark?: boolean;
  className?: string;
}

export function RegulationStrip({ dark = false, className }: RegulationStripProps) {
  const t = useTranslations("softwareShared.regulations");
  const keys = REGULATION_KEYS.filter((key) => t.has(`items.${key}.code`));

  return (
    <div className={cn("min-w-0", className)}>
      <p
        className={cn(
          "text-[11px] font-semibold uppercase tracking-[0.14em]",
          dark ? "text-[#94A3B8]" : "text-[#64748b]"
        )}
      >
        {t("label")}
      </p>
      <ul className={cn("regulation-strip mt-2.5 list-none", dark && "regulation-strip-dark")}>
        {keys.map((key) => (
          <li key={key} className="regulation-strip-item">
            <strong>{t(`items.${key}.code`)}</strong>
            <span>{t(`items.${key}.name`)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
