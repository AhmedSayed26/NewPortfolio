"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DESKTOP_MOTION, fadeUp, MOBILE_MOTION, revealOnFocus } from "@/lib/motion";
import { pad } from "@/lib/format";

/** The experience <section>: holds while its panels slide past sideways. */
export default function StoryMotion({ children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const root = ref.current;
      const panels = gsap.utils.toArray("[data-story-panel]", root);
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => sidewaysMotion(root, panels));
      mm.add(MOBILE_MOTION, () => stackedMotion(panels));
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

function sidewaysMotion(root, panels) {
  const track = root.querySelector("[data-story-track]");
  const fill = root.querySelector("[data-story-fill]");
  const setActive = createChapterCounter(root);

  // measured on refresh, so scrolling never has to read layout
  let distance = 0;
  let lefts = [];
  // after the section locks to the top, hold the intro still for a moment
  // so it can be read before the chapters start sliding
  const hold = () => Math.round(window.innerHeight * 0.45);
  const measure = () => {
    distance = Math.max(0, track.scrollWidth - window.innerWidth);
    lefts = panels.map((panel) => panel.offsetLeft);
    root.style.height = `${distance + window.innerHeight + hold()}px`;
  };
  measure();

  const tween = gsap.to(track, {
    x: () => -distance,
    ease: "none",
    scrollTrigger: {
      trigger: root,
      // the section is locked at the top (sticky); slide after the hold
      start: () => `top+=${hold()} top`,
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
      onRefreshInit: measure,
      onUpdate(self) {
        gsap.set(fill, { scaleX: self.progress });
        // the chapter whose left edge has passed the middle of the screen
        const x = self.progress * distance + window.innerWidth * 0.5;
        setActive(Math.max(0, lefts.findLastIndex((left) => left <= x)));
      },
    },
  });
  setActive(0);

  panels.forEach((panel) => {
    driftYear(panel, tween);
    const items = panel.querySelectorAll("[data-story-item]");
    if (!items.length) return;
    fadeUp(items, {
      y: 50,
      stagger: 0.07,
      scrollTrigger: {
        containerAnimation: tween,
        trigger: panel,
        start: "left 75%",
        toggleActions: "play none none reverse",
      },
    });
  });

  // Tab into a chapter that is off to the side: slide its panel into view
  const offFocus = revealOnFocus(track, (el) => {
    const { start, end } = tween.scrollTrigger;
    const left = lefts[panels.findIndex((panel) => panel.contains(el))] ?? 0;
    return start + (end - start) * (distance ? Math.min(left / distance, 1) : 0);
  });

  return () => {
    offFocus();
    root.style.height = "";
  };
}

// Phones: the same chapters, stacked.
function stackedMotion(panels) {
  panels.forEach((panel) => {
    const items = panel.querySelectorAll("[data-story-item]");
    if (!items.length) return;
    fadeUp(items, { stagger: 0.07, scrollTrigger: { trigger: panel, start: "top 80%", once: true } });
  });
}

// "Chapter 03 / 06" and the marks on the progress line.
function createChapterCounter(root) {
  const counter = root.querySelector("[data-story-counter]");
  const marks = gsap.utils.toArray("[data-story-mark]", root);
  let active = -1;
  return (i) => {
    if (i === active) return;
    active = i;
    counter.textContent = pad(Math.max(1, i));
    marks.forEach((m, j) => m.classList.toggle("is-on", j < i));
  };
}

// The huge year moves slower than its panel.
function driftYear(panel, containerAnimation) {
  const year = panel.querySelector("[data-story-year]");
  if (!year) return;
  gsap.fromTo(
    year,
    { xPercent: 25 },
    {
      xPercent: -25,
      ease: "none",
      scrollTrigger: {
        containerAnimation,
        trigger: panel,
        start: "left right",
        end: "right left",
        scrub: true,
      },
    }
  );
}
