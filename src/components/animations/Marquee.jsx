"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Endless horizontal marquee. It drifts on its own, speeds up and leans with
 * scroll velocity, and follows the scroll direction (reversed with direction=-1).
 * Only animates while on screen; static with reduced motion.
 */
export default function Marquee({
  children,
  speed = 60, // px per second at rest
  direction = 1,
  copies = 4,
  skew = true,
  className,
  trackClassName,
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const root = ref.current;
      const track = root.querySelector("[data-marquee-track]");
      const first = track.children[0];

      let width = first.offsetWidth;
      const ro = new ResizeObserver(() => {
        width = first.offsetWidth;
      });
      ro.observe(first);

      let x = 0;
      let boost = 0;
      let dir = direction;
      const setX = gsap.quickSetter(track, "x", "px");
      const setSkew = skew ? gsap.quickSetter(track, "skewX", "deg") : null;
      const wrap = (v) => gsap.utils.wrap(-width, 0, v);

      const st = ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          const v = self.getVelocity();
          boost = gsap.utils.clamp(-10, 10, v / 250);
          if (v !== 0) dir = Math.sign(v) * direction;
        },
      });

      const tick = (_time, deltaMs) => {
        if (!st.isActive || !width) return;
        boost *= 0.92;
        x = wrap(x - dir * speed * (deltaMs / 1000) * (1 + Math.abs(boost)));
        setX(x);
        setSkew?.(gsap.utils.clamp(-8, 8, -boost * dir * 0.8));
      };
      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        ro.disconnect();
      };
    },
    { scope: ref, dependencies: [speed, direction, skew] }
  );

  return (
    <div ref={ref} className={cn("overflow-clip", className)}>
      <div data-marquee-track className={cn("flex w-max will-change-transform", trackClassName)}>
        {Array.from({ length: copies }, (_, i) => (
          <div key={i} aria-hidden={i > 0 || undefined} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
