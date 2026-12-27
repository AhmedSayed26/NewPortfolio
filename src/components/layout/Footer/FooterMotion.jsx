"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { fadeUp } from "@/lib/motion";

/** The footer's wrapper: columns rise in, and the wordmark climbs with the scroll. */
export default function FooterMotion({ children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const wrapper = ref.current;
      const items = wrapper.querySelectorAll("[data-footer-item]");

      if (prefersReducedMotion()) {
        gsap.set(items, { autoAlpha: 1 });
        return;
      }

      fadeUp(items, {
        stagger: 0.08,
        scrollTrigger: { trigger: wrapper, start: "top 60%", once: true },
      });
      gsap.fromTo(
        "[data-footer-wordmark]",
        { yPercent: 60 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: wrapper, start: "top bottom", end: "bottom bottom", scrub: true },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} {...rest}>
      {children}
    </div>
  );
}
