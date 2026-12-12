"use client";

import { FadeIn } from "@/components/ui/fade-in";
import { PremiumHero } from "@/components/ui/premium-hero";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <PremiumHero labelledBy="page-hero-heading">
      <FadeIn immediate>
        {eyebrow && <p className="eyebrow-pill">{eyebrow}</p>}
        <h1 id="page-hero-heading" className="heading-hero-gradient mt-4 max-w-3xl text-balance lg:mt-5">
          {title}
        </h1>
        {description && <p className="body-lead-hero mt-4 max-w-2xl lg:mt-5">{description}</p>}
      </FadeIn>
    </PremiumHero>
  );
}
