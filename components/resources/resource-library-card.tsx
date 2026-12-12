"use client";

import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import type { ResourceDefinition } from "@/lib/resources-config";

const INSIDE_KEYS = ["item1", "item2"] as const;

export function ResourceLibraryCard({ resource }: { resource: ResourceDefinition }) {
  const t = useTranslations("resourcesPage");
  const { key, format, regulation, icon: Icon } = resource;
  const titleId = `library-${key}-title`;

  return (
    <article className="library-card card-premium" aria-labelledby={titleId}>
      <div className="library-card-head">
        <span className="library-card-icon" aria-hidden="true">
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <div className="min-w-0">
          <p className="library-card-format">{t(`library.formats.${format}`)}</p>
          <span className="radar-reg-tag mt-1" data-regulation={regulation}>
            <span className="radar-reg-dot" aria-hidden="true" />
            {t(`regulations.${regulation}`)}
          </span>
        </div>
      </div>
      <h3 id={titleId} className="library-card-title">
        {t(`library.items.${key}.title`)}
      </h3>
      <p className="library-card-desc">{t(`library.items.${key}.description`)}</p>
      <div className="library-card-inside">
        <p className="library-card-inside-label">{t("library.insideLabel")}</p>
        <ul>
          {INSIDE_KEYS.map((item) => (
            <li key={item}>{t(`library.items.${key}.inside.${item}`)}</li>
          ))}
        </ul>
      </div>
      <Link href="/demo" className="library-card-cta">
        {t("library.requestCta")}
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </article>
  );
}
