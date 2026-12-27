"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { DESKTOP, MOBILE, revealOnFocus, stageExit } from "@/lib/motion";

/** The call-to-action <section>: its stage shrinks back as the footer covers it. */
export default function ContactMotion({ children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const section = ref.current;
      const mm = gsap.matchMedia();
      mm.add({ wide: DESKTOP, narrow: MOBILE }, ({ conditions }) => {
        stageExit({
          stage: section.querySelector("[data-cta-stage]"),
          dim: section.querySelector("[data-cta-dim]"),
          scale: conditions.wide ? 0.7 : 0.75,
          radius: conditions.wide ? 48 : 32,
          scrollTrigger: {
            trigger: document.getElementById("contact"),
            start: "top bottom",
            end: "top top",
          },
        });
      });
      // Tab onto the band while the footer covers it: go back up to it
      const offFocus = revealOnFocus(
        section,
        () => section.getBoundingClientRect().top + window.scrollY
      );
      return () => {
        offFocus();
        mm.revert();
      };
    },
    { scope: ref }
  );

  return (
    <section ref={ref} {...rest}>
      {children}
    </section>
  );
}
