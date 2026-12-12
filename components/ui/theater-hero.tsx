import { PageContainer } from "@/components/layout/page-container";
import { cn } from "@/lib/utils";

interface TheaterHeroProps {
  labelledBy: string;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

/** Dark navy hero stage: cyan + indigo radial glows over a masked 56px grid. */
export function TheaterHero({ labelledBy, children, className, innerClassName }: TheaterHeroProps) {
  return (
    <section aria-labelledby={labelledBy} className={cn("theater-hero", className)}>
      <PageContainer className={cn("theater-hero-inner relative min-w-0", innerClassName)}>{children}</PageContainer>
    </section>
  );
}

/** Splits "word|accent|word" style titles so a single accent span can be highlighted. */
export function AccentTitle({ text, accentClassName }: { text: string; accentClassName: string }) {
  const parts = text.split("|");
  if (parts.length !== 3) return <>{text}</>;
  return (
    <>
      {parts[0]}
      <span className={accentClassName}>{parts[1]}</span>
      {parts[2]}
    </>
  );
}
