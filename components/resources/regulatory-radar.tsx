"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import {
  RADAR_FILTERS,
  RADAR_MILESTONES,
  formatRadarDate,
  isoToUtc,
  radarAxisPosition,
  type RadarFilter,
  type RadarMilestone,
} from "@/lib/regulatory-radar";
import { useRadarToday } from "@/components/resources/use-radar-today";
import { cn } from "@/lib/utils";

type MilestoneState = "past" | "next" | "upcoming";

const AXIS_TICKS = [
  { label: "2026", position: 0 },
  { label: "2027", position: 40 },
  { label: "band", position: 80 },
] as const;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function RegulatoryRadar() {
  const t = useTranslations("resourcesPage");
  const locale = useLocale();
  const today = useRadarToday();
  const [filter, setFilter] = useState<RadarFilter>("all");
  const railRef = useRef<HTMLOListElement>(null);
  const [scrollEdges, setScrollEdges] = useState({ start: true, end: false });

  const visible = useMemo(
    () => (filter === "all" ? RADAR_MILESTONES : RADAR_MILESTONES.filter((m) => m.regulation === filter)),
    [filter]
  );

  const nextId = useMemo(
    () => visible.find((m) => isoToUtc(m.date) >= today)?.id ?? null,
    [visible, today]
  );

  const stateOf = useCallback(
    (m: RadarMilestone): MilestoneState =>
      isoToUtc(m.date) < today ? "past" : m.id === nextId ? "next" : "upcoming",
    [today, nextId]
  );

  const todayIndex = useMemo(() => {
    const index = visible.findIndex((m) => isoToUtc(m.date) >= today);
    return index === -1 ? visible.length : index;
  }, [visible, today]);

  const updateEdges = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setScrollEdges({ start: rail.scrollLeft <= 4, end: rail.scrollLeft >= max - 4 });
  }, []);

  // Horizontal rail only: bring the today marker into view with one completed milestone before it
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    if (rail.scrollWidth <= rail.clientWidth) {
      updateEdges();
      return;
    }
    const marker = rail.querySelector<HTMLElement>("[data-radar-anchor]");
    const previous = marker?.previousElementSibling as HTMLElement | null;
    const target = previous ?? marker;
    rail.scrollTo({ left: target ? Math.max(0, target.offsetLeft - 8) : 0, behavior: "auto" });
    updateEdges();
  }, [filter, todayIndex, updateEdges]);

  useEffect(() => {
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const scrollByPage = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction * rail.clientWidth * 0.8,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const todayPosition = radarAxisPosition(today);
  const todayLabel = formatRadarDate(new Date(today).toISOString().slice(0, 10), locale, "short");

  const todayMarker = (
    <li key="today" className="radar-today" data-radar-anchor>
      <span className="radar-today-pulse" aria-hidden="true" />
      <span className="radar-today-label">
        {t("radar.today")}
        <span className="radar-today-date">{todayLabel}</span>
      </span>
    </li>
  );

  return (
    <div className="radar-shell">
      <div className="radar-toolbar">
        <div className="radar-filters" role="group" aria-label={t("radar.filtersAriaLabel")}>
          {RADAR_FILTERS.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(key)}
                className={cn("radar-filter", active && "radar-filter-active")}
                data-regulation={key}
              >
                {key !== "all" ? <span className="radar-filter-dot" aria-hidden="true" /> : null}
                {key === "all" ? t("radar.all") : t(`regulations.${key}`)}
              </button>
            );
          })}
        </div>
        <p className="radar-count" aria-live="polite">
          {t("radar.count", { count: visible.length })}
        </p>
      </div>

      <div className="radar-axis" role="img" aria-label={t("radar.axisLabel")}>
        <div className="radar-axis-track">
          <div className="radar-axis-progress" style={{ width: `${todayPosition}%` }} />
          <div className="radar-axis-band" />
          {RADAR_MILESTONES.map((m) => (
            <span
              key={m.id}
              className={cn(
                "radar-axis-dot",
                isoToUtc(m.date) < today && "radar-axis-dot-past",
                filter !== "all" && m.regulation !== filter && "radar-axis-dot-muted"
              )}
              data-regulation={m.regulation}
              style={{ left: `${radarAxisPosition(isoToUtc(m.date))}%` }}
            />
          ))}
          <span className="radar-axis-today" style={{ left: `${todayPosition}%` }}>
            <span className="radar-axis-today-label">{t("radar.today")}</span>
          </span>
        </div>
        <div className="radar-axis-ticks">
          {AXIS_TICKS.map((tick) => (
            <span key={tick.label} style={{ left: `${tick.position}%` }}>
              {tick.label === "band" ? t("radar.band") : tick.label}
            </span>
          ))}
        </div>
      </div>

      <div
        className="radar-rail-wrap"
        data-at-start={scrollEdges.start || undefined}
        data-at-end={scrollEdges.end || undefined}
      >
        <button
          type="button"
          className="radar-nav radar-nav-prev"
          onClick={() => scrollByPage(-1)}
          disabled={scrollEdges.start}
          aria-label={t("radar.prev")}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <ol
          key={filter}
          ref={railRef}
          className="radar-rail"
          aria-label={t("radar.listLabel")}
          onScroll={updateEdges}
          tabIndex={0}
        >
          {visible.map((m, i) => {
            const state = stateOf(m);
            const year = m.date.slice(0, 4);
            const showYear = i === 0 || visible[i - 1].date.slice(0, 4) !== year;
            const item = (
              <li
                key={m.id}
                className="radar-item"
                data-state={state}
                data-regulation={m.regulation}
                style={{ "--radar-i": Math.min(i, 12) } as CSSProperties}
              >
                <div className="radar-item-node" aria-hidden="true">
                  <span className="radar-item-dot" />
                  {showYear ? <span className="radar-item-year">{year}</span> : null}
                </div>
                <article className="radar-card" aria-labelledby={`radar-${m.id}-title`}>
                  <div className="radar-card-meta">
                    <span className="radar-reg-tag">
                      <span className="radar-reg-dot" aria-hidden="true" />
                      {t(`regulations.${m.regulation}`)}
                    </span>
                    <span className="radar-state">{t(`radar.states.${state}`)}</span>
                  </div>
                  <p className="radar-date">
                    <time dateTime={m.date}>{formatRadarDate(m.date, locale)}</time>
                  </p>
                  <h3 id={`radar-${m.id}-title`} className="radar-card-title">
                    {t(`radar.milestones.${m.id}.title`)}
                  </h3>
                  <p className="radar-card-body">{t(`radar.milestones.${m.id}.body`)}</p>
                  <div className="radar-card-foot">
                    {m.certainty !== "fixed" ? (
                      <span className="radar-certainty">{t(`radar.certainty.${m.certainty}`)}</span>
                    ) : (
                      <span />
                    )}
                    <a
                      href={m.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="radar-source"
                    >
                      {t("radar.source")}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      <span className="sr-only">({t("updates.newTab")})</span>
                    </a>
                  </div>
                </article>
              </li>
            );
            return i === todayIndex ? [todayMarker, item] : item;
          })}
          {todayIndex === visible.length ? todayMarker : null}
        </ol>

        <button
          type="button"
          className="radar-nav radar-nav-next"
          onClick={() => scrollByPage(1)}
          disabled={scrollEdges.end}
          aria-label={t("radar.next")}
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
