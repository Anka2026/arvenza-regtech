"use client";

import { useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowDown } from "lucide-react";
import {
  RADAR_MILESTONES,
  daysBetween,
  formatRadarDate,
  isoToUtc,
} from "@/lib/regulatory-radar";
import { useRadarToday } from "@/components/resources/use-radar-today";

export function RadarNextDeadlines() {
  const t = useTranslations("resourcesPage");
  const locale = useLocale();
  const today = useRadarToday();

  const upcoming = useMemo(
    () => RADAR_MILESTONES.filter((m) => isoToUtc(m.date) >= today).slice(0, 3),
    [today]
  );

  if (!upcoming.length) return null;

  return (
    <aside className="radar-next-panel" aria-labelledby="radar-next-title">
      <p id="radar-next-title" className="radar-next-kicker">
        {t("nextDeadlines.title")}
      </p>
      <ol className="radar-next-list">
        {upcoming.map((m) => {
          const days = daysBetween(today, isoToUtc(m.date));
          return (
            <li key={m.id} className="radar-next-item" data-regulation={m.regulation}>
              <div className="radar-next-date">
                <time dateTime={m.date}>{formatRadarDate(m.date, locale, "short")}</time>
                <span className="radar-next-days">
                  {days === 0 ? t("nextDeadlines.today") : t("nextDeadlines.inDays", { count: days })}
                </span>
              </div>
              <div className="min-w-0">
                <span className="radar-reg-tag">
                  <span className="radar-reg-dot" aria-hidden="true" />
                  {t(`regulations.${m.regulation}`)}
                </span>
                <p className="radar-next-title">{t(`radar.milestones.${m.id}.title`)}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <a href="#radar" className="radar-next-cta">
        {t("nextDeadlines.cta")}
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </aside>
  );
}
