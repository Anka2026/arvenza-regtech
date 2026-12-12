"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

export interface OrbitWaveMotifProps {
  variant?: "hero" | "stage" | "section" | "dark" | "cta" | "footer" | "muted" | "legal";
  orbitAlign?: "left" | "right" | "center";
  className?: string;
  showWaves?: boolean;
  showOrbit?: boolean;
  showDots?: boolean;
  showMesh?: boolean;
  showNodes?: boolean;
  intensity?: "normal" | "subtle";
}

const opacityMap = {
  hero: { orbit: 0.8, inner: 0.55, wave: 0.42, dot: 0.35, mesh: 0.55, node: 0.5 },
  stage: { orbit: 0.15, inner: 0.14, wave: 0, dot: 0, mesh: 0, node: 0 },
  section: { orbit: 0.7, inner: 0.48, wave: 0.35, dot: 0.3, mesh: 0.45, node: 0.38 },
  muted: { orbit: 0.7, inner: 0.48, wave: 0.3, dot: 0.26, mesh: 0.38, node: 0.32 },
  dark: { orbit: 0.75, inner: 0.5, wave: 0.38, dot: 0.32, mesh: 0.5, node: 0.42 },
  cta: { orbit: 0.75, inner: 0.5, wave: 0.32, dot: 0.28, mesh: 0.42, node: 0.36 },
  footer: { orbit: 0.75, inner: 0.5, wave: 0.28, dot: 0.24, mesh: 0.35, node: 0.3 },
  legal: { orbit: 0.55, inner: 0.38, wave: 0.22, dot: 0.2, mesh: 0.3, node: 0.25 },
};

type OrbitPalette = { stops: [string, string, string]; nodes: [string, string, string]; satellite: string };

const LIGHT_PALETTE: OrbitPalette = {
  stops: ["#7C3AED", "#2563EB", "#06B6D4"],
  nodes: ["#7C3AED", "#2563EB", "#06B6D4"],
  satellite: "#6366F1",
};

/** Dark product stage: the same rings in cyan/white, kept very faint against navy. */
const STAGE_PALETTE: OrbitPalette = {
  stops: ["#FFFFFF", "#A5F3FC", "#22D3EE"],
  nodes: ["#67E8F9", "#FFFFFF", "#22D3EE"],
  satellite: "#A5F3FC",
};

/**
 * Layered orbit rings: each ring spins on its own layer at a different speed and direction,
 * so the system reads as slowly turning. Positioning, pointer parallax and rotation live on
 * separate elements because a CSS animation replaces the element's whole `transform`.
 */
function OrbitSystem({
  gradId,
  positionClassName,
  orbitOpacity,
  innerOpacity,
  depth,
  palette,
}: {
  gradId: string;
  positionClassName: string;
  orbitOpacity: number;
  innerOpacity: number;
  depth: "near" | "far";
  palette: OrbitPalette;
}) {
  return (
    <div className={cn("decorative-motif-orbit", positionClassName)}>
      <div className={cn("orbit-parallax h-full w-full", depth === "far" && "orbit-parallax-far")}>
        <div className="orbit-layer orbit-spin-outer">
          <svg viewBox="0 0 400 400" className="h-full w-full" fill="none" aria-hidden="true">
            <circle
              cx="200"
              cy="200"
              r="188"
              stroke={`url(#${gradId})`}
              strokeWidth="1.5"
              strokeDasharray="4 12"
              opacity={orbitOpacity}
            />
            <circle cx="200" cy="12" r="4" fill={palette.nodes[0]} opacity={orbitOpacity} />
            <circle cx="200" cy="12" r="9" fill={palette.nodes[0]} opacity={orbitOpacity * 0.16} />
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                <stop stopColor={palette.stops[0]} />
                <stop offset="0.58" stopColor={palette.stops[1]} />
                <stop offset="1" stopColor={palette.stops[2]} />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="orbit-layer orbit-spin-middle">
          <svg viewBox="0 0 400 400" className="h-full w-full" fill="none" aria-hidden="true">
            <circle
              cx="200"
              cy="200"
              r="148"
              stroke={`url(#${gradId})`}
              strokeWidth="1"
              strokeDasharray="2 16"
              opacity={innerOpacity}
            />
            <circle cx="52" cy="200" r="3" fill={palette.nodes[1]} opacity={innerOpacity * 1.2} />
          </svg>
        </div>
        <div className="orbit-layer orbit-spin-inner max-md:hidden">
          <svg viewBox="0 0 400 400" className="h-full w-full" fill="none" aria-hidden="true">
            <circle
              cx="200"
              cy="200"
              r="108"
              stroke={`url(#${gradId})`}
              strokeWidth="0.75"
              strokeDasharray="1 14"
              opacity={innerOpacity * 0.6}
            />
            <circle cx="276" cy="276" r="2.5" fill={palette.nodes[2]} opacity={innerOpacity * 1.1} />
          </svg>
        </div>
      </div>
    </div>
  );
}

