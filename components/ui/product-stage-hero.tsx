import type { ReactNode } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { Link } from "@/i18n/routing";
import { PageContainer } from "@/components/layout/page-container";
import { OrbitWaveMotif } from "@/components/home/orbit-wave-motif";
import { FadeIn } from "@/components/ui/fade-in";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Highlights one phrase of a title in the stage accent colour.
 * `|a|` segments win; otherwise the first occurrence of `accent` is used.
 */
export function StageTitle({ title, accent }: { title: string; accent?: string }) {
  if (title.includes("|")) {
    return (
      <>
        {title.split("|").map((part, index) =>
          index % 2 === 1 ? (
            <span key={index} className="stage-title-accent">
              {part}
            </span>
          ) : (
            part
          )
        )}
      </>
    );
  }
  const at = accent ? title.indexOf(accent) : -1;
  if (!accent || at < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, at)}
      <span className="stage-title-accent">{accent}</span>
      {title.slice(at + accent.length)}
    </>
  );
}

interface StageAction {
  label: string;
  href: string;
}

interface ProductStageHeroProps {
  labelledBy: string;
  eyebrow: string;
  title: string;
  titleAccent?: string;
  lead: string;
  primary: StageAction;
  secondary: StageAction;
  facts: ReactNode[];
  factsAriaLabel?: string;
  backLink?: StageAction;
  visual: ReactNode;
  visualFooter?: ReactNode;
}

/** The single dark hero band used by /solutions and every /platform/* product page. */
export function ProductStageHero({
  labelledBy,
  eyebrow,
  title,
  titleAccent,
  lead,
  primary,
  secondary,
  facts,
  factsAriaLabel,
  backLink,
  visual,
  visualFooter,
}: ProductStageHeroProps) {
  return (
    <section aria-labelledby={labelledBy} data-parallax-scope className="stage-hero">
      <OrbitWaveMotif variant="stage" />
      <PageContainer className="stage-hero-inner relative z-[1] min-w-0">
        {backLink ? (
          <FadeIn immediate>
            <Link href={backLink.href} className="stage-back-link">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {backLink.label}
            </Link>
          </FadeIn>
        ) : null}

        <div className="stage-hero-grid">
          <div className="min-w-0">
            <FadeIn immediate delay={0.04}>
              <p className="stage-eyebrow">{eyebrow}</p>
              <h1 id={labelledBy} className="stage-title">
                <StageTitle title={title} accent={titleAccent} />
              </h1>
              <p className="stage-lead">{lead}</p>
            </FadeIn>

            <FadeIn immediate delay={0.1}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href={primary.href}
                  className={cn(buttonVariants({ variant: "default", size: "lg" }), "w-full sm:w-auto")}
                >
                  {primary.label}
                </Link>
                <Link
                  href={secondary.href}
                  className={cn(buttonVariants({ variant: "inverse", size: "lg" }), "w-full sm:w-auto")}
                >
                  {secondary.label}
                </Link>
              </div>
            </FadeIn>

            {facts.length > 0 ? (
              <FadeIn immediate delay={0.16}>
                <ul
                  className={cn("stage-facts", facts.length % 2 === 0 && "stage-facts-2")}
                  aria-label={factsAriaLabel}
                >
                  {facts.map((fact, index) => (
                    <li key={index}>
                      <Check aria-hidden="true" strokeWidth={2.4} />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ) : null}
          </div>

          <FadeIn immediate delay={0.12} direction="none" className="stage-visual min-w-0 w-full">
            {visual}
            {visualFooter}
          </FadeIn>
        </div>
      </PageContainer>
    </section>
  );
}
