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

export function solutionKeysForModules(modules: readonly PlatformModuleDefinition[]): SolutionWorkflowKey[] {
  return modules
    .filter((m) => m.key !== "cbamCalc")
    .map((m) => PLATFORM_TO_SOLUTION_KEY[m.key as Exclude<PlatformModuleKey, "cbamCalc">]);
}
