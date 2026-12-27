"use client";

import { useRef } from "react";
import { EASE_OUT, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/**
 * Fades and lifts its direct children in, one after another, when it scrolls
 * into view. For blocks that aren't a single piece of text (cards, rows, chips).
 * Children are hidden by CSS ([data-reveal] > *) until the animation is set up.
 */
export default function Reveal({
  as: Tag = "div",
  children,
  className,
  y = 40,
  stagger = 0.08,
  duration = 1,
  delay = 0,
  start = "top 85%",
  ...rest
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const items = Array.from(el.children);

      if (prefersReducedMotion()) {
        gsap.set(items, { autoAlpha: 1 });
        return;
      }

      gsap.fromTo(
        items,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          delay,
          stagger,
          ease: EASE_OUT,
          scrollTrigger: { trigger: el, start, once: true },
        }
      );
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} data-reveal="" className={className} {...rest}>
      {children}
    </Tag>
  );
}
