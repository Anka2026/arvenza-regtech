import { PageContainer } from "@/components/layout/page-container";
import { OrbitWaveMotif, SectionWaveEdge } from "@/components/home/orbit-wave-motif";
import { cn } from "@/lib/utils";

/** Grid dots, brand glows and the rotating orbit motif shared by every page hero. */
export function HeroBackdrop() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-grid-dots opacity-[0.42]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full hero-glow-purple blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 top-24 h-72 w-72 rounded-full hero-glow-cyan blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-48 w-[120%] -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(37,99,235,0.08),transparent_70%)]"
        aria-hidden="true"
      />
      <OrbitWaveMotif variant="hero" showOrbit showWaves />
    </>
  );
}

interface PremiumHeroProps {
  labelledBy: string;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

/** The light premium hero used on every page: lavender canvas, orbit rings, wave edge. */
export function PremiumHero({ labelledBy, children, className, innerClassName }: PremiumHeroProps) {
  return (
    <section
      aria-labelledby={labelledBy}
      data-parallax-scope
      className={cn("section-hero-light section-hero-home", className)}
    >
      <HeroBackdrop />
      <PageContainer className={cn("section-content min-w-0 page-hero-top page-hero-bottom", innerClassName)}>
        {children}
      </PageContainer>
      <SectionWaveEdge className="opacity-55" />
    </section>
  );
}

/** Hero titles may mark an accent span as "a|b|c"; the gradient headline renders it as one run. */
export function plainTitle(text: string) {
  return text.replace(/\|/g, "");
}
