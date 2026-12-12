"use client";

import { useEffect } from "react";

export const SPOTLIGHT_SELECTOR = [
  "[data-spotlight]",
  ".card-premium",
  ".card-glass",
  ".card-module",
  ".card-dark",
  ".home-lift-card",
  ".journey-step-compact",
  ".solution-showcase-card",
  ".corporate-section-card",
  ".demo-coverage-card",
  ".hero-signal-card",
  ".ax-card",
  ".nav-featured-card",
].join(",");

const PARALLAX_SELECTOR = "[data-parallax]";

/** Feeds cursor position into CSS vars for card spotlights and hero parallax. */
export function PointerEffects() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let lastEvent: PointerEvent | null = null;
    let parallaxEl: HTMLElement | null = null;

    const apply = () => {
      frame = 0;
      const event = lastEvent;
      if (!event || !(event.target instanceof Element)) return;

      const card = event.target.closest<HTMLElement>(SPOTLIGHT_SELECTOR);
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
      }

      const stage = event.target.closest<HTMLElement>(PARALLAX_SELECTOR);
      if (parallaxEl && parallaxEl !== stage) {
        parallaxEl.style.setProperty("--px", "0");
        parallaxEl.style.setProperty("--py", "0");
      }
      parallaxEl = stage;
      if (stage) {
        const rect = stage.getBoundingClientRect();
        const px = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const py = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        stage.style.setProperty("--px", px.toFixed(3));
        stage.style.setProperty("--py", py.toFixed(3));
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      lastEvent = event;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
