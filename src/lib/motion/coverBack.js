import { gsap } from "@/lib/gsap";

/**
 * Pushes a card back while `coveredBy` slides over it. `vars` are the tween's
 * end values (scale, a dim custom property, ...).
 */
export function coverBack(card, { coveredBy, end = "top top", ...vars }) {
  return gsap.to(card, {
    ...vars,
    ease: "none",
    scrollTrigger: { trigger: coveredBy, start: "top bottom", end, scrub: true },
  });
}
