"use client";

import { EASE_OUT, gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Glass background once scrolled, the page progress bar, and the slide-in after the preloader. */
export function useHeaderMotion({ headerRef, progressRef, isLoaded }) {
  useGSAP(() => {
    const header = headerRef.current;
    const setProgress = gsap.quickSetter(progressRef.current, "scaleX");
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        header.classList.toggle("is-scrolled", self.scroll() > 40);
        setProgress(self.progress);
      },
    });
  });

  useGSAP(
    () => {
      if (!isLoaded) return;
      const inner = headerRef.current.querySelector("[data-intro]");
      if (prefersReducedMotion()) {
        gsap.set(inner, { autoAlpha: 1 });
        return;
      }
      gsap.fromTo(
        inner,
        { autoAlpha: 0, yPercent: -60 },
        { autoAlpha: 1, yPercent: 0, duration: 1.2, delay: 0.5, ease: EASE_OUT }
      );
    },
    { scope: headerRef, dependencies: [isLoaded] }
  );
}
