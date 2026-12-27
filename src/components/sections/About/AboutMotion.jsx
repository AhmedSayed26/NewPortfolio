"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { DESKTOP, fadeUp, MOBILE, stageExit } from "@/lib/motion";

/** The about <section> and its motion: a circle that opens into the content. */
export default function AboutMotion({ children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const root = ref.current;
      const els = {
        root,
        stage: root.querySelector("[data-about-stage]"),
        dim: root.querySelector("[data-about-dim]"),
        phrase: root.querySelector("[data-about-phrase]"),
        circle: root.querySelector("[data-about-circle]"),
        items: root.querySelectorAll("[data-about-item]"),
        rules: root.querySelectorAll("[data-about-rule]"),
        spin: createSpin(root.querySelectorAll("[data-odo-col]")),
      };

      if (prefersReducedMotion()) {
        gsap.set(els.circle, { clipPath: "none" });
        gsap.set(els.items, { autoAlpha: 1 });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add(DESKTOP, () => desktopMotion(els));
      mm.add(MOBILE, () => mobileMotion(els));
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} {...rest}>
      {children}
    </section>
  );
}

// Digits spin down to their value, once (see Odometer: 5% per digit).
function createSpin(cols) {
  let spun = false;
  return () => {
    if (spun) return;
    spun = true;
    gsap.fromTo(
      cols,
      { y: 0, yPercent: 0 }, // y: 0 drops the markup's static translateY
      {
        yPercent: (_, col) => -Number(col.dataset.target) * 5,
        duration: 1.8,
        ease: "power4.out",
        stagger: 0.08,
      }
    );
  };
}

// The stage holds while the circle opens from a dot under the phrase to the
// whole screen, then the content inside lands.
function desktopMotion({ root, stage, dim, phrase, circle, items, rules, spin }) {
  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom 200%", // the last screen of scroll belongs to the exit below
        scrub: true,
      },
    })
    .fromTo(
      circle,
      { clipPath: "circle(0% at 50% 76%)" },
      { clipPath: "circle(75% at 50% 50%)", duration: 1, ease: "power2.in" },
      0.08
    )
    .to(phrase, { scale: 0.88, autoAlpha: 0, duration: 0.6, ease: "power1.in" }, 0.25)
    .fromTo(items, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.04, ease: "power2.out" }, 0.95)
    .fromTo(rules, { scaleX: 0 }, { scaleX: 1, duration: 0.4, stagger: 0.03, ease: "power2.inOut" }, 1)
    .call(spin, [], 1.05)
    .to({}, { duration: 0.35 }); // hold the open section before Projects arrives

  // Projects slides up over the last screen of this section (its negative margin).
  stageExit({
    stage,
    dim,
    scale: 0.7,
    radius: 48,
    scrollTrigger: { trigger: root, start: "bottom 200%", end: "bottom bottom" },
  });
}

// No hold: the circle opens over the content as it scrolls in.
function mobileMotion({ stage, dim, circle, items, rules, spin }) {
  // The stage is taller than the screen, so it sticks once its bottom edge is
  // reached, then shrinks around the visible screen under Projects.
  const stick = () => {
    stage.style.top = `min(0px, calc(100svh - ${stage.offsetHeight}px))`;
  };
  stick();
  const resize = new ResizeObserver(stick);
  resize.observe(stage);

  stageExit({
    stage,
    dim,
    scale: 0.75,
    radius: 32,
    scrollTrigger: { trigger: document.getElementById("projects"), start: "top bottom", end: "top top" },
  });

  gsap.fromTo(
    circle,
    { clipPath: "circle(0% at 50% 8%)" },
    {
      clipPath: "circle(150% at 50% 8%)",
      ease: "power1.in",
      scrollTrigger: { trigger: circle, start: "top 90%", end: "top 15%", scrub: true },
    }
  );
  fadeUp(items, {
    stagger: 0.06,
    scrollTrigger: { trigger: circle, start: "top 40%", once: true, onEnter: spin },
  });
  gsap.set(rules, { scaleX: 1 });

  return () => {
    resize.disconnect();
    stage.style.top = "";
  };
}
