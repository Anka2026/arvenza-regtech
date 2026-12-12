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
/** Hero sections: the orbit motif drifts with the cursor anywhere inside the hero. */
const PARALLAX_SCOPE_SELECTOR = "[data-parallax-scope]";

function setPointerVars(el: HTMLElement, event: PointerEvent, prefix: "p" | "scope-p") {
  const rect = el.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
  const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  el.style.setProperty(`--${prefix}x`, x.toFixed(3));
  el.style.setProperty(`--${prefix}y`, y.toFixed(3));
}

function resetPointerVars(el: HTMLElement, prefix: "p" | "scope-p") {
  el.style.setProperty(`--${prefix}x`, "0");
  el.style.setProperty(`--${prefix}y`, "0");
}

/** Feeds cursor position into CSS vars for card spotlights and hero parallax. */
export function PointerEffects() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let lastEvent: PointerEvent | null = null;
    let parallaxEl: HTMLElement | null = null;
    let scopeEl: HTMLElement | null = null;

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
      if (parallaxEl && parallaxEl !== stage) resetPointerVars(parallaxEl, "p");
      parallaxEl = stage;
      if (stage) setPointerVars(stage, event, "p");

      const scope = event.target.closest<HTMLElement>(PARALLAX_SCOPE_SELECTOR);
      if (scopeEl && scopeEl !== scope) resetPointerVars(scopeEl, "scope-p");
      scopeEl = scope;
      if (scope) setPointerVars(scope, event, "scope-p");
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
