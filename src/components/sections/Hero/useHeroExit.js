"use client";

import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * Scrolling away: the hero shrinks into a rounded card over the next section's
 * colour while AHMED and Sayed part and the rest fades.
 */
export function useHeroExit(ref) {
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const small = () => window.innerWidth < 768;
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        .to(
          "[data-hero-stage]",
          {
            clipPath: () =>
              small() ? "inset(10px 10px 10px 10px round 22px)" : "inset(18px 28px 18px 28px round 36px)",
            duration: 0.3,
            ease: "power1.out",
          },
          0
        )
        .to("[data-hero-first]", { xPercent: -6, yPercent: -30, autoAlpha: 0.25 }, 0)
        .to("[data-hero-last]", { xPercent: 6, yPercent: 30, autoAlpha: 0.25 }, 0)
        .to("[data-hero-bottom], [data-hero-log], [data-hero-meta]", { y: -80, autoAlpha: 0 }, 0);
    },
    { scope: ref }
  );
}
