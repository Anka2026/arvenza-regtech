"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const STEP_KEYS = ["step1", "step2", "step3", "step4"] as const;

export type SolutionWorkflowKey =
  | "cbamWorkflows"
  | "cbamAtlas"
  | "cbamConsole"
  | "ppwr"
  | "agriClimate"
  | "eudr"
  | "dpp"
  | "lumen"
  | "supplierEvidence"
  | "esgReporting"
  | "waterEfficiency";

interface SolutionWorkflowRailProps {
  solutionKey: SolutionWorkflowKey;
  compact?: boolean;
  className?: string;
}

export function SolutionWorkflowRail({ solutionKey, compact = false, className }: SolutionWorkflowRailProps) {
  const t = useTranslations("solutionsPage");

  return (
    <div
      className={cn(
        "solution-workflow-rail solution-workflow-rail-ready",
        compact && "solution-workflow-rail-compact",
        className
      )}
      aria-label={t("workflowRailAriaLabel")}
    >
      <ol className="solution-workflow-rail-list list-none">
        {STEP_KEYS.filter((key) => t.has(`solutions.${solutionKey}.workflowSteps.${key}`)).map((key, index, steps) => (
          <li key={key} className="solution-workflow-rail-item">
            <span className="solution-workflow-rail-dot" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="solution-workflow-rail-label">
              {t(`solutions.${solutionKey}.workflowSteps.${key}`)}
            </span>
            {index < steps.length - 1 && (
              <span className="solution-workflow-rail-connector" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
