import type { PlatformModuleStatus } from "@/lib/platform-modules";
import type { ComponentProps } from "react";
import type { StatusPill } from "@/components/pages/shared/status-pill";
import type { NavStatusKey } from "@/components/layout/nav/nav-status-badge";

type StatusPillVariant = ComponentProps<typeof StatusPill>["variant"];

export type ModuleDisplayStatus =
  | PlatformModuleStatus
  | "pilot"
  | "comingSoon";

export function normalizeModuleStatus(status: ModuleDisplayStatus): PlatformModuleStatus {
  if (status === "pilot") return "earlyAccess";
  if (status === "comingSoon") return "roadmap";
  return status;
}

export function moduleStatusNavKey(status: ModuleDisplayStatus): string {
  return normalizeModuleStatus(status);
}

export function moduleStatusPillVariant(status: ModuleDisplayStatus): StatusPillVariant {
  switch (normalizeModuleStatus(status)) {
    case "ready":
      return "ready";
    case "availableOnRequest":
      return "available";
    case "earlyAccess":
      return "pilot";
    case "roadmap":
      return "roadmap";
  }
}

export function moduleStatusNavBadge(status: ModuleDisplayStatus): NavStatusKey {
  switch (normalizeModuleStatus(status)) {
    case "ready":
      return "ready";
    case "availableOnRequest":
      return "available";
    case "earlyAccess":
      return "pilot";
    case "roadmap":
      return "comingSoon";
  }
}

/** Legacy solution-card status names used by solutions styling */
export type SolutionCardStatus = "ready" | "pilot" | "comingSoon" | "availableOnRequest";

export function moduleStatusSolutionCard(status: ModuleDisplayStatus): SolutionCardStatus {
  switch (normalizeModuleStatus(status)) {
    case "ready":
      return "ready";
    case "availableOnRequest":
      return "availableOnRequest";
    case "earlyAccess":
      return "pilot";
    case "roadmap":
      return "comingSoon";
  }
}

export function isRoadmapModule(status: ModuleDisplayStatus): boolean {
  return normalizeModuleStatus(status) === "roadmap";
}

export function isEarlyAccessModule(status: ModuleDisplayStatus): boolean {
  return normalizeModuleStatus(status) === "earlyAccess";
}

export function isAvailableOnRequestModule(status: ModuleDisplayStatus): boolean {
  return normalizeModuleStatus(status) === "availableOnRequest";
}
