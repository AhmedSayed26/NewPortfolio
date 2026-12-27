"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { coverBack, DESKTOP_MOTION, fadeUp, MOTION_OK, revealOnFocus } from "@/lib/motion";

/** The work <section>: windows rise in, and shrink and dim as the next one covers them. */
export default function ProjectsMotion({ children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const windows = gsap.utils.toArray("[data-window]", ref.current);
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_MOTION, () => {
        windows.slice(0, -1).forEach((win, i) => {
          const depth = windows.length - 1 - i;
          coverBack(win, {
            coveredBy: windows[i + 1],
            end: "top 15%",
            scale: 1 - Math.min(depth, 3) * 0.035,
            "--dim": 0.55,
          });
        });
        // Tab onto a window that others cover: go back to where it is on top
        return revealOnFocus(ref.current, (el) => {
          const i = windows.findIndex((win) => win.contains(el));
          return i < 0 ? window.scrollY : stackPosition(windows, i);
        });
      });

      mm.add(MOTION_OK, () => {
        windows.forEach((win) => {
          fadeUp(win, { y: 80, scrollTrigger: { trigger: win, start: "top 92%", once: true } });
        });
      });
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

// Scroll position at which window i has just stuck, before the next covers it.
// Sticky items report where they are, so add up the ones above it instead.
function stackPosition(windows, i) {
  const items = windows.map((win) => win.parentElement);
  const list = items[0].parentElement;
  const gap = parseFloat(getComputedStyle(list).rowGap);
  const above = items.slice(0, i).reduce((sum, item) => sum + item.offsetHeight + gap, 0);
  const stickyTop = parseFloat(getComputedStyle(items[i]).top);
  return list.getBoundingClientRect().top + window.scrollY + above - stickyTop;
}
