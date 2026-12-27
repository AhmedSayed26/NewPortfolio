"use client";

import { useRef } from "react";
import { EASE_IN_OUT, EASE_OUT, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/** Paused timeline: the menu drops in like a curtain and its links rise out of line masks. */
export function useMenuTimeline(rootRef) {
  const tlRef = useRef(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const items = root.querySelectorAll("[data-menu-item]");
      const meta = root.querySelectorAll("[data-menu-meta]");
      const fast = prefersReducedMotion();

      gsap.set(root, { autoAlpha: 0 });
      tlRef.current = gsap
        .timeline({ paused: true })
        .set(root, { autoAlpha: 1 })
        .fromTo(
          root,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: fast ? 0 : 0.8, ease: EASE_IN_OUT }
        )
        .fromTo(
          items,
          { yPercent: 110 },
          { yPercent: 0, duration: fast ? 0 : 0.9, stagger: 0.06, ease: EASE_OUT },
          fast ? 0 : "-=0.35"
        )
        .fromTo(
          meta,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: fast ? 0 : 0.6, stagger: 0.05, ease: EASE_OUT },
          fast ? 0 : "<0.2"
        );
    },
    { scope: rootRef }
  );

  return tlRef;
}
