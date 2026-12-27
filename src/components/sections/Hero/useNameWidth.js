"use client";

import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { FINE_POINTER } from "@/lib/motion";

// font-stretch range (%) for the first name's letters; Mona Sans goes 75–125.
const NAME_WIDTH = { min: 80, max: 118 };

/** The first name breathes with the cursor: letters near it widen (Mona Sans wdth axis). */
export function useNameWidth(ref) {
  useGSAP(
    () => {
      const section = ref.current;
      if (!window.matchMedia(FINE_POINTER).matches || prefersReducedMotion()) return;
      const setters = new WeakMap();
      const setter = (char) => {
        if (!setters.has(char)) {
          gsap.set(char, { "--w": NAME_WIDTH.min });
          setters.set(char, gsap.quickTo(char, "--w", { duration: 0.7, ease: "power3.out" }));
        }
        return setters.get(char);
      };
      const chars = () => section.querySelectorAll("[data-hero-first] .split-char");

      const onMove = (e) => {
        const reach = window.innerWidth * 0.3;
        chars().forEach((char) => {
          const r = char.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
          const k = Math.max(0, 1 - d / reach);
          setter(char)(NAME_WIDTH.min + (NAME_WIDTH.max - NAME_WIDTH.min) * k * k);
        });
      };
      const onLeave = () => chars().forEach((char) => setter(char)(NAME_WIDTH.min));

      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
      return () => {
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: ref }
  );
}
