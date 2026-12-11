"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { NavStatusBadge } from "@/components/layout/nav/nav-status-badge";
import {
  PLATFORM_FLAGSHIP_MODULES,
  PLATFORM_WORKSPACE_MODULES,
  type PlatformModuleDefinition,
} from "@/lib/platform-modules";
import { moduleStatusNavBadge, moduleStatusNavKey } from "@/lib/module-status-display";

function ModuleColumn({
  label,
  modules,
}: {
  label: string;
  modules: readonly PlatformModuleDefinition[];
}) {
  const tNav = useTranslations("nav.platformMenu.modules");
  const tStatus = useTranslations("nav.status");

  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">{label}</p>
      <ul className="mt-3 space-y-2">
        {modules.map((m) => (
          <li key={m.key}>
            <Link
              href={m.route}
              className="platform-expansion-link group flex items-center justify-between gap-3 rounded-lg border border-[#dde5f2]/80 bg-white px-3 py-2.5 transition-colors hover:border-[#7c3aed]/25 hover:bg-[#7c3aed]/[0.03]"
            >
              <span className="min-w-0 text-sm font-medium text-[#071225] group-hover:text-[#7c3aed]">
                {tNav(`${m.key}.title`)}
              </span>
              <NavStatusBadge
                status={moduleStatusNavBadge(m.status)}
                label={tStatus(moduleStatusNavKey(m.status))}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PlatformExpansionStrip() {
  const t = useTranslations("platformHub.expansion");

  return (
    <div className="platform-expansion-strip mt-10 rounded-[1.25rem] border border-[#dde5f2]/90 bg-[#f8fafc]/80 p-5 sm:p-6 lg:mt-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 max-w-2xl">
          <h2 className="text-[clamp(1.125rem,1.5vw+0.5rem,1.375rem)] font-bold tracking-[-0.02em] text-[#071225]">
            {t("title")}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#64748b] lg:text-[15px]">
            {t("description")}
          </p>
        </div>
        <Link
          href="/solutions"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#7c3aed] transition-colors hover:text-[#6d28d9]"
        >
          {t("viewSolutionsCta")}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <ModuleColumn label={t("platformsLabel")} modules={PLATFORM_FLAGSHIP_MODULES} />
        <ModuleColumn label={t("workspacesLabel")} modules={PLATFORM_WORKSPACE_MODULES} />
      </div>
    </div>
  );
}