/** Decorative orbit + wave — never participates in document flow */
export function OrbitWaveMotif({
  variant = "section",
  orbitAlign = "right",
  className,
  showWaves = true,
  showOrbit = true,
  showDots,
  showMesh = true,
  showNodes = true,
  intensity = "normal",
}: OrbitWaveMotifProps) {
  const gradId = useId();
  const op = opacityMap[variant];
  const isStage = variant === "stage";
  const heroLayout = variant === "hero" || isStage;
  const palette = isStage ? STAGE_PALETTE : LIGHT_PALETTE;
  const subtle = intensity === "subtle" || variant === "legal";
  const resolvedShowDots = !isStage && (showDots ?? (variant === "hero" || variant === "section"));
  const resolvedShowMesh = showMesh && !isStage;
  const resolvedShowNodes = showNodes && !isStage;
  const resolvedShowWaves = showWaves && !isStage;
  const scale = subtle ? 0.72 : 1;

  const orbitPosition =
    heroLayout
      ? "left-[72%] top-[50%] h-[min(640px,112%)] w-[min(640px,112%)] -translate-x-1/2 -translate-y-1/2 max-lg:left-1/2 max-lg:top-[68%] max-md:h-[320px] max-md:w-[320px]"
      : variant === "dark"
        ? "left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2"
        : variant === "cta"
          ? "right-[8%] top-[12%] h-[220px] w-[220px]"
          : variant === "footer"
            ? "left-0 top-0 h-[180px] w-[180px] -translate-y-1/4"
            : variant === "legal"
              ? "right-[6%] top-[18%] h-[180px] w-[180px] max-md:hidden"
              : orbitAlign === "left"
                ? "left-0 top-1/2 h-[260px] w-[260px] -translate-x-1/4 -translate-y-1/2 max-md:h-[200px] max-md:w-[200px]"
                : orbitAlign === "center"
                  ? "left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2"
                  : "right-0 top-1/2 h-[260px] w-[260px] translate-x-1/4 -translate-y-1/2 max-md:h-[200px] max-md:w-[200px]";

  return (
    <div className={cn("decorative-motif", className)} aria-hidden="true">
      {resolvedShowMesh && (
        <div
          className="decorative-motif-orbit inset-0 bg-grid-dots max-md:opacity-60"
          style={{ opacity: op.mesh * scale }}
        />
      )}

      {resolvedShowMesh && (
        <div
          className="decorative-motif-orbit inset-0 max-md:opacity-50"
          style={{
            opacity: op.mesh * 0.65 * scale,
            background:
              "radial-gradient(ellipse 55% 45% at 82% 18%, rgba(124, 58, 237, 0.12), transparent 60%), radial-gradient(ellipse 48% 40% at 12% 72%, rgba(37, 99, 235, 0.09), transparent 58%), radial-gradient(ellipse 35% 30% at 68% 88%, rgba(6, 182, 212, 0.07), transparent 55%)",
          }}
        />
      )}

      {showOrbit && (
        <OrbitSystem
          gradId={gradId}
          positionClassName={orbitPosition}
          orbitOpacity={op.orbit * scale}
          innerOpacity={op.inner * scale}
          depth="near"
          palette={palette}
        />
      )}

      {showOrbit && heroLayout && (
        <div
          className="decorative-motif-orbit left-[36%] top-[4%] h-[170px] w-[170px] max-lg:hidden"
          style={{ opacity: isStage ? 0.16 : op.orbit * 0.55 * scale }}
        >
          <div className="orbit-parallax orbit-parallax-far h-full w-full">
            <div className="orbit-layer orbit-spin-satellite">
              <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
                <circle cx="60" cy="60" r="54" stroke={palette.satellite} strokeWidth="0.8" strokeDasharray="2 9" opacity="0.7" />
                <circle cx="60" cy="6" r="2" fill={palette.satellite} opacity="0.8" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {showOrbit && orbitAlign === "right" && variant !== "legal" && !heroLayout && (
        <div
          className="decorative-motif-orbit right-[18%] top-[28%] h-[120px] w-[120px] max-md:hidden"
          style={{ opacity: op.orbit * 0.45 * scale }}
        >
          <div className="orbit-layer orbit-spin-satellite">
            <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
              <circle
                cx="60"
                cy="60"
                r="52"
                stroke="#7C3AED"
                strokeWidth="1"
                strokeDasharray="3 10"
                opacity="0.6"
              />
            </svg>
          </div>
        </div>
      )}

      {resolvedShowNodes && (
        <>
          <span
            className="decorative-motif-orbit left-[10%] top-[22%] h-1 w-1 rounded-full bg-[#7c3aed] float-dot motion-reduce:animate-none max-md:hidden"
            style={{ opacity: op.node * scale }}
          />
          <span
            className="decorative-motif-orbit right-[14%] top-[32%] h-1 w-1 rounded-full bg-[#6366f1] float-dot motion-reduce:animate-none"
            style={{ opacity: op.node * 0.85 * scale, animationDelay: "1.4s" }}
          />
          <span
            className="decorative-motif-orbit left-[22%] bottom-[28%] h-0.5 w-0.5 rounded-full bg-[#06b6d4] float-dot motion-reduce:animate-none max-md:hidden"
            style={{ opacity: op.node * 0.7 * scale, animationDelay: "2.2s" }}
          />
        </>
      )}

      {resolvedShowNodes && variant === "hero" && (
        <svg
          className="decorative-motif-orbit inset-0 h-full w-full max-md:hidden"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{ opacity: op.node * 0.35 * scale }}
          aria-hidden="true"
        >
          <line x1="12" y1="24" x2="28" y2="38" stroke="#7C3AED" strokeWidth="0.15" strokeDasharray="0.6 1.8" vectorEffect="non-scaling-stroke" />
          <line x1="72" y1="18" x2="88" y2="32" stroke="#2563EB" strokeWidth="0.15" strokeDasharray="0.6 1.8" vectorEffect="non-scaling-stroke" />
          <line x1="58" y1="72" x2="78" y2="58" stroke="#06B6D4" strokeWidth="0.15" strokeDasharray="0.6 1.8" vectorEffect="non-scaling-stroke" />
        </svg>
      )}

      {resolvedShowWaves && (
        <div
          className={cn(
            "decorative-motif-orbit inset-x-0 bottom-0 bg-wave-lines wave-drift motion-reduce:animate-none",
            variant === "hero" && "h-[36%]",
            (variant === "section" || variant === "muted" || variant === "legal") && "h-[26%]",
            variant === "dark" && "h-[30%]",
            variant === "cta" && "h-[38%]",
            variant === "footer" && "h-[42%]"
          )}
          style={{ opacity: op.wave * scale }}
        />
      )}

      {resolvedShowDots && (
        <>
          <span
            className="decorative-motif-orbit left-[8%] top-[18%] h-0.5 w-0.5 rounded-full bg-[#7c3aed] float-dot motion-reduce:animate-none max-md:hidden"
            style={{ opacity: op.dot * 0.55 * scale }}
          />
          <span
            className="decorative-motif-orbit right-[10%] top-[24%] h-0.5 w-0.5 rounded-full bg-[#6366f1] float-dot motion-reduce:animate-none"
            style={{ opacity: op.dot * 0.45 * scale, animationDelay: "1.4s" }}
          />
          <span
            className="decorative-motif-orbit left-[18%] bottom-[22%] h-0.5 w-0.5 rounded-full bg-[#06b6d4] float-dot motion-reduce:animate-none max-md:hidden"
            style={{ opacity: op.dot * 0.4 * scale, animationDelay: "2.8s" }}
          />
        </>
      )}
    </div>
  );
}

/** Bottom edge wave accent between homepage sections */
export function SectionWaveEdge({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "decorative-motif-orbit inset-x-0 bottom-0 z-[1] h-6 bg-wave-lines wave-drift opacity-30 motion-reduce:animate-none",
        className
      )}
      aria-hidden="true"
    />
  );
}
