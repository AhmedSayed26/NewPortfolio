"use client";

import SplitReveal from "@/components/animations/SplitReveal";
import { useLoading } from "@/hooks/useLoading";

/** The page's h1. Rises letter by letter once the preloader is done. */
export default function HeroTitle({ children }) {
  const { isLoaded } = useLoading();
  return (
    <SplitReveal
      as="h1"
      id="home-title"
      type="chars"
      trigger="mount"
      play={isLoaded}
      delay={0.1}
      stagger={0.035}
      duration={1.3}
      className="hero-build text-[26vw] font-black uppercase leading-[0.82] tracking-[-0.04em] [font-stretch:80%] md:text-[22vw] 2xl:text-[25rem] [&_.split-line-mask]:-mb-[0.25em] [&_.split-line-mask]:pb-[0.25em]"
    >
      {children}
    </SplitReveal>
  );
}
