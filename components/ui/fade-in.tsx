"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "none";
  /** Above-the-fold content: CSS entrance on first paint instead of a scroll reveal */
  immediate?: boolean;
  /** Render without any motion */
  staticReveal?: boolean;
}

type RevealState = "idle" | "pending" | "shown";

/**
 * Server HTML is always visible; only blocks that start below the fold are
 * hidden after mount and revealed when they enter the viewport.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  direction = "up",
  immediate = false,
  staticReveal = false,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("idle");

  useEffect(() => {
    if (immediate || staticReveal) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    setState("pending");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("shown");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, staticReveal]);

  if (staticReveal) {
    return <div className={cn(className)}>{children}</div>;
  }

  const style = delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined;

  return (
    <div
      ref={ref}
      style={style}
      className={cn(
        direction === "up" ? "reveal-up" : "reveal-fade",
        immediate && "reveal-enter",
        state === "pending" && "reveal-pending",
        state === "shown" && "reveal-shown",
        className
      )}
    >
      {children}
    </div>
  );
}
