import fs from "node:fs";

const file = "components/layout/nav/nav-dropdown-panels.tsx";
const raw = fs.readFileSync(file, "utf8");
const crlf = raw.includes("\r\n");
let src = raw.replace(/\r\n/g, "\n");

const replacements = [
  [
    `          <Link href={m.route} onClick={onNavigate} className="nav-dropdown-row group">
            <span className="min-w-0 flex-1 text-sm font-medium text-[#071225] group-hover:text-[#7c3aed]">
              {t(\`modules.\${m.key}.title\`)}
            </span>
          </Link>`,
    `          <Link href={m.route} onClick={onNavigate} className="nav-dropdown-row group">
            <span className="nav-row-label text-sm font-medium text-[#071225] group-hover:text-[#7c3aed]">
              {t(\`modules.\${m.key}.title\`)}
            </span>
            <RowArrow />
          </Link>`,
  ],
  [
    `                <Link href="/platform" onClick={onNavigate} className="nav-dropdown-row-simple">
                  {t(\`architectureLinks.\${key}\`)}
                </Link>`,
    `                <Link href="/platform" onClick={onNavigate} className="nav-dropdown-row-simple">
                  <span className="nav-row-label">{t(\`architectureLinks.\${key}\`)}</span>
                  <RowArrow />
                </Link>`,
  ],
  [
    `              {t("featuredCta")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />`,
    `              {t("featuredCta")}
              <ArrowRight className="nav-featured-card-arrow h-4 w-4" aria-hidden="true" />`,
  ],
  [
    `            {t("viewSolutionsCta")}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />`,
    `            {t("viewSolutionsCta")}
            <ArrowRight className="nav-featured-card-arrow h-3.5 w-3.5" aria-hidden="true" />`,
  ],
  [
    `        <Link href="/platform/cbam" onClick={onNavigate} className="nav-featured-card-compact mt-2 block">
          <span className="text-sm font-semibold text-[#071225]">{t("featuredTitle")}</span>
        </Link>`,
    `        <Link
          href="/platform/cbam"
          onClick={onNavigate}
          className="nav-featured-card-compact mt-2 flex items-center justify-between gap-3"
        >
          <span className="text-sm font-semibold text-[#071225]">{t("featuredTitle")}</span>
          <ArrowRight className="nav-featured-card-arrow h-4 w-4 shrink-0 text-[#7c3aed]" aria-hidden="true" />
        </Link>`,
  ],
  [
    `                <span className="min-w-0 flex-1 text-sm font-medium text-[#071225] group-hover:text-[#7c3aed]">
                  {t(\`areas.\${key}\`)}
                </span>
              </Link>`,
    `                <span className="nav-row-label text-sm font-medium text-[#071225] group-hover:text-[#7c3aed]">
                  {t(\`areas.\${key}\`)}
                </span>
                <RowArrow />
              </Link>`,
  ],
  [
    `              className="nav-dropdown-row-simple"
            >
              {t(\`items.\${key}\`)}
            </Link>`,
    `              className="nav-dropdown-row-simple"
            >
              <span className="nav-row-label">{t(\`items.\${key}\`)}</span>
              <RowArrow />
            </Link>`,
  ],
  [
    `          <span className="nav-dropdown-row-simple cursor-default text-[#94a3b8]">
            {t("items.moreComingSoon")}
          </span>`,
    `          <span className="nav-dropdown-row-simple nav-dropdown-row-muted cursor-default">
            {t("items.moreComingSoon")}
          </span>`,
  ],
  [
    `function ModuleNavList({`,
    `function RowArrow() {
  return <ArrowRight className="nav-row-arrow h-3.5 w-3.5" aria-hidden="true" />;
}

function ModuleNavList({`,
  ],
];

for (const [from, to] of replacements) {
  if (from.startsWith("function ModuleNavList") && src.includes("function RowArrow")) continue;
  if (!src.includes(from)) {
    console.error("MISSING:\n" + from);
    process.exitCode = 1;
    continue;
  }
  src = src.split(from).join(to);
}

const simpleRows = `            <Link href={href} onClick={onNavigate} className="nav-dropdown-row-simple">
              {t(\`items.\${key}\`)}
            </Link>`;
const count = src.split(simpleRows).length - 1;
src = src.split(simpleRows).join(`            <Link href={href} onClick={onNavigate} className="nav-dropdown-row-simple">
              <span className="nav-row-label">{t(\`items.\${key}\`)}</span>
              <RowArrow />
            </Link>`);
console.log("simple rows replaced:", count);

fs.writeFileSync(file, crlf ? src.replace(/\n/g, "\r\n") : src);
