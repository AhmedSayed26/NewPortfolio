"use client";

import { useRef } from "react";
import { EASE_OUT, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { coverBack, DESKTOP, MOBILE } from "@/lib/motion";

/** The stack <section>: each panel holds while the next slides over it. */
export default function SkillsMotion({ children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const panels = gsap.utils.toArray("[data-panel]", ref.current);
      const mm = gsap.matchMedia();

      mm.add(DESKTOP, () => {
        panels.slice(0, -1).forEach((panel, i) => holdUnder(panel, panels[i + 1]));
        panels.forEach((panel) => revealPanel(panel, "top 45%"));
      });
      mm.add(MOBILE, () => panels.forEach((panel) => revealPanel(panel, "top 75%")));
    },
    { scope: ref }
  );

  return (
    <section ref={ref} {...rest}>
      {children}
    </section>
  );
}

// Hold a panel while the next one slides over it, and push it back as it gets covered.
function holdUnder(panel, next) {
  gsap.timeline({
    scrollTrigger: { trigger: panel, start: "top top", pin: true, pinSpacing: false },
  });
  coverBack(panel.querySelector("[data-panel-inner]"), {
    coveredBy: next,
    scale: 0.9,
    yPercent: -4,
    borderRadius: 28,
    "--dark": 0.55,
  });
}

// A panel's arrival: title letters rise, then its tools pop in.
function revealPanel(panel, start) {
  gsap
    .timeline({ scrollTrigger: { trigger: panel, start, toggleActions: "play none none reverse" } })
    .from(panel.querySelectorAll("[data-char]"), {
      yPercent: 105,
      duration: 0.9,
      stagger: 0.025,
      ease: EASE_OUT,
    })
    .from(
      panel.querySelectorAll("[data-tool]"),
      { scale: 0, rotate: -12, autoAlpha: 0, duration: 0.6, stagger: 0.04, ease: "back.out(1.8)" },
      0.25
    );
}
