import type { LucideIcon } from "lucide-react";
import { BookOpen, ClipboardCheck, Droplets, FileText, ListChecks, Scale } from "lucide-react";
import type { RegulationKey } from "@/lib/regulatory-radar";

export type ResourceFormatKey = "checklist" | "template" | "briefing" | "guide";

export type ResourceKey =
  | "cbamChecklist"
  | "scopeAssessmentChecklist"
  | "supplierTemplate"
  | "cbamRegulationBriefing"
  | "embeddedEmissionsGuide"
  | "waterEfficiencyChecklist";

export interface ResourceDefinition {
  /** i18n key under resourcesPage.library.items.* */
  key: ResourceKey;
  format: ResourceFormatKey;
  regulation: RegulationKey;
  icon: LucideIcon;
}

/** Every library item is shared by the team on request; nothing here is a download. */
export const RESOURCE_LIBRARY: readonly ResourceDefinition[] = [
  { key: "cbamChecklist", format: "checklist", regulation: "cbam", icon: ClipboardCheck },
  { key: "scopeAssessmentChecklist", format: "checklist", regulation: "cbam", icon: ListChecks },
  { key: "supplierTemplate", format: "template", regulation: "cbam", icon: FileText },
  { key: "cbamRegulationBriefing", format: "briefing", regulation: "cbam", icon: Scale },
  { key: "embeddedEmissionsGuide", format: "guide", regulation: "cbam", icon: BookOpen },
  { key: "waterEfficiencyChecklist", format: "checklist", regulation: "turkiye", icon: Droplets },
];
