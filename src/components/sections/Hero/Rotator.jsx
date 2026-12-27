"use client";

import { useRef } from "react";
import { useLoading } from "@/hooks/useLoading";
import { EASE_IN_OUT, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/** "I build ___": words roll through a one-line mask. */
export default function Rotator({ words }) {
  const ref = useRef(null);
  const { isLoaded } = useLoading();

  useGSAP(
    () => {
      if (!isLoaded || prefersReducedMotion() || words.length < 2) return;
      const items = gsap.utils.toArray(ref.current.children);
      gsap.set(items, { y: 0, yPercent: 110 });
      gsap.set(items[0], { yPercent: 0 });

      const tl = gsap.timeline({ repeat: -1, delay: 2.5 });
      items.forEach((current, i) => {
        const next = items[(i + 1) % items.length];
        tl.to(current, { yPercent: -110, duration: 0.8, ease: EASE_IN_OUT })
          .fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: EASE_IN_OUT }, "<")
          .to({}, { duration: 1.8 });
      });
    },
    { scope: ref, dependencies: [isLoaded] }
  );

  return (
    <span ref={ref} className="relative inline-grid overflow-clip pb-[0.08em] align-bottom">
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden={i > 0 || undefined}
          className="accent-word col-start-1 row-start-1"
          style={i > 0 ? { transform: "translateY(110%)" } : undefined}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
