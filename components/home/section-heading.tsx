import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  dark?: boolean;
  className?: string;
  compact?: boolean;
  /** Stretch title/description to the full content width (align with card grids). */
  wide?: boolean;
  /** Use "h1" when the heading is the page hero title. */
  as?: "h1" | "h2";
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  dark = false,
  className,
  compact = false,
  wide = false,
  as: Heading = "h2",
}: SectionHeadingProps) {
  if (Heading === "h1") {
    return (
      <div className={cn("min-w-0", wide ? "max-w-none" : "max-w-4xl", className)}>
        {eyebrow && <p className="eyebrow-pill">{eyebrow}</p>}
        <h1 id={id} className="heading-hero-gradient mt-4 whitespace-pre-line text-balance lg:mt-5">
          {title}
        </h1>
        {description ? <p className="body-lead-hero mt-4 lg:mt-5">{description}</p> : null}
      </div>
    );
  }

  return (
    <div className={cn("min-w-0", wide ? "max-w-none" : "max-w-4xl", className)}>
      {eyebrow && (
        <div className="section-eyebrow-wrap">
          <span className="section-heading-accent" aria-hidden="true" />
          <p className={dark ? "eyebrow-dark mb-2.5" : "eyebrow mb-2.5"}>{eyebrow}</p>
        </div>
      )}
      <Heading
        id={id}
        className={cn(
          compact ? "heading-section-compact" : "heading-section",
          "whitespace-pre-line text-balance",
          dark ? "text-white" : "text-[#071225]"
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            "section-heading-description mt-4 text-base leading-relaxed lg:mt-5 lg:text-lg",
            wide ? "max-w-none" : "max-w-3xl",
            dark ? "text-slate-300" : "text-[#334155]"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
