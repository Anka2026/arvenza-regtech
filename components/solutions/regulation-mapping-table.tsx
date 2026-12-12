"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { FadeIn } from "@/components/ui/fade-in";
import { PLATFORM_MODULE_ROUTES, type PlatformModuleKey } from "@/lib/platform-modules";

type MappingRow = { key: string; product: PlatformModuleKey };
type MappingGroup = { key: string; rows: MappingRow[] };

const GROUPS: MappingGroup[] = [
  {
    key: "cbam",
    rows: [
      { key: "row1", product: "cbamCalc" },
      { key: "row2", product: "cbamCalc" },
      { key: "row3", product: "cbamAtlas" },
    ],
  },
  {
    key: "eudr",
    rows: [
      { key: "row4", product: "eudr" },
      { key: "row5", product: "eudr" },
    ],
  },
  { key: "battery", rows: [{ key: "row6", product: "dpp" }] },
  { key: "espr", rows: [{ key: "row7", product: "dpp" }] },
  {
    key: "ppwr",
    rows: [
      { key: "row8", product: "ppwr" },
      { key: "row9", product: "ppwr" },
    ],
  },
];

function useProductName() {
  const tNames = useTranslations("nav.platformMenu.modules");
  const tAreas = useTranslations("nav.solutionsMenu.areas");
  return (key: PlatformModuleKey) => (key === "cbamCalc" ? tAreas("cbam") : tNames(`${key}.title`));
}

/** Regulation → article → platform behaviour → deliverable → product. Every cell restates published module facts. */
export function RegulationMappingTable() {
  const t = useTranslations("solutionsHub.mapping");
  const productName = useProductName();

  return (
    <FadeIn>
      <div className="mapping-table-shell">
        <table className="mapping-table">
          <caption className="sr-only">{t("caption")}</caption>
          <thead>
            <tr>
              <th scope="col">{t("columns.regulation")}</th>
              <th scope="col">{t("columns.article")}</th>
              <th scope="col">{t("columns.behaviour")}</th>
              <th scope="col">{t("columns.deliverable")}</th>
              <th scope="col">{t("columns.product")}</th>
            </tr>
          </thead>
          {GROUPS.map((group) => (
            <tbody key={group.key}>
              {group.rows.map((row, index) => (
                <tr key={row.key}>
                  {index === 0 ? (
                    <th scope="rowgroup" rowSpan={group.rows.length} className="mapping-reg">
                      {t(`groups.${group.key}.name`)}
                      <span className="mapping-ref">{t(`groups.${group.key}.ref`)}</span>
                    </th>
                  ) : null}
                  <td className="mapping-article">{t(`rows.${row.key}.article`)}</td>
                  <td>{t(`rows.${row.key}.behaviour`)}</td>
                  <td className="mapping-deliverable">{t(`rows.${row.key}.deliverable`)}</td>
                  <td>
                    <Link href={PLATFORM_MODULE_ROUTES[row.product]} className="mapping-product">
                      {productName(row.product)}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>

      <ul className="mapping-cards list-none">
        {GROUPS.flatMap((group) =>
          group.rows.map((row) => (
            <li key={row.key} className="mapping-card">
              <p className="mapping-reg">
                {t(`groups.${group.key}.name`)}
                <span className="mapping-ref">{t(`groups.${group.key}.ref`)}</span>
              </p>
              <p className="mapping-article mt-3">{t(`rows.${row.key}.article`)}</p>
              <dl className="mt-3 space-y-3 text-sm leading-relaxed text-[#334155]">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748b]">{t("columns.behaviour")}</dt>
                  <dd className="mt-1">{t(`rows.${row.key}.behaviour`)}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748b]">{t("columns.deliverable")}</dt>
                  <dd className="mapping-deliverable mt-1">{t(`rows.${row.key}.deliverable`)}</dd>
                </div>
              </dl>
              <Link href={PLATFORM_MODULE_ROUTES[row.product]} className="mapping-product mt-4">
                {productName(row.product)}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))
        )}
      </ul>
    </FadeIn>
  );
}
