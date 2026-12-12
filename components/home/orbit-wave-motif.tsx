"use client";

export interface OrbitWaveMotifProps {
  variant?: "hero" | "section" | "dark" | "cta" | "footer" | "muted" | "legal";
  orbitAlign?: "left" | "right" | "center";
  className?: string;
  showWaves?: boolean;
  showOrbit?: boolean;
  showDots?: boolean;
  showMesh?: boolean;
  showNodes?: boolean;
  intensity?: "normal" | "subtle";
}

/**
 * Orbit rings, dashed circles, dotted grids and wave lines are retired from the visual system.
 * Kept as a no-op so existing section markup stays valid.
 */
export function OrbitWaveMotif(props: OrbitWaveMotifProps): null {
  void props;
  return null;
}

export function SectionWaveEdge(props: { className?: string }): null {
  void props;
  return null;
}
