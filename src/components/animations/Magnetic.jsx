"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { FINE_POINTER, REDUCED_MOTION } from "@/lib/motion/media";

// Pulls its child toward the pointer while hovered, springs back on leave.
// strength: share of the pointer's offset from centre the element follows.
// innerStrength: optional extra pull for an element marked [data-magnetic-inner].
export default function Magnetic({
  children,
  strength = 0.35,
  innerStrength = 0.15,
  className,
}) {
  const ref = useRef(null);
  const finePointer = useMediaQuery(FINE_POINTER);
  const reducedMotion = useMediaQuery(REDUCED_MOTION);
  const enabled = finePointer && !reducedMotion;

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const inner = el.querySelector("[data-magnetic-inner]");
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    const ix = inner && gsap.quickTo(inner, "x", { duration: 0.6, ease: "power3" });
    const iy = inner && gsap.quickTo(inner, "y", { duration: 0.6, ease: "power3" });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      x(dx * strength);
      y(dy * strength);
      ix?.(dx * innerStrength);
      iy?.(dy * innerStrength);
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
      if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.set([el, inner].filter(Boolean), { x: 0, y: 0 });
    };
  }, [enabled, strength, innerStrength]);

  return (
    <span ref={ref} className={cn("inline-block will-change-transform", className)}>
      {children}
    </span>
  );
}
