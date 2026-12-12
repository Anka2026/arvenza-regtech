import type { SolutionWorkflowKey } from "@/components/solutions/solution-workflow-rail";
import type { PlatformModuleDefinition, PlatformModuleKey } from "@/lib/platform-modules";

/** Platform registry key → solutionsPage.solutions.* key */
export const PLATFORM_TO_SOLUTION_KEY: Record<Exclude<PlatformModuleKey, "cbamCalc">, SolutionWorkflowKey> = {
  cbamAtlas: "cbamAtlas",
  cbamComplianceConsole: "cbamConsole",
  ppwr: "ppwr",
  agriClimate: "agriClimate",
  eudr: "eudr",
  dpp: "dpp",
  lumen: "lumen",
  supplierEvidence: "supplierEvidence",
  esgReporting: "esgReporting",
  waterEfficiency: "waterEfficiency",
};

export const SOLUTION_TO_PLATFORM_KEY: Record<SolutionWorkflowKey, PlatformModuleKey> = {
  cbamWorkflows: "cbamCalc",
  ...(Object.fromEntries(
    Object.entries(PLATFORM_TO_SOLUTION_KEY).map(([platformKey, solutionKey]) => [solutionKey, platformKey])
  ) as Record<Exclude<SolutionWorkflowKey, "cbamWorkflows">, PlatformModuleKey>),
};

/** Per-product accent: gradient stops for the visual panel and the solid accent colour */
export const SOLUTION_ACCENTS: Record<SolutionWorkflowKey, { from: string; to: string; solid: string }> = {
  cbamWorkflows: { from: "#7c3aed", to: "#2563eb", solid: "#7c3aed" },
  cbamAtlas: { from: "#4f46e5", to: "#0ea5e9", solid: "#4f46e5" },
  cbamConsole: { from: "#6366f1", to: "#a855f7", solid: "#6366f1" },
  eudr: { from: "#059669", to: "#84cc16", solid: "#059669" },
  dpp: { from: "#9333ea", to: "#ec4899", solid: "#9333ea" },
  ppwr: { from: "#d97706", to: "#f43f5e", solid: "#d97706" },
  agriClimate: { from: "#16a34a", to: "#ca8a04", solid: "#16a34a" },
  lumen: { from: "#0284c7", to: "#6366f1", solid: "#0284c7" },
  waterEfficiency: { from: "#0891b2", to: "#3b82f6", solid: "#0891b2" },
  supplierEvidence: { from: "#0d9488", to: "#2563eb", solid: "#0d9488" },
  esgReporting: { from: "#10b981", to: "#0ea5e9", solid: "#10b981" },
};

export function solutionKeysForModules(modules: readonly PlatformModuleDefinition[]): SolutionWorkflowKey[] {
  return modules
    .filter((m) => m.key !== "cbamCalc")
    .map((m) => PLATFORM_TO_SOLUTION_KEY[m.key as Exclude<PlatformModuleKey, "cbamCalc">]);
}
