"use client";

// One place to register GSAP plugins. Import gsap from here, not from "gsap",
// in any component that uses ScrollTrigger, SplitText or useGSAP.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { REDUCED_MOTION } from "@/lib/motion/media";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

export const EASE_OUT = "expo.out";
export const EASE_IN_OUT = "power4.inOut";

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION).matches;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
