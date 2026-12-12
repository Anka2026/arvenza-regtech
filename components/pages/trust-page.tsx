"use client";

import { useTranslations } from "next-intl";
import {
  ArrowRight,
  Building2,
  Eye,
  FileClock,
  Fingerprint,
  Globe2,
  History,
  KeyRound,
  Layers,
  Lock,
  Mail,
  MapPin,
  Scale,
  Server,
  ShieldCheck,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { FullBleedSection, PageContainer } from "@/components/layout/page-container";
import { SectionHeading } from "@/components/home/section-heading";
import { FadeIn } from "@/components/ui/fade-in";
import { PageCtaBand } from "@/components/pages/shared/page-cta-band";
import { buttonVariants } from "@/components/ui/button";
import { balancedGrid } from "@/components/ui/balanced-grid";
import { cn } from "@/lib/utils";

const INFRASTRUCTURE = [
  { key: "cloudflare", icon: Globe2, points: ["item1", "item2"] },
  { key: "hetzner", icon: Server, points: ["item1", "item2"] },
] as const;

const ACCESS: { key: string; icon: LucideIcon }[] = [
  { key: "roles", icon: Users },
  { key: "tenant", icon: Layers },
  { key: "twoFactor", icon: KeyRound },
  { key: "fourEyes", icon: UserCheck },
];

const AUDIT: { key: string; icon: LucideIcon }[] = [
  { key: "logged", icon: FileClock },
  { key: "snapshots", icon: History },
  { key: "review", icon: Eye },
];

const PRIVACY: { key: string; icon: LucideIcon }[] = [
  { key: "gdpr", icon: Scale },
  { key: "kvkk", icon: Scale },
  { key: "dpa", icon: Lock },
];

const SUBPROCESSORS = ["cloudflare", "hetzner"] as const;
const HERO_FACTS = ["item1", "item2", "item3"] as const;

function IconCardGrid({
  namespace,
  items,
}: {
  namespace: "access" | "audit" | "privacy";
  items: { key: string; icon: LucideIcon }[];
}) {
  const t = useTranslations(`trustCenter.${namespace}.items`);
  const grid = balancedGrid(items.length);

  return (
    <div className={grid.grid}>
      {items.map(({ key, icon: Icon }, i) => (
        <FadeIn key={key} delay={(i % 4) * 0.06} className={cn("h-full", grid.item(i))}>
          <article className="trust-section-card">
            <span className="trust-section-icon" aria-hidden="true">
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-[15px] font-semibold leading-snug text-[#071225] lg:text-base">
              {t(`${key}.title`)}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{t(`${key}.description`)}</p>
          </article>
        </FadeIn>
      ))}
    </div>
  );
}

export function TrustPage() {
  const t = useTranslations("trustCenter");
  const tCommon = useTranslations("common");
  const email = tCommon("email");

  return (
    <div className="trust-page">
      <section aria-labelledby="trust-heading" className="trust-hero page-hero-top">
        <PageContainer className="section-content min-w-0 pb-14 lg:pb-20">
          <FadeIn immediate>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#67e8f9]">{t("hero.eyebrow")}</p>
            <h1
              id="trust-heading"
              className="mt-4 max-w-3xl text-balance text-[clamp(2rem,3.2vw+0.75rem,3.25rem)] font-bold leading-[1.08] tracking-[-0.035em] text-white"
            >
              {t("hero.title")}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 lg:text-lg">{t("hero.description")}</p>
          </FadeIn>
          <FadeIn immediate delay={0.1}>
            <ul className="mt-8 grid max-w-4xl list-none gap-3 sm:grid-cols-3" aria-label={t("hero.factsAriaLabel")}>
              {HERO_FACTS.map((key) => (
                <li
                  key={key}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 backdrop-blur-sm"
                >
                  <p className="text-sm font-semibold text-white">{t(`hero.facts.${key}.title`)}</p>
                  <p className="mt-1 text-[13px] leading-snug text-slate-400">{t(`hero.facts.${key}.description`)}</p>
                </li>
              ))}
            </ul>
          </FadeIn>
        </PageContainer>
      </section>

      <FullBleedSection id="infrastructure" ariaLabelledby="trust-infrastructure-heading" className="section-light home-section-compact">
        <PageContainer className="section-content">
          <FadeIn>
            <SectionHeading
              id="trust-infrastructure-heading"
              eyebrow={t("infrastructure.eyebrow")}
              title={t("infrastructure.title")}
              description={t("infrastructure.description")}
              wide
              className="mb-6 lg:mb-8"
            />
          </FadeIn>
          <div className="grid gap-4 md:grid-cols-2">
            {INFRASTRUCTURE.map(({ key, icon: Icon, points }, i) => (
              <FadeIn key={key} delay={i * 0.08} className="h-full">
                <article className="trust-section-card">
                  <div className="flex items-center gap-3">
                    <span className="trust-section-icon" aria-hidden="true">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-[#071225] lg:text-lg">
                        {t(`infrastructure.providers.${key}.name`)}
                      </h3>
                      <p className="text-[13px] text-[#64748b]">{t(`infrastructure.providers.${key}.role`)}</p>
                    </div>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569]">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#4f46e5]" aria-hidden="true" />
                        {t(`infrastructure.providers.${key}.points.${point}`)}
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.1}>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#64748b]">{t("infrastructure.certificationNote")}</p>
          </FadeIn>
        </PageContainer>
      </FullBleedSection>

      <FullBleedSection id="access" ariaLabelledby="trust-access-heading" className="section-muted home-section-compact">
        <PageContainer className="section-content">
          <FadeIn>
            <SectionHeading
              id="trust-access-heading"
              eyebrow={t("access.eyebrow")}
              title={t("access.title")}
              description={t("access.description")}
              wide
              className="mb-6 lg:mb-8"
            />
          </FadeIn>
          <IconCardGrid namespace="access" items={ACCESS} />
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#64748b]">{t("access.scopeNote")}</p>
        </PageContainer>
      </FullBleedSection>

      <FullBleedSection id="audit" ariaLabelledby="trust-audit-heading" className="section-light home-section-compact">
        <PageContainer className="section-content">
          <FadeIn>
            <SectionHeading
              id="trust-audit-heading"
              eyebrow={t("audit.eyebrow")}
              title={t("audit.title")}
              description={t("audit.description")}
              wide
              className="mb-6 lg:mb-8"
            />
          </FadeIn>
          <IconCardGrid namespace="audit" items={AUDIT} />
        </PageContainer>
      </FullBleedSection>

      <FullBleedSection id="data-protection" ariaLabelledby="trust-privacy-heading" className="section-muted home-section-compact">
        <PageContainer className="section-content">
          <FadeIn>
            <SectionHeading
              id="trust-privacy-heading"
              eyebrow={t("privacy.eyebrow")}
              title={t("privacy.title")}
              description={t("privacy.description")}
              wide
              className="mb-6 lg:mb-8"
            />
          </FadeIn>
          <IconCardGrid namespace="privacy" items={PRIVACY} />

          <FadeIn delay={0.08}>
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-card">
              <div className="border-b border-[#e2e8f0] px-5 py-4">
                <h3 className="text-base font-semibold text-[#071225]">{t("privacy.subprocessors.title")}</h3>
                <p className="mt-1 text-sm text-[#64748b]">{t("privacy.subprocessors.description")}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="bg-[#f8fafc] text-xs uppercase tracking-[0.08em] text-[#64748b]">
                    <tr>
                      <th scope="col" className="px-5 py-3 font-semibold">{t("privacy.subprocessors.columns.provider")}</th>
                      <th scope="col" className="px-5 py-3 font-semibold">{t("privacy.subprocessors.columns.purpose")}</th>
                      <th scope="col" className="px-5 py-3 font-semibold">{t("privacy.subprocessors.columns.location")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef2f7]">
                    {SUBPROCESSORS.map((key) => (
                      <tr key={key}>
                        <th scope="row" className="px-5 py-3.5 font-semibold text-[#071225]">
                          {t(`privacy.subprocessors.rows.${key}.provider`)}
                        </th>
                        <td className="px-5 py-3.5 text-[#475569]">{t(`privacy.subprocessors.rows.${key}.purpose`)}</td>
                        <td className="px-5 py-3.5 text-[#475569]">{t(`privacy.subprocessors.rows.${key}.location`)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Link
              href="/legal/privacy-policy"
              className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4f46e5] hover:text-[#4338ca]"
            >
              {t("privacy.policyLink")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
            </Link>
          </FadeIn>
        </PageContainer>
      </FullBleedSection>

      <FullBleedSection id="legal-entity" ariaLabelledby="trust-entity-heading" className="section-light home-section-compact">
        <PageContainer className="section-content">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            <FadeIn className="h-full">
              <article className="trust-section-card">
                <span className="trust-section-icon" aria-hidden="true">
                  <Building2 className="h-5 w-5" />
                </span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#4f46e5]">{t("entity.eyebrow")}</p>
                <h2 id="trust-entity-heading" className="mt-2 text-xl font-bold tracking-[-0.02em] text-[#071225]">
                  {t("entity.title")}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{t("entity.description")}</p>
                <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#f8fafc] p-4 ring-1 ring-[#e2e8f0]">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748b]">{t("entity.companyLabel")}</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#071225]">Anka Sustainability B.V.</dd>
                  </div>
                  <div className="rounded-xl bg-[#f8fafc] p-4 ring-1 ring-[#e2e8f0]">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748b]">KvK</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#071225]">99787784</dd>
                  </div>
                  <div className="rounded-xl bg-[#f8fafc] p-4 ring-1 ring-[#e2e8f0]">
                    <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748b]">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {t("entity.headquartersLabel")}
                    </dt>
                    <dd className="mt-1 text-sm text-[#475569]">{t("entity.headquarters")}</dd>
                  </div>
                  <div className="rounded-xl bg-[#f8fafc] p-4 ring-1 ring-[#e2e8f0]">
                    <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748b]">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {t("entity.officeLabel")}
                    </dt>
                    <dd className="mt-1 text-sm text-[#475569]">{t("entity.office")}</dd>
                  </div>
                </dl>
              </article>
            </FadeIn>

            <FadeIn delay={0.08} className="h-full">
              <article className="trust-section-card">
                <span className="trust-section-icon" aria-hidden="true">
                  <Fingerprint className="h-5 w-5" />
                </span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#4f46e5]">{t("disclosure.eyebrow")}</p>
                <h2 className="mt-2 text-xl font-bold tracking-[-0.02em] text-[#071225]">{t("disclosure.title")}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{t("disclosure.description")}</p>
                <div className="mt-auto pt-6">
                  <a
                    href={`mailto:${email}`}
                    className={cn(buttonVariants({ variant: "accent-outline", size: "default" }), "inline-flex gap-2")}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {email}
                  </a>
                </div>
              </article>
            </FadeIn>
          </div>

          <div className="mt-12 lg:mt-14">
            <PageCtaBand
              title={t("cta.title")}
              primaryLabel={t("cta.primary")}
              primaryHref="/demo"
              secondaryLabel={t("cta.secondary")}
              secondaryHref="/solutions"
            />
          </div>
        </PageContainer>
      </FullBleedSection>
    </div>
  );
}
