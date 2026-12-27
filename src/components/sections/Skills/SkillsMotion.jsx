"use client";

import { useRef } from "react";
import { EASE_OUT, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { coverBack, DESKTOP, MOBILE, revealOnFocus } from "@/lib/motion";

/** The stack <section>: each panel holds while the next slides over it. */
export default function SkillsMotion({ children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const panels = gsap.utils.toArray("[data-panel]", ref.current);
      const mm = gsap.matchMedia();

      mm.add(DESKTOP, () => {
        // covers[i]: the scroll during which panel i + 1 slides over panel i
        const covers = panels.slice(0, -1).map((panel, i) => holdUnder(panel, panels[i + 1]));
        panels.forEach((panel) => revealPanel(panel, "top 45%"));
        // Tab onto a tool in a covered panel: go back to where that panel fills the screen
        return revealOnFocus(ref.current, (el) => {
          const i = panels.findIndex((panel) => panel.contains(el));
          if (i < 0) return window.scrollY;
          return i === 0 ? covers[0].start : covers[i - 1].end;
        });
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

// Hold a panel while the next one slides over it, and push it back as it gets
// covered. Returns the ScrollTrigger of that cover.
function holdUnder(panel, next) {
  gsap.timeline({
    scrollTrigger: { trigger: panel, start: "top top", pin: true, pinSpacing: false },
  });
  const cover = coverBack(panel.querySelector("[data-panel-inner]"), {
    coveredBy: next,
    scale: 0.9,
    yPercent: -4,
    borderRadius: 28,
    "--dark": 0.55,
  });
  return cover.scrollTrigger;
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
      { scale: 0, rotate: -12, opacity: 0, duration: 0.6, stagger: 0.04, ease: "back.out(1.8)" },
      0.25
    );
}
